import { component$ } from "@builder.io/qwik";
import { SKILL_CATEGORIES } from "~/data/skills";

/**
 * Skills — "structural manifest" of the monolith.
 *
 * Presents skill categories as a grid of structural panels. Each skill has
 * a horizontal bar (white fill on black track) with a monospace percentage
 * label. No animation — the bars are static, representing fixed capability.
 *
 * Monolith aesthetic: black bg, white text, cyan accent for section number
 * and percentage numbers, monospace for data, structural borders.
 *
 * @module sections/skills
 */
export const SkillsSection = component$(() => {
  return (
    <section
      id="skills"
      data-section="skills"
      role="region"
      aria-label="Skills"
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
          04
        </span>
        SKILLS
      </h2>

      {/* Grouped lists — resume style: label followed by comma-separated
          skills. No rankings. */}
      <div style={{ maxWidth: "640px" }}>
        {SKILL_CATEGORIES.map((cat, i) => (
          <div
            key={cat.id}
            style={{
              display: "grid",
              gridTemplateColumns: "130px 1fr",
              gap: "0.5rem 1rem",
              padding: "var(--space-sm) 0",
              borderTop:
                i === 0
                  ? "1px solid rgba(244, 244, 245, 0.15)"
                  : "1px solid rgba(244, 244, 245, 0.08)",
              alignItems: "baseline",
            }}
          >
            {/* Category label */}
            <div
              style={{
                fontFamily: "ui-monospace, monospace",
                fontSize: "12px",
                color: "var(--monolith-accent)",
                opacity: 0.7,
                letterSpacing: "0.05em",
                textTransform: "uppercase",
              }}
            >
              {cat.label}
            </div>

            {/* Skills — inline list */}
            <div
              style={{
                fontFamily: "system-ui, sans-serif",
                fontSize: "var(--type-body)",
                color: "var(--monolith-white)",
                opacity: 0.85,
                lineHeight: 1.7,
              }}
            >
              {cat.skills.map((s) => s.name).join(", ")}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
});
