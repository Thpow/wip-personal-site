import { component$ } from "@builder.io/qwik";
import { PROFILE } from "~/data/profile";

/**
 * Education — degrees and honors, matching the resume's education block.
 *
 * @module sections/education
 */
export const EducationSection = component$(() => {
  return (
    <section
      id="education"
      data-section="education"
      role="region"
      aria-label="Education"
      style={{
        background: "var(--monolith-black)",
        color: "var(--monolith-white)",
        padding: "var(--space-lg) var(--space-md)",
        maxWidth: "900px",
        margin: "0 auto",
      }}
    >
      {/* Section heading */}
      <h2
        style={{
          fontFamily: "ui-monospace, monospace",
          fontSize: "var(--type-heading)",
          fontWeight: 900,
          letterSpacing: "-0.01em",
          margin: 0,
          marginBottom: "var(--space-md)",
          color: "var(--monolith-white)",
        }}
      >
        <span style={{ color: "var(--monolith-accent)", marginRight: "0.75rem" }}>
          03
        </span>
        EDUCATION
      </h2>

      {/* Education — structural grid */}
      <div style={{ maxWidth: "640px" }}>
        {PROFILE.education.map((edu, i) => (
          <div
            key={i}
            style={{
              display: "grid",
              gridTemplateColumns: "1fr auto",
              gap: "0.5rem 1rem",
              padding: "var(--space-sm) 0",
              borderTop:
                i === 0
                  ? "1px solid rgba(244, 244, 245, 0.15)"
                  : "1px solid rgba(244, 244, 245, 0.08)",
              alignItems: "baseline",
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: "system-ui, sans-serif",
                  fontSize: "var(--type-body)",
                  color: "var(--monolith-white)",
                  fontWeight: 500,
                }}
              >
                {edu.degree}
                {edu.gpa && (
                  <span
                    style={{
                      fontFamily: "ui-monospace, monospace",
                      fontSize: "12px",
                      color: "var(--monolith-white)",
                      marginLeft: "0.5rem",
                      opacity: 0.5,
                    }}
                  >
                    ({edu.gpa})
                  </span>
                )}
              </div>
              <div
                style={{
                  fontFamily: "ui-monospace, monospace",
                  fontSize: "12px",
                  color: "var(--monolith-white)",
                  opacity: 0.5,
                  marginTop: "0.25rem",
                }}
              >
                {edu.institution}
              </div>
            </div>
            <div
              style={{
                fontFamily: "ui-monospace, monospace",
                fontSize: "12px",
                color: "var(--monolith-white)",
                opacity: 0.6,
                textAlign: "right",
                whiteSpace: "nowrap",
              }}
            >
              {edu.dates}
            </div>
          </div>
        ))}
      </div>

      {/* Honors — single monospace line */}
      <div
        style={{
          fontFamily: "ui-monospace, monospace",
          fontSize: "12px",
          color: "var(--monolith-white)",
          opacity: 0.5,
          marginTop: "var(--space-md)",
          maxWidth: "640px",
        }}
      >
        {PROFILE.certifications.join("  ·  ")}
      </div>
    </section>
  );
});
