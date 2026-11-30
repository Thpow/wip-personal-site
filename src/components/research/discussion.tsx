import { component$ } from "@builder.io/qwik";
import { PAPER_SECTIONS } from "~/data/paper";
import { ConcurrentPairs } from "./concurrent-pairs";

const FIGURE_AFTER = "Concurrent-pair redundancy";

export const Discussion = component$(() => {
  const discussion = PAPER_SECTIONS.find((s) => s.id === "discussion");
  if (!discussion) return null;

  const paragraphs = discussion.content.split("\n\n");

  const figure = (
    <figure
      style={{
        margin: "2rem 0 2.5rem",
        padding: "1rem",
        border: "1px solid rgba(34, 211, 238, 0.18)",
        background: "rgba(10, 12, 16, 0.55)",
        borderRadius: "4px",
      }}
    >
      <div
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "10px",
          color: "var(--monolith-accent)",
          opacity: 0.7,
          letterSpacing: "0.1em",
          marginBottom: "0.5rem",
        }}
      >
        FIGURE 4 — CONCURRENT PAIRS
      </div>
      <ConcurrentPairs />
      <figcaption
        style={{
          marginTop: "0.75rem",
          fontFamily: "ui-monospace, monospace",
          fontSize: "10px",
          color: "#f4f4f5",
          opacity: 0.5,
          lineHeight: 1.6,
        }}
      >
        <span style={{ color: "#22d3ee" }}>Figure 4.</span> The two concurrent
        pairs as parallel load-bearing beams. The primary writer carries the
        turn; read-only companions run alongside in the same ThreadPoolExecutor
        without blocking it.
      </figcaption>
    </figure>
  );

  return (
    <section
      data-section="discussion"
      role="region"
      aria-label="Discussion"
      style={{
        padding: "var(--space-lg) var(--space-md)",
        maxWidth: "100%",
      }}
    >
      <h2
        class="section-heading"
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "var(--type-heading)",
          fontWeight: 900,
          letterSpacing: "-0.01em",
          marginBottom: "var(--space-md)",
          color: "var(--monolith-white)",
        }}
      >
        <span style={{ color: "var(--monolith-accent)", marginRight: "0.75rem" }}>
          05
        </span>
        DISCUSSION
      </h2>

      <div style={{ maxWidth: "var(--measure)" }}>
        {paragraphs.map((para, i) => {
          // ## prefix → h3 subsection heading (cyan monospace)
          if (para.startsWith("## ")) {
            return (
              <h3
                key={i}
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "var(--type-mono)",
                  color: "var(--monolith-white)",
                  opacity: 0.5,
                  marginTop: "var(--space-md)",
                  marginBottom: "0.75rem",
                  letterSpacing: "0.05em",
                }}
              >
                {para.slice(3)}
              </h3>
            );
          }
          return (
            <div key={i}>
              <p
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "var(--type-body)",
                  lineHeight: 1.7,
                  marginBottom: "1rem",
                  color: "var(--monolith-white)",
                  opacity: 0.85,
                }}
              >
                {para}
              </p>
              {para.startsWith(FIGURE_AFTER) && figure}
            </div>
          );
        })}
      </div>
    </section>
  );
});
