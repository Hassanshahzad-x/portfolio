import type { CaseStudy } from "@/lib/content";

type Arch = CaseStudy["architecture"];

// Topology on a fixed 1040 x 470 board from lg up; the numbered hops below carry the meaning at every width,
// so on phones and tablets the list alone tells the story. Colours come from theme tokens, so both themes work unchanged.
export function Architecture({ arch, label }: { arch: Arch; label: string }) {
  return (
    <figure className="plate overflow-hidden">
      <svg viewBox="0 0 1040 470" role="img" aria-label={label} className="cs-arch hidden w-full lg:block">
        <defs>
          <marker id="cs-head" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M1 1 9 5 1 9" className="cs-head" />
          </marker>
        </defs>
        {arch.columns.map((c) => (
          <g key={c.label}>
            <rect x={c.x - 10} y={14} width={c.w + 20} height={446} rx={10} className="cs-col" />
            <text x={c.x} y={40} className="cs-col-label">
              {c.label.toUpperCase()}
            </text>
          </g>
        ))}
        {arch.edges.map((e) => (
          <polyline
            key={e.n}
            points={e.points.map((p) => p.join(",")).join(" ")}
            className={e.dashed ? "cs-edge cs-dashed" : "cs-edge"}
            markerEnd="url(#cs-head)"
            markerStart={e.both ? "url(#cs-head)" : undefined}
          />
        ))}
        {arch.nodes.map((n) => (
          <g key={n.id}>
            <rect x={n.x} y={n.y} width={n.w} height={n.h} rx={8} className={n.accent ? "cs-node cs-accent" : "cs-node"} />
            <text x={n.x + 14} y={n.y + 28} className="cs-node-label">
              {n.label}
            </text>
            {n.sub.map((t, i) => (
              <text key={t} x={n.x + 14} y={n.y + 50 + i * 19} className="cs-node-sub">
                {t}
              </text>
            ))}
          </g>
        ))}
        {arch.edges.map((e) => (
          <g key={e.n} transform={`translate(${e.at[0]} ${e.at[1]})`}>
            <circle r={11} className="cs-badge" />
            <text className="cs-badge-n" textAnchor="middle" dy="0.35em">
              {e.n}
            </text>
          </g>
        ))}
      </svg>
      <ol className="grid gap-x-8 gap-y-3 p-5 sm:grid-cols-2 md:p-6 lg:grid-cols-3 lg:border-t lg:border-line">
        {arch.hops.map((h) => (
          <li key={h.n} className="grid grid-cols-[1.5rem_1fr] gap-3">
            <span
              aria-hidden
              className="mt-0.5 grid size-5 place-items-center rounded-full bg-accent-ink font-mono text-[0.6875rem] font-semibold text-white dark:text-black"
            >
              {h.n}
            </span>
            <p className="text-[0.875rem] leading-relaxed text-fg-2">
              <span className="font-mono text-[0.75rem] text-fg">{h.route}</span>
              <br />
              {h.body}
            </p>
          </li>
        ))}
      </ol>
      {arch.note && <figcaption className="meta border-t border-line px-5 py-4 md:px-6">{arch.note}</figcaption>}
    </figure>
  );
}
