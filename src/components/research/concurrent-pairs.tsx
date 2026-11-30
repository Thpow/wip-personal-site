import { component$, useStore } from "@builder.io/qwik";
import { CONCURRENT_PAIRS, AGENTS_BY_NUMBER } from "~/data/agents";

// ─── Layout constants ─────────────────────────────────────────────────
const VIEW_W = 800;
const VIEW_H = 320; // 2 pair groups (3 beams + 2 beams) with group titles
const BEAM_H = 24; // beam thickness — tall enough to hold an inline label
const PAIR_GAP = 52; // vertical gap between pair groups
const BEAM_GAP = 42; // vertical gap between parallel beams within a pair
const GROUP_TITLE_H = 26; // vertical space reserved above each group title
const BEAM_X = 64;
const BEAM_END_X = VIEW_W - 64;

interface Beam {
  agent: number;
  isPrimary: boolean;
  x: number; // beam left x
  y: number; // beam top y
  label: string;
  role: string;
}

interface PairGroup {
  pairIndex: number;
  title: string;
  beams: Beam[];
  topY: number;
}

const AGENT_LABELS: Record<number, string> = {
  1: "1 CODER",
  2: "2 REVIEWER",
  3: "3 DIRECTOR",
  4: "4 QUALITY",
  6: "6 DOCS",
  7: "7 IDEAS",
};

function buildPairGroups(): PairGroup[] {
  let currentY = 20;

  return CONCURRENT_PAIRS.map((pair, pairIndex) => {
    const allAgents = [pair.primary, ...pair.companions];
    const groupTop = currentY + GROUP_TITLE_H;

    const beams: Beam[] = allAgents.map((agent, bi) => {
      const agentSpec = AGENTS_BY_NUMBER[agent];
      return {
        agent,
        isPrimary: agent === pair.primary,
        x: BEAM_X,
        y: groupTop + bi * BEAM_GAP,
        label: AGENT_LABELS[agent] ?? `AGENT ${agent}`,
        role: agentSpec?.role ?? "",
      };
    });

    const primaryLabel = AGENT_LABELS[pair.primary] ?? `AGENT ${pair.primary}`;
    const group: PairGroup = {
      pairIndex,
      title: `PAIR ${pairIndex + 1} — ${primaryLabel} PRIMARY + ${pair.companions.length} COMPANION${pair.companions.length > 1 ? "S" : ""}`,
      beams,
      topY: groupTop,
    };

    currentY = groupTop + (allAgents.length - 1) * BEAM_GAP + BEAM_H + PAIR_GAP;
    return group;
  });
}

const PAIR_GROUPS = buildPairGroups();

