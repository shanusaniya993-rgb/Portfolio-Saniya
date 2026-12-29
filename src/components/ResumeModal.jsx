import { useEffect } from "react";
import { Download, Mail, MapPin, Phone, Printer, X } from "lucide-react";
import { certifications, education, experience, profile } from "../data/profile";
import { LinkedInIcon } from "./Icons";

export default function ResumeModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Saniya Khan resume preview"
      onClick={onClose}
    >
      <div className="modal-shell" onClick={(e) => e.stopPropagation()}>
        <div className="modal-toolbar no-print">
          <div>
            <strong>Resume Preview</strong>
            <span>ATS-friendly formatted snapshot</span>
          </div>
          <div className="modal-actions">
            <button
              type="button"
              className="button button-secondary button-sm"
              onClick={() => window.print()}
            >
              <Printer size={15} /> Print
            </button>
            <a
              className="button button-primary button-sm"
              href={profile.resumePdf}
              download="Saniya_Khan_Resume.pdf"
            >
              <Download size={15} /> Download PDF
            </a>
            <button
              type="button"
              className="icon-close"
              aria-label="Close resume preview"
              onClick={onClose}
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="resume-sheet">
          <aside className="rs-sidebar">
            <div className="rs-monogram">{profile.initials}</div>
            <h4>Contact</h4>
            <ul>
              <li>
                <Phone size={13} /> {profile.phoneDisplay}
              </li>
              <li>
                <Mail size={13} /> {profile.email}
              </li>
              <li>
                <LinkedInIcon size={13} /> {profile.linkedinLabel}
              </li>
              <li>
                <MapPin size={13} /> {profile.locationFull}
              </li>
            </ul>

            <h4>Core Skills</h4>
            <div className="rs-tags">
              {["Excel", "SQL", "Power BI", "Data Analysis", "Data Visualization", "Statistics"].map(
                (s) => (
                  <span key={s}>{s}</span>
                ),
              )}
            </div>

            <h4>Top Skills</h4>
            <ul className="rs-list">
              {profile.topSkills.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>

            <h4>Certifications</h4>
            <ul className="rs-list">
              {certifications.map((c) => (
                <li key={c.title}>{c.title}</li>
              ))}
            </ul>
          </aside>

          <div className="rs-main">
            <header className="rs-header">
              <h2>{profile.name}</h2>
              <p>{profile.headline}</p>
            </header>

            <section className="rs-section">
              <h3>Summary</h3>
              {profile.summaryParagraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
              <p className="rs-learning">
                <strong>Currently Learning:</strong> {profile.currentlyLearning.join(" · ")}
                {"  |  "}
                <strong>Career Interest:</strong> {profile.careerInterests.join(" · ")}
              </p>
            </section>

            <section className="rs-section">
              <h3>Experience</h3>
              {experience.map((item) => (
                <div className="rs-item" key={item.company}>
                  <div className="rs-item-top">
                    <strong>{item.role}</strong>
                    <span>{item.period}</span>
                  </div>
                  <p className="rs-org">
                    {item.company}
                    {item.location ? ` · ${item.location}` : ""} ({item.duration})
                  </p>
                  <p className="rs-desc">{item.summary}</p>
                </div>
              ))}
            </section>

            <section className="rs-section">
              <h3>Education</h3>
              {education.map((edu) => (
                <div className="rs-item" key={edu.institution}>
                  <div className="rs-item-top">
                    <strong>{edu.institution}</strong>
                    <span>{edu.period}</span>
                  </div>
                  <p className="rs-desc">
                    {edu.degree} — {edu.detail}
                  </p>
                </div>
              ))}
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
