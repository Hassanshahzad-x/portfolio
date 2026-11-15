import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/ssr";
import { allProjects, type Project } from "@/lib/content";
import { ProjectFigure } from "@/components/figures";
import { Kicker, Thread } from "@/components/trace/thread";
import { CaseButton, LiveLink } from "./project-list";

// Homepage stops from 03: one per featured project, the pitch on top and its full-width "how it works" figure below.
export const FIRST_STOP = 3;

function Stop({ project: p, index, total }: { project: Project; index: number; total: number }) {
  const n = FIRST_STOP + index;
  return (
    <article aria-labelledby={`p-${p.slug}`} data-stop={n} data-label={p.name.toLowerCase()} className="relative py-16 lg:py-24">
      <Thread />
      <div className="shell relative">
        <Kicker n={n} label={`project ${index + 1} of ${total}`} extra={p.context} />
        <div className="reveal mt-8 grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <h3 id={`p-${p.slug}`} className="font-display text-h2 font-[430]">
              {p.name}
              <span className="text-accent">.</span>
            </h3>
            <p className="mt-3 font-display text-[1.25rem] text-fg-2 italic">{p.kind}</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <CaseButton project={p} />
              {p.url && <LiveLink url={p.url} name={p.name} />}
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="max-w-[56ch] text-lead text-fg-2">{p.summary}</p>
            {p.metrics.length > 0 ? (
              <dl className="mt-8 grid gap-x-8 border-t border-line sm:grid-cols-2">
                {p.metrics.map((m) => (
                  <div key={m.label} className="grid grid-cols-[minmax(5.5rem,auto)_1fr] items-baseline gap-4 border-b border-line py-3">
                    <dd className="font-display text-[1.5rem] leading-none text-accent-ink tabular-nums">{m.value}</dd>
                    <dt className="text-[0.875rem] text-fg-2">{m.label}</dt>
                  </div>
                ))}
              </dl>
            ) : null}
            <p className="mt-6 font-mono text-[0.75rem] text-fg-3">{p.stack.join(" · ")}</p>
          </div>
        </div>

        <div className="reveal mt-12">
          <ProjectFigure slug={p.slug} n={n} />
        </div>
      </div>
    </article>
  );
}

// The first few get a full stop with their diagram; the rest share one compact stop. Diagrams for all live on /work/[slug].
const FEATURED = 3;
const featured = allProjects.slice(0, FEATURED);
const rest = allProjects.slice(FEATURED);
export const WORK_STOPS = FEATURED + 1;

function MoreProjects() {
  const n = FIRST_STOP + FEATURED;
  return (
    <article aria-labelledby="more-title" data-stop={n} data-label="more projects" className="relative py-16 lg:py-24">
      <Thread />
      <div className="shell relative">
        <Kicker n={n} label="more projects" />
        <div className="reveal mt-8 flex flex-wrap items-end justify-between gap-6">
          <h3 id="more-title" className="font-display text-h2 font-[430]">
            More projects<span className="text-accent">.</span>
          </h3>
          <Link href="/work" className="link-draw inline-flex items-center gap-1.5 font-medium">
            All projects <ArrowRight size={15} aria-hidden />
          </Link>
        </div>
        <ul className="reveal mt-10 grid border-t border-line md:grid-cols-2 md:gap-x-10">
          {rest.map((p) => (
            <li key={p.slug} className="border-b border-line">
              <Link href={`/work/${p.slug}`} className="group/row flex items-baseline justify-between gap-4 py-5">
                <span>
                  <span className="block font-display text-[1.5rem] leading-tight font-[430]">{p.name}</span>
                  <span className="block font-display text-fg-3 italic">{p.kind}</span>
                </span>
                <ArrowRight
                  size={18}
                  aria-hidden
                  className="shrink-0 text-fg-3 transition-[color,translate] duration-(--dur-fast) group-hover/row:translate-x-0.5 group-hover/row:text-accent-ink"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export function SelectedWork() {
  return (
    <section id="work" aria-labelledby="work-title">
      <h2 id="work-title" className="sr-only">
        Products I architected and shipped
      </h2>
      {featured.map((p, i) => (
        <Stop key={p.slug} project={p} index={i} total={FEATURED} />
      ))}
      <MoreProjects />
    </section>
  );
}
