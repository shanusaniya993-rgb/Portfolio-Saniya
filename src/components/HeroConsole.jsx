import { useState } from "react";
import {
  ArrowUpRight,
  BarChart3,
  Database,
  FileSpreadsheet,
  MapPin,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { heroChartSeries, heroSkillBars, profile } from "../data/profile";

const CHART_W = 340;
const CHART_H = 122;
const PAD_X = 16;
const PAD_Y = 16;

function buildCoords(series) {
  const maxVal = 100;
  const stepX = (CHART_W - PAD_X * 2) / (series.length - 1);
  return series.map((pt, i) => ({
    ...pt,
    x: PAD_X + i * stepX,
    y: CHART_H - PAD_Y - (pt.value / maxVal) * (CHART_H - PAD_Y * 2),
  }));
}

function smoothPath(points) {
  if (!points.length) return "";
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 1; i < points.length; i += 1) {
    const prev = points[i - 1];
    const curr = points[i];
    const cx = (prev.x + curr.x) / 2;
    d += ` C ${cx} ${prev.y}, ${cx} ${curr.y}, ${curr.x} ${curr.y}`;
  }
  return d;
}

export default function HeroConsole() {
  const [tab, setTab] = useState("overview");
  const [activeIdx, setActiveIdx] = useState(heroChartSeries.length - 1);

  const coords = buildCoords(heroChartSeries);
  const linePath = smoothPath(coords);
  const areaPath = `${linePath} L ${coords[coords.length - 1].x} ${CHART_H - PAD_Y} L ${coords[0].x} ${CHART_H - PAD_Y} Z`;
  const activePoint = coords[activeIdx];

  return (
    <div className="hero-visual reveal" aria-label="Interactive analytics profile console">
      <div className="console-glow" aria-hidden="true" />

      <div className="console-card">
        <div className="console-chrome">
          <div className="window-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div className="console-tabs" role="tablist" aria-label="Console views">
            {[
              { id: "overview", label: "Overview" },
              { id: "sql", label: "SQL" },
              { id: "profile", label: "Profile" },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={tab === item.id}
                className={tab === item.id ? "is-active" : ""}
                onClick={() => setTab(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <span className="console-live" aria-hidden="true">
            <i /> Live
          </span>
        </div>

        <div className="console-body">
          {tab === "overview" && (
            <div className="console-pane" role="tabpanel">
              <div className="console-kpi-row">
                <div>
                  <small>Roles</small>
                  <strong>2</strong>
                  <span>2025–2026</span>
                </div>
                <div>
                  <small>Certs</small>
                  <strong>5</strong>
                  <span>Verified</span>
                </div>
                <div>
                  <small>Focus</small>
                  <strong>BI</strong>
                  <span>Data &amp; SQL</span>
                </div>
              </div>

              <div className="console-chart-box">
                <div className="console-chart-head">
                  <span>Analytics Focus Curve</span>
                  <small>
                    {activePoint.label} · {activePoint.note}
                  </small>
                </div>
                <svg
                  viewBox={`0 0 ${CHART_W} ${CHART_H}`}
                  className="hero-svg-chart"
                  role="img"
                  aria-label="Illustrative analytics learning and focus progression chart"
                >
                  <defs>
                    <linearGradient id="heroAreaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.32" />
                      <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="heroLineGrad" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="var(--accent-indigo)" />
                      <stop offset="55%" stopColor="var(--accent)" />
                      <stop offset="100%" stopColor="var(--accent-amber)" />
                    </linearGradient>
                  </defs>

                  {[28, 56, 84].map((gy) => (
                    <line
                      key={gy}
                      x1={PAD_X}
                      y1={gy}
                      x2={CHART_W - PAD_X}
                      y2={gy}
                      stroke="var(--chart-grid)"
                      strokeDasharray="3 4"
                    />
                  ))}

                  <path d={areaPath} fill="url(#heroAreaGrad)" />
                  <path
                    d={linePath}
                    fill="none"
                    stroke="url(#heroLineGrad)"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                  />

                  <line
                    x1={activePoint.x}
                    y1={activePoint.y}
                    x2={activePoint.x}
                    y2={CHART_H - PAD_Y}
                    stroke="var(--accent)"
                    strokeOpacity="0.35"
                    strokeDasharray="3 3"
                  />

                  {coords.map((pt, i) => (
                    <g
                      key={pt.label}
                      className="chart-point"
                      onMouseEnter={() => setActiveIdx(i)}
                      onFocus={() => setActiveIdx(i)}
                      tabIndex={0}
                      role="button"
                      aria-label={`${pt.label}: ${pt.note}`}
                    >
                      <circle cx={pt.x} cy={pt.y} r="13" fill="transparent" />
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={activeIdx === i ? 5.2 : 3.2}
                        fill={activeIdx === i ? "var(--accent-amber)" : "var(--surface-solid)"}
                        stroke={activeIdx === i ? "var(--bg)" : "var(--accent)"}
                        strokeWidth="2"
                      />
                    </g>
                  ))}
                </svg>
                <div className="chart-x-labels">
                  {heroChartSeries.map((pt, i) => (
                    <button
                      key={pt.label}
                      type="button"
                      className={activeIdx === i ? "is-active" : ""}
                      onClick={() => setActiveIdx(i)}
                    >
                      {pt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="console-skill-list">
                {heroSkillBars.slice(0, 4).map((skill) => (
                  <div key={skill.name} className="mini-skill-row">
                    <span className="mini-skill-name">{skill.name}</span>
                    <div className="mini-track">
                      <i
                        className={`fill-${skill.color}`}
                        style={{ width: `${skill.fill}%` }}
                      />
                    </div>
                    <span className={`mini-badge ${skill.tag === "Learning" ? "is-learning" : ""}`}>
                      {skill.tag}
                    </span>
                  </div>
                ))}
              </div>
              <p className="console-footnote">Illustrative focus curve · click months to inspect</p>
            </div>
          )}

          {tab === "sql" && (
            <div className="console-pane" role="tabpanel">
              <pre className="console-sql">
                <code>
                  <span className="tok-kw">SELECT</span> skill, category, focus_status{"\n"}
                  <span className="tok-kw">FROM</span>{" "}
                  <span className="tok-tbl">saniya_profile</span>{"\n"}
                  <span className="tok-kw">WHERE</span> role ={" "}
                  <span className="tok-str">'Data Analyst'</span>{"\n"}
                  <span className="tok-kw">ORDER BY</span> priority <span className="tok-kw">ASC</span>;
                </code>
              </pre>
              <div className="console-result-table">
                <div className="crt-head">
                  <span>skill</span>
                  <span>category</span>
                  <span>status</span>
                </div>
                {[
                  ["Excel", "Spreadsheets", "Core"],
                  ["Data Viz", "Reporting", "Core"],
                  ["Power BI", "BI Tools", "Learning"],
                  ["SQL", "Databases", "Learning"],
                  ["Statistics", "Foundations", "Core"],
                ].map(([skill, cat, status]) => (
                  <div className="crt-row" key={skill}>
                    <strong>{skill}</strong>
                    <span>{cat}</span>
                    <em className={status === "Learning" ? "is-learning" : ""}>{status}</em>
                  </div>
                ))}
              </div>
              <p className="console-footnote">5 rows returned · query preview</p>
            </div>
          )}

          {tab === "profile" && (
            <div className="console-pane profile-pane" role="tabpanel">
              <div className="profile-pane-top">
                <div className="profile-monogram">{profile.initials}</div>
                <div>
                  <h3>{profile.name}</h3>
                  <p>{profile.roleShort}</p>
                </div>
              </div>

              <div className="profile-pane-meta">
                <div>
                  <MapPin size={14} />
                  <span>{profile.locationFull}</span>
                </div>
                <div>
                  <UserCheck size={14} />
                  <span>BCA · University of Rajasthan (2024)</span>
                </div>
                <div>
                  <Sparkles size={14} />
                  <span>Focus: Data Analyst &amp; Business Analytics</span>
                </div>
              </div>

              <div className="profile-pane-tags">
                {["Excel", "SQL", "Power BI", "Statistics", "Python", "IT Business Analysis"].map(
                  (tag) => (
                    <span key={tag}>{tag}</span>
                  ),
                )}
              </div>

              <a
                className="profile-pane-link"
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
              >
                Connect on LinkedIn <ArrowUpRight size={15} />
              </a>
            </div>
          )}
        </div>
      </div>

      <div className="float-badge badge-top" aria-hidden="true">
        <BarChart3 size={16} />
        <span>Power BI</span>
      </div>
      <div className="float-badge badge-right" aria-hidden="true">
        <Database size={16} />
        <span>SQL</span>
      </div>
      <div className="float-badge badge-bottom" aria-hidden="true">
        <FileSpreadsheet size={16} />
        <span>Excel</span>
      </div>
      <div className="float-stat-card" aria-hidden="true">
        <strong>5+</strong>
        <span>Verified Certs</span>
      </div>
    </div>
  );
}