export const ConcurrentPairs = component$(() => {
  const state = useStore<{ hoveredAgent: number | null }>({
    hoveredAgent: null,
  });

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        maxWidth: "100%",
      }}
    >
      <svg
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        style={{ width: "100%", height: "auto", display: "block" }}
        role="img"
        aria-label="Concurrent pairs — two concurrent-pair relationships shown as parallel load-bearing beams with tie-beams"
      >
        <title>Concurrent Pairs Diagram</title>
        <desc>
          Two concurrent-pair relationships rendered as parallel load-bearing beams. The
          first group shows Agent 1 (Coder) running with companions 2 (Reviewer) and 4
          (Quality). The second group shows Agent 6 (Documentation) running with companion
          7 (Ideas). Dashed tie-beams connect the parallel beams at left and right ends.
        </desc>
        <style
          dangerouslySetInnerHTML={`
          rect[data-agent]:hover { stroke-opacity: 1.0; }
          rect[data-agent]:focus-visible { stroke-opacity: 1.0; outline: 1px solid #22d3ee; }
        `}
        />
        {PAIR_GROUPS.map((group) => (
          <g key={group.pairIndex}>
            {/* Group title */}
            <text
              x={BEAM_X - 4}
              y={group.topY - 10}
              font-family="ui-monospace, monospace"
              font-size={10}
              fill="#22d3ee"
              opacity={0.55}
              letter-spacing="0.1em"
            >
              {group.title}
            </text>

            {/* Parallel beams */}
            {group.beams.map((beam) => {
              const isHovered = state.hoveredAgent === beam.agent;
              const opacity = isHovered ? 1.0 : 0.6;
              const strokeWidth = beam.isPrimary ? 1.5 : 1;
              const beamLen = BEAM_END_X - BEAM_X;

              return (
                <g key={beam.agent}>
                  <rect
                    x={beam.x}
                    y={beam.y}
                    width={beamLen}
                    height={BEAM_H}
                    fill="#0a0a0c"
                    stroke="#22d3ee"
                    stroke-opacity={opacity}
                    stroke-width={strokeWidth}
                    data-agent={beam.agent}
                    tabindex={0}
                    role="button"
                    aria-label={`${beam.label}${beam.isPrimary ? " (primary writer)" : " (read-only companion)"}`}
                    style={{ cursor: "pointer", outline: "none" }}
                    onMouseEnter$={() => {
                      state.hoveredAgent = beam.agent;
                    }}
                    onMouseLeave$={() => {
                      state.hoveredAgent = null;
                    }}
                    onKeyDown$={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        state.hoveredAgent =
                          state.hoveredAgent === beam.agent ? null : beam.agent;
                      }
                    }}
                  />
                  {/* Primary beam marker — small cyan cap on the left */}
                  {beam.isPrimary && (
                    <rect
                      x={beam.x - 4}
                      y={beam.y - 2}
                      width={4}
                      height={BEAM_H + 4}
                      fill="#22d3ee"
                      opacity={0.6}
                    />
                  )}
                  {/* Beam label — inside the beam, left end */}
                  <text
                    x={beam.x + 14}
                    y={beam.y + BEAM_H / 2 + 4.5}
                    font-family="ui-monospace, monospace"
                    font-size={12}
                    font-weight={600}
                    fill={isHovered ? "#22d3ee" : "#f4f4f5"}
                    opacity={isHovered ? 1.0 : 0.9}
                  >
                    {beam.label}
                    {beam.isPrimary ? "  ◆" : ""}
                  </text>
                  {/* Role annotation — inside the beam, right end */}
                  <text
                    x={beam.x + beamLen - 14}
                    y={beam.y + BEAM_H / 2 + 4}
                    text-anchor="end"
                    font-family="ui-monospace, monospace"
                    font-size={10}
                    fill="#f4f4f5"
                    opacity={0.45}
                  >
                    {beam.isPrimary ? "writes" : "read-only companion"}
                  </text>
                </g>
              );
            })}

            {/* Tie-beams connecting parallel beams at mid-height */}
            {group.beams.slice(1).map((beam, bi) => {
              const prevBeam = group.beams[bi]!;
              const y1 = prevBeam.y + BEAM_H / 2;
              const y2 = beam.y + BEAM_H / 2;
              return [BEAM_X + 40, BEAM_END_X - 40].map((tieX) => (
                <line
                  key={`tie-${group.pairIndex}-${bi}-${tieX}`}
                  x1={tieX}
                  y1={y1}
                  x2={tieX}
                  y2={y2}
                  stroke="#22d3ee"
                  stroke-opacity={0.3}
                  stroke-width={1}
                  stroke-dasharray="4 2"
                />
              ));
            })}
          </g>
        ))}
      </svg>

      {/* Legend */}
      <div
        style={{
          marginTop: "0.5rem",
          padding: "0.5rem 0.75rem",
          fontFamily: "ui-monospace, monospace",
          fontSize: "10px",
          color: "#f4f4f5",
          opacity: 0.5,
          lineHeight: 1.6,
        }}
      >
        <span style={{ color: "#22d3ee" }}>◆</span> primary writer
        {"   "}
        <span style={{ color: "#22d3ee", opacity: 0.3 }}>┊</span> tie-beam
        (read-only companion runs simultaneously)
      </div>
    </div>
  );
});
