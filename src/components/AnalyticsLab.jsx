import { useMemo, useState } from "react";
import {
  ArrowUpDown,
  BarChart3,
  Check,
  Copy,
  Database,
  FileSpreadsheet,
  Search,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { excelSampleRows, labDashboardData, sqlQueries } from "../data/profile";

function formatINR(num) {
  return `₹${num.toLocaleString("en-IN")}`;
}

function DonutChart({ segments }) {
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  return (
    <svg viewBox="0 0 140 140" className="donut-svg" role="img" aria-label="Sample revenue share by segment">
      <circle
        cx="70"
        cy="70"
        r={radius}
        fill="none"
        stroke="var(--chart-grid)"
        strokeWidth="16"
      />
      {segments.map((seg) => {
        const dash = (seg.share / 100) * circumference;
        const dashOffset = -offset;
        offset += dash;
        return (
          <circle
            key={seg.label}
            cx="70"
            cy="70"
            r={radius}
            fill="none"
            stroke={seg.color}
            strokeWidth="16"
            strokeDasharray={`${dash} ${circumference - dash}`}
            strokeDashoffset={dashOffset}
            strokeLinecap="butt"
            transform="rotate(-90 70 70)"
            style={{ transition: "stroke-dasharray 0.45s ease, stroke-dashoffset 0.45s ease" }}
          />
        );
      })}
      <text x="70" y="66" textAnchor="middle" className="donut-label-top">
        100%
      </text>
      <text x="70" y="83" textAnchor="middle" className="donut-label-sub">
        Mix
      </text>
    </svg>
  );
}

function highlightSql(sql) {
  const keywords =
    /\b(SELECT|FROM|WHERE|GROUP BY|ORDER BY|AS|ROUND|COUNT|SUM|AVG|CASE|WHEN|THEN|ELSE|END|DESC|ASC|DISTINCT|IN|AND)\b/g;
  return sql.split("\n").map((line, i) => {
    const parts = [];
    let last = 0;
    let match;
    keywords.lastIndex = 0;
    while ((match = keywords.exec(line)) !== null) {
      if (match.index > last) parts.push(line.slice(last, match.index));
      parts.push(
        <span key={`${i}-${match.index}`} className="tok-kw">
          {match[0]}
        </span>,
      );
      last = match.index + match[0].length;
    }
    if (last < line.length) parts.push(line.slice(last));
    return (
      <div key={i} className="sql-line">
        <span className="sql-ln">{i + 1}</span>
        <span className="sql-code">{parts}</span>
      </div>
    );
  });
}

export default function AnalyticsLab() {
  const [mode, setMode] = useState("dashboard");
  const [period, setPeriod] = useState("ALL");
  const [hoveredBar, setHoveredBar] = useState(null);
  const [queryId, setQueryId] = useState(sqlQueries[0].id);
  const [copiedSql, setCopiedSql] = useState(false);

  const [search, setSearch] = useState("");
  const [segmentFilter, setSegmentFilter] = useState("All");
  const [sortBy, setSortBy] = useState("revenue");
  const [sortDir, setSortDir] = useState("desc");

  const dash = labDashboardData[period];
  const maxBar = Math.max(...dash.bars.map((b) => b.value)) * 1.15;
  const currentQuery = sqlQueries.find((q) => q.id === queryId) || sqlQueries[0];

  const filteredRows = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = excelSampleRows.filter((row) => {
      const matchSeg = segmentFilter === "All" || row.segment === segmentFilter;
      const matchQuery =
        !q ||
        row.id.toLowerCase().includes(q) ||
        row.region.toLowerCase().includes(q) ||
        row.segment.toLowerCase().includes(q);
      return matchSeg && matchQuery;
    });
    return [...list].sort((a, b) => {
      const av = a[sortBy];
      const bv = b[sortBy];
      if (typeof av === "string") {
        return sortDir === "asc" ? av.localeCompare(bv) : bv.localeCompare(av);
      }
      return sortDir === "asc" ? av - bv : bv - av;
    });
  }, [search, segmentFilter, sortBy, sortDir]);

  const totals = useMemo(() => {
    const orders = filteredRows.reduce((s, r) => s + r.orders, 0);
    const revenue = filteredRows.reduce((s, r) => s + r.revenue, 0);
    const avgMargin = filteredRows.length
      ? filteredRows.reduce((s, r) => s + r.margin, 0) / filteredRows.length
      : 0;
    return { orders, revenue, avgMargin };
  }, [filteredRows]);

  const handleSort = (col) => {
    if (sortBy === col) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortBy(col);
      setSortDir(col === "id" || col === "segment" || col === "region" ? "asc" : "desc");
    }
  };

  const handleCopySql = async () => {
    try {
      await navigator.clipboard.writeText(currentQuery.sql);
      setCopiedSql(true);
      window.setTimeout(() => setCopiedSql(false), 1800);
    } catch {
      setCopiedSql(false);
    }
  };

  return (
    <div className="lab-shell reveal">
      <div className="lab-topbar">
        <div className="lab-tabs" role="tablist" aria-label="Interactive analytics lab modes">
          <button
            type="button"
            role="tab"
            aria-selected={mode === "dashboard"}
            className={mode === "dashboard" ? "is-active" : ""}
            onClick={() => setMode("dashboard")}
          >
            <BarChart3 size={16} /> BI Dashboard
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "sql"}
            className={mode === "sql" ? "is-active" : ""}
            onClick={() => setMode("sql")}
          >
            <Database size={16} /> SQL Workbench
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "excel"}
            className={mode === "excel" ? "is-active" : ""}
            onClick={() => setMode("excel")}
          >
            <FileSpreadsheet size={16} /> Excel Matrix
          </button>
        </div>

        <span className="lab-disclaimer">
          <Sparkles size={13} /> Illustrative sample data · workflow demo
        </span>
      </div>

      {mode === "dashboard" && (
        <div className="lab-body" role="tabpanel">
          <div className="lab-subhead">
            <div>
              <h3>Executive KPI Snapshot — {dash.label}</h3>
              <p>Filter quarters to inspect interactive Power BI–style KPIs, volume bars, and segment mix.</p>
            </div>
            <div className="period-pills" role="group" aria-label="Filter quarter">
              {Object.keys(labDashboardData).map((key) => (
                <button
                  key={key}
                  type="button"
                  className={period === key ? "is-active" : ""}
                  onClick={() => {
                    setPeriod(key);
                    setHoveredBar(null);
                  }}
                >
                  {key}
                </button>
              ))}
            </div>
          </div>

          <div className="lab-kpis">
            {dash.kpis.map((kpi) => (
              <div className="lab-kpi-card" key={kpi.label}>
                <small>{kpi.label}</small>
                <strong>{kpi.value}</strong>
                <span className="kpi-delta">
                  <TrendingUp size={13} /> {kpi.delta}
                </span>
              </div>
            ))}
          </div>

          <div className="lab-charts-grid">
            <div className="lab-panel">
              <div className="lab-panel-head">
                <h4>Revenue Trend (₹ Lakhs)</h4>
                <span>
                  {hoveredBar
                    ? `${hoveredBar.name}: ₹${hoveredBar.value}L · ${hoveredBar.orders} orders`
                    : "Hover bars to inspect"}
                </span>
              </div>
              <div className="bar-stage">
                {dash.bars.map((bar) => {
                  const pct = Math.max(12, Math.round((bar.value / maxBar) * 100));
                  const active = hoveredBar?.name === bar.name;
                  return (
                    <button
                      key={bar.name}
                      type="button"
                      className={`bar-col ${active ? "is-active" : ""}`}
                      onMouseEnter={() => setHoveredBar(bar)}
                      onMouseLeave={() => setHoveredBar(null)}
                      onFocus={() => setHoveredBar(bar)}
                      onBlur={() => setHoveredBar(null)}
                      aria-label={`${bar.name}: ₹${bar.value} lakhs, ${bar.orders} orders`}
                    >
                      <span className="bar-value">₹{bar.value}L</span>
                      <span className="bar-track">
                        <span className="bar-fill" style={{ height: `${pct}%` }} />
                      </span>
                      <span className="bar-name">{bar.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lab-panel">
              <div className="lab-panel-head">
                <h4>Category Share</h4>
                <span>Illustrative mix</span>
              </div>
              <div className="donut-layout">
                <DonutChart segments={dash.segments} />
                <div className="segment-legend">
                  {dash.segments.map((seg) => (
                    <div className="legend-row" key={seg.label}>
                      <span className="legend-dot" style={{ background: seg.color }} />
                      <span className="legend-name">{seg.label}</span>
                      <strong>{seg.share}%</strong>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="lab-insight-strip">
            <Sparkles size={16} />
            <p>{dash.insight}</p>
          </div>
        </div>
      )}

      {mode === "sql" && (
        <div className="lab-body" role="tabpanel">
          <div className="sql-presets">
            {sqlQueries.map((q) => (
              <button
                key={q.id}
                type="button"
                className={queryId === q.id ? "is-active" : ""}
                onClick={() => {
                  setQueryId(q.id);
                  setCopiedSql(false);
                }}
              >
                <strong>{q.title}</strong>
                <span>{q.description}</span>
              </button>
            ))}
          </div>

          <div className="sql-split">
            <div className="sql-editor">
              <div className="sql-editor-bar">
                <span>query_{currentQuery.id}.sql</span>
                <button type="button" onClick={handleCopySql}>
                  {copiedSql ? <Check size={14} /> : <Copy size={14} />}
                  {copiedSql ? "Copied" : "Copy SQL"}
                </button>
              </div>
              <div className="sql-code-wrap">{highlightSql(currentQuery.sql)}</div>
            </div>

            <div className="sql-output">
              <div className="sql-editor-bar">
                <span>Result Preview</span>
                <span className="sql-status">{currentQuery.rows.length} rows</span>
              </div>
              <div className="table-scroll">
                <table className="data-table">
                  <thead>
                    <tr>
                      {currentQuery.columns.map((col) => (
                        <th key={col}>{col}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {currentQuery.rows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className={cIdx === 0 ? "is-primary" : ""}>
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {mode === "excel" && (
        <div className="lab-body" role="tabpanel">
          <div className="excel-controls">
            <div className="excel-search">
              <Search size={15} />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search ID, region, or segment..."
                aria-label="Filter sample table"
              />
            </div>
            <div className="period-pills" role="group" aria-label="Filter segment">
              {["All", "Retail", "Operations", "Retention", "Campaigns"].map((seg) => (
                <button
                  key={seg}
                  type="button"
                  className={segmentFilter === seg ? "is-active" : ""}
                  onClick={() => setSegmentFilter(seg)}
                >
                  {seg}
                </button>
              ))}
            </div>
          </div>

          <div className="table-scroll excel-table-wrap">
            <table className="data-table excel-table">
              <thead>
                <tr>
                  {[
                    ["id", "Record ID"],
                    ["segment", "Segment"],
                    ["region", "Region"],
                    ["orders", "Orders"],
                    ["revenue", "Revenue (INR)"],
                    ["margin", "Margin %"],
                  ].map(([key, label]) => (
                    <th key={key}>
                      <button
                        type="button"
                        className={`sort-btn ${sortBy === key ? "is-sorted" : ""}`}
                        onClick={() => handleSort(key)}
                      >
                        {label}
                        <ArrowUpDown size={13} />
                      </button>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredRows.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="empty-cell">
                      No matching rows — try clearing your filter.
                    </td>
                  </tr>
                ) : (
                  filteredRows.map((row) => (
                    <tr key={row.id}>
                      <td className="is-mono">{row.id}</td>
                      <td>
                        <span className="seg-chip">{row.segment}</span>
                      </td>
                      <td>{row.region}</td>
                      <td className="is-num">{row.orders.toLocaleString("en-IN")}</td>
                      <td className="is-num is-primary">{formatINR(row.revenue)}</td>
                      <td className="is-num">{row.margin.toFixed(1)}%</td>
                    </tr>
                  ))
                )}
              </tbody>
              <tfoot>
                <tr>
                  <td colSpan={3}>
                    Summary ({filteredRows.length} {filteredRows.length === 1 ? "row" : "rows"})
                  </td>
                  <td className="is-num">{totals.orders.toLocaleString("en-IN")}</td>
                  <td className="is-num">{formatINR(totals.revenue)}</td>
                  <td className="is-num">{totals.avgMargin.toFixed(1)}% avg</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
