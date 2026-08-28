import { RESUME_PDF } from "@/lib/resume";
import "./ViewCvButton.css";

export function ViewCvButton() {
  return (
    <a
      href={RESUME_PDF}
      target="_blank"
      rel="noopener noreferrer"
      className="cv-folio"
      aria-label="View CV"
    >
      <span className="cv-folio-pages" aria-hidden>
        <span className="cv-folio-sheet cv-folio-sheet-back" />
        <span className="cv-folio-sheet cv-folio-sheet-front">
          <span className="cv-folio-rule" />
          <span className="cv-folio-rule" />
          <span className="cv-folio-rule cv-folio-rule-short" />
        </span>
      </span>

      <span className="cv-folio-copy">
        <span className="cv-folio-kicker">Curriculum Vitae</span>
        <span className="cv-folio-cta">
          View CV
          <span className="cv-folio-arrow">→</span>
        </span>
      </span>
    </a>
  );
}
