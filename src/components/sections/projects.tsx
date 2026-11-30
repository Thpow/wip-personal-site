import { component$, useStore } from "@builder.io/qwik";
import { AGENTIC_PROJECTS, SELECTED_PROJECTS } from "~/data/projects";
import type { Project } from "~/data/types";

/**
 * Projects — grouped like the resume: Agentic AI & Multi-Agent Engineering
 * entries are expandable chambers (features, challenges, outcomes);
 * Selected Projects are compact one-line entries.
 *
 * @module sections/projects
 */
const groupHeading: Record<string, string | number> = {
  marginTop: "var(--space-md)",
  marginBottom: "var(--space-sm)",
  fontFamily: "ui-monospace, monospace",
  fontSize: "12px",
  color: "var(--monolith-accent)",
  opacity: 0.7,
  letterSpacing: "0.12em",
  textTransform: "uppercase",
};

const techTag: Record<string, string | number> = {
  fontFamily: "ui-monospace, monospace",
  fontSize: "11px",
  padding: "0.2rem 0.5rem",
  border: "1px solid rgba(244, 244, 245, 0.2)",
  color: "var(--monolith-white)",
  opacity: 0.6,
};

export const ProjectsSection = component$(() => {
  const selected = useStore<{ id: string | null }>({ id: null });

  const renderDetail = (project: Project, isExpanded: boolean) => {
    if (!isExpanded) return null;
    const groups = [
      { label: "FEATURES", items: project.features },
      { label: "CHALLENGES", items: project.challenges },
      { label: "OUTCOMES", items: project.outcomes },
    ];
    return (
      <div style={{ marginTop: "var(--space-md)", maxWidth: "640px" }}>
        {groups.map((g) => (
          <div key={g.label} style={{ marginBottom: "var(--space-sm)" }}>
            <div
              style={{
                fontFamily: "ui-monospace, monospace",
                fontSize: "11px",
                color: "var(--monolith-white)",
                opacity: 0.5,
                marginBottom: "0.5rem",
                letterSpacing: "0.05em",
              }}
            >
              {g.label}
            </div>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {g.items.map((item, ii) => (
                <li
                  key={ii}
                  style={{
                    fontFamily: "ui-monospace, monospace",
                    fontSize: "13px",
                    lineHeight: 1.9,
                    color: "var(--monolith-white)",
                    opacity: 0.8,
                    paddingLeft: "1.5rem",
                    position: "relative",
                  }}
                >
                  <span
                    style={{
                      position: "absolute",
                      left: 0,
                      color: "var(--monolith-white)",
                      opacity: 0.4,
                    }}
                  >
                    ▸
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    );
  };

  const renderTechTags = (project: Project) => (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "0.4rem",
        marginTop: "var(--space-sm)",
        maxWidth: "640px",
      }}
    >
      {project.tech.map((t, ti) => (
        <span key={ti} style={techTag}>
          {t}
        </span>
      ))}
    </div>
  );

  return (
    <section
      id="projects"
      data-section="projects"
      role="region"
      aria-label="Projects"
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
          02
        </span>
        PROJECTS
      </h2>

      {/* Agentic AI & Multi-Agent Engineering — expandable chambers */}
      <div style={groupHeading}>Agentic AI &amp; Multi-Agent Engineering</div>
      <div>
        {AGENTIC_PROJECTS.map((project, i) => {
          const isExpanded = selected.id === project.id;
          return (
            <div
              key={project.id}
              style={{
                borderTop:
                  i === 0
                    ? "1px solid rgba(244, 244, 245, 0.15)"
                    : "1px solid rgba(244, 244, 245, 0.08)",
                paddingTop: "var(--space-md)",
                marginTop: i === 0 ? 0 : "var(--space-md)",
                paddingBottom: "var(--space-md)",
              }}
            >
              <button
                onClick$={() => {
                  selected.id = isExpanded ? null : project.id;
                }}
                aria-expanded={isExpanded}
                style={{
                  display: "block",
                  width: "100%",
                  textAlign: "left",
                  background: "transparent",
                  border: "none",
                  padding: 0,
                  cursor: "pointer",
                  color: "inherit",
                }}
              >
                <div
                  style={{
                    fontFamily: "system-ui, sans-serif",
                    fontSize: "1.15rem",
                    fontWeight: 700,
                    color: "var(--monolith-white)",
                  }}
                >
                  {project.title}
                  {project.org && (
                    <span
                      style={{
                        fontFamily: "ui-monospace, monospace",
                        fontSize: "12px",
                        color: "var(--monolith-white)",
                        marginLeft: "0.75rem",
                        opacity: 0.5,
                      }}
                    >
                      {project.org}
                    </span>
                  )}
                </div>
                <p
                  style={{
                    fontFamily: "system-ui, sans-serif",
                    fontSize: "var(--type-body)",
                    maxWidth: "640px",
                    lineHeight: 1.6,
                    marginTop: "0.5rem",
                    color: "var(--monolith-white)",
                    opacity: 0.8,
                  }}
                >
                  {project.summary}
                </p>
              </button>

              {renderTechTags(project)}
              {renderDetail(project, isExpanded)}
            </div>
          );
        })}
      </div>

      {/* Selected Projects — compact resume-style entries */}
      <div style={{ ...groupHeading, marginTop: "var(--space-lg)" }}>
        Selected Projects
      </div>
      <div>
        {SELECTED_PROJECTS.map((project, i) => {
          const isExpanded = selected.id === project.id;
          return (
            <div
              key={project.id}
              style={{
                borderTop:
                  i === 0
                    ? "1px solid rgba(244, 244, 245, 0.15)"
                    : "1px solid rgba(244, 244, 245, 0.08)",
                paddingTop: "var(--space-sm)",
                paddingBottom: "var(--space-sm)",
              }}
            >
              <button
                onClick$={() => {
                  selected.id = isExpanded ? null : project.id;
                }}
                aria-expanded={isExpanded}
                style={{
                  display: "block",
                  width: "100%",
                  textAlign: "left",
                  background: "transparent",
                  border: "none",
                  padding: 0,
                  cursor: "pointer",
                  color: "inherit",
                }}
              >
                <div
                  style={{
                    fontFamily: "system-ui, sans-serif",
                    fontSize: "var(--type-body)",
                    fontWeight: 600,
                    color: "var(--monolith-white)",
                  }}
                >
                  {project.title}
                  {project.org && (
                    <span
                      style={{
                        fontFamily: "ui-monospace, monospace",
                        fontSize: "11px",
                        color: "var(--monolith-white)",
                        marginLeft: "0.75rem",
                        opacity: 0.5,
                      }}
                    >
                      {project.org}
                    </span>
                  )}
                </div>
                <p
                  style={{
                    fontFamily: "system-ui, sans-serif",
                    fontSize: "13px",
                    maxWidth: "640px",
                    lineHeight: 1.6,
                    marginTop: "0.35rem",
                    marginBottom: 0,
                    color: "var(--monolith-white)",
                    opacity: 0.65,
                  }}
                >
                  {project.summary}
                </p>
              </button>
              {isExpanded && renderTechTags(project)}
              {renderDetail(project, isExpanded)}
            </div>
          );
        })}
      </div>
    </section>
  );
});
