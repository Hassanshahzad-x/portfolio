import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "@phosphor-icons/react/ssr";
import { allProjects as projects, type CaseStudy, type Project } from "@/lib/content";
import { ProjectFrame } from "@/components/projects/project-frame";
import { SystemDiagram } from "@/components/projects/system-diagram";
import { FIRST_STOP } from "@/components/projects/selected-work";
import { ProjectFigure } from "@/components/figures";
import { FlowWalkthrough } from "@/components/case-study/flow-walkthrough";
import { Architecture } from "@/components/case-study/architecture";
import { Stack } from "@/components/case-study/stack";

// Only listed projects have case studies; anything else is a real 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  const title = `${p.name}: ${p.kind}`;
  return {
    title,
    description: p.summary,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: { title, description: p.summary, url: `/work/${p.slug}`, type: "article" },
  };
}

const host = (url: string) => new URL(url).host.replace(/^www\./, "");

function Heading({ id, n, children }: { id: string; n: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="font-display text-h3 font-[430]">
      <span className="kicker mb-3 block">
        <b>{n}</b>
      </span>
      {children}
      <span className="text-accent">.</span>
    </h2>
  );
}

// Heading left, content right. Sections that need the full width use Wide instead.
function Block({ id, n, title, children }: { id: string; n: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="reveal grid gap-6 border-t border-line py-14 md:py-20 lg:grid-cols-12 lg:gap-10">
      <div className="lg:col-span-4">
        <Heading id={id} n={n}>
          {title}
        </Heading>
      </div>
      <div className="lg:col-span-8">{children}</div>
    </section>
  );
}

function Wide({ id, n, title, aside, children }: { id: string; n: string; title: string; aside?: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="reveal border-t border-line py-14 md:py-20">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
        <Heading id={id} n={n}>
          {title}
        </Heading>
        {aside && <p className="max-w-[44ch] text-fg-2">{aside}</p>}
      </div>
      <div className="mt-10">{children}</div>
    </section>
  );
}

function Metrics({ items, size = "lg" }: { items: Project["metrics"]; size?: "lg" | "md" }) {
  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4">
      {items.map((m) => (
        <div key={m.label} className="flex flex-col border-t border-line pt-4">
          <dt className="meta order-2 mt-3">{m.label}</dt>
          <dd
            className={`-order-1 font-display leading-none text-accent-ink tabular-nums ${
              size === "lg" ? "text-[clamp(1.75rem,1.2rem+1.8vw,2.75rem)]" : "text-[clamp(1.5rem,1.1rem+1.2vw,2.25rem)]"
            }`}
          >
            {m.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

// The relevance floor, drawn as the branch it is.
function ThresholdFigure() {
  return (
    <figure className="mt-8 border border-line bg-surface p-4 sm:p-5" aria-label="How the relevance floor routes a question">
      <div className="flex flex-wrap items-center gap-2 font-mono text-[0.75rem] text-fg-2">
        <span className="border border-line-strong bg-raised px-2 py-1">question</span>
        <ArrowRight size={12} aria-hidden className="text-fg-3" />
        <span className="border border-line-strong bg-raised px-2 py-1">top 12 · cosine · MMR</span>
        <ArrowRight size={12} aria-hidden className="text-fg-3" />
        <span className="border border-accent bg-raised px-2 py-1 text-fg">any passage ≥ 0.15?</span>
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <div className="border-l-2 border-success pl-3">
          <p className="font-mono text-[0.75rem] text-success">yes</p>
          <p className="mt-1 text-[0.875rem] text-fg-2">
            <span className="font-semibold text-fg">Grounded mode.</span> Context digest with speaker, timestamp and score, plus answering rules.
          </p>
        </div>
        <div className="border-l-2 border-accent pl-3">
          <p className="font-mono text-[0.75rem] text-accent-ink">no</p>
          <p className="mt-1 text-[0.875rem] text-fg-2">
            <span className="font-semibold text-fg">No-context mode.</span> Answer with uncertainty, in the person&apos;s manner. Never invent.
          </p>
        </div>
      </div>
    </figure>
  );
}

function DeepDive({ d, i }: { d: CaseStudy["deepDives"][number]; i: number }) {
  const id = `dive-${i}`;
  return (
    <article aria-labelledby={id} className="reveal grid gap-6 border-t border-line py-12 first:border-t-0 first:pt-0 lg:grid-cols-12 lg:gap-10">
      <div className="lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
        <p className="font-display text-[2.5rem] leading-none text-accent-ink tabular-nums">{String(i + 1).padStart(2, "0")}</p>
        <h3 id={id} className="mt-4 font-display text-[1.625rem] leading-tight font-[430]">
          {d.title}
        </h3>
        <p className="mt-4 text-fg-2">{d.problem}</p>
      </div>
      <div className="lg:col-span-8">
        <dl className="grid gap-6">
          <div>
            <dt className="meta">Why it was hard</dt>
            <dd className="mt-1.5 max-w-[64ch] text-fg-2">{d.difficulty}</dd>
          </div>
          <div>
            <dt className="meta">What I did</dt>
            <dd className="mt-2">
              <ol className="grid max-w-[64ch] gap-2.5">
                {d.approach.map((a, k) => (
                  <li key={a} className="grid grid-cols-[1.5rem_1fr] gap-2">
                    <span className="font-mono text-[0.8125rem] text-fg-3 tabular-nums">{k + 1}.</span>
                    <span>{a}</span>
                  </li>
                ))}
              </ol>
              {d.figure === "threshold" && <ThresholdFigure />}
            </dd>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <dt className="meta">Trade-off</dt>
              <dd className="mt-1.5 text-[0.9375rem] text-fg-2">{d.tradeoff}</dd>
            </div>
            <div className="border-l-2 border-accent pl-4">
              <dt className="meta">Outcome</dt>
              <dd className="mt-1.5 text-[0.9375rem]">{d.outcome}</dd>
            </div>
          </div>
        </dl>
      </div>
    </article>
  );
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const index = projects.findIndex((x) => x.slug === slug);
  if (index === -1) notFound();
  const p = projects[index];
  const s = p.study;
  const next = projects[(index + 1) % projects.length];
  const n = FIRST_STOP + index;
  // Section numbers follow whichever sections this project actually has.
  let k = 0;
  const num = () => String(++k).padStart(2, "0");

  return (
    <article className="shell">
      <header className="pt-10 pb-12 md:pt-16 md:pb-16">
        <Link href="/work" className="meta enter group inline-flex items-center gap-1.5 hover:text-fg">
          <ArrowLeft size={13} aria-hidden className="transition-transform group-hover:-translate-x-0.5" />
          All projects
        </Link>
        <p className="kicker mt-10">
          case study · <b>{String(n).padStart(2, "0")}</b> · {s?.type ?? p.context}
        </p>
        <h1 className="enter mt-5 font-display text-display font-[430]" style={{ "--i": 1 } as React.CSSProperties}>
          {p.name}
          <span className="text-accent">.</span>
        </h1>
        <p className="enter mt-4 font-display text-h3 text-fg-2 italic" style={{ "--i": 2 } as React.CSSProperties}>
          {p.kind}
        </p>
        {s && (
          <p className="enter mt-8 max-w-[52ch] text-lead" style={{ "--i": 3 } as React.CSSProperties}>
            {p.summary}
          </p>
        )}
        <dl
          className="enter mt-12 grid gap-6 sm:grid-cols-3"
          style={{ "--i": 3 } as React.CSSProperties}
        >
          <div className="border-t border-line pt-4">
            <dt className="meta">Role</dt>
            <dd className="mt-1.5">{p.context}</dd>
          </div>
          {p.period && (
            <div className="border-t border-line pt-4">
              <dt className="meta">Timeline</dt>
              <dd className="mt-1.5">{p.period}</dd>
            </div>
          )}
          {(p.url || s) && (
            <div className="border-t border-line pt-4">
              <dt className="meta">Links</dt>
              <dd className="mt-1.5 flex flex-col gap-1">
                {p.url && (
                  <a href={p.url} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-1 self-start">
                    <span className="link-draw">{host(p.url)}</span>
                    <ArrowUpRight size={14} aria-hidden className="text-accent-ink" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                )}
                {s && <span className="text-fg-3">{s.source}</span>}
              </dd>
            </div>
          )}
        </dl>
        {s && (
          <div className="enter mt-10 grid gap-4 border-t border-line pt-6 lg:grid-cols-12 lg:gap-10" style={{ "--i": 4 } as React.CSSProperties}>
            <p className="meta lg:col-span-4">What I owned</p>
            <ul className="grid gap-x-10 gap-y-3 sm:grid-cols-2 lg:col-span-8">
              {s.responsibilities.map((r) => (
                <li key={r} className="grid grid-cols-[14px_1fr] gap-3 text-[0.9375rem] text-fg-2">
                  <span aria-hidden className="mt-[0.6em] size-1.5 rounded-full bg-accent" />
                  {r}
                </li>
              ))}
            </ul>
          </div>
        )}
      </header>

      <div className="enter grid gap-10 lg:grid-cols-12" style={{ "--i": 5 } as React.CSSProperties}>
        {!s && (
          <div className="lg:col-span-12">
            <ProjectFigure slug={p.slug} n={n} />
          </div>
        )}
        {p.image && (
          <figure className={s ? "lg:col-span-8 lg:col-start-3" : "lg:col-span-10 lg:col-start-2"}>
            <ProjectFrame src={p.image} alt={`${p.name} live product screen.`} url={p.url} sizes="(min-width: 1024px) 80vw, 100vw" priority />
            <figcaption className="kicker mt-4">
              fig. <b>{String(n).padStart(2, "0")}a</b> · {s?.heroCaption ?? "the live product"}
            </figcaption>
          </figure>
        )}
      </div>

      {!s && (
        <section aria-label="Overview" className="reveal pt-16 pb-16 md:pt-24 md:pb-24">
          <p className="max-w-[40ch] font-display text-[clamp(1.5rem,1.1rem+1.6vw,2.5rem)] leading-[1.2] tracking-[-0.01em]">{p.summary}</p>
          {p.metrics.length > 0 && (
            <div className="mt-14">
              <Metrics items={p.metrics} />
            </div>
          )}
        </section>
      )}

      <div className={s ? "mt-16 md:mt-24" : ""}>
        <Block id="challenge" n={num()} title="The challenge">
          <p className="max-w-[60ch] text-lead text-fg-2">{p.problem}</p>
          {s && (
            <dl className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {s.constraints.map((c) => (
                <div key={c.title} className="border-t border-line pt-4">
                  <dt className="font-semibold">{c.title}</dt>
                  <dd className="mt-1.5 text-[0.9375rem] text-fg-2">{c.body}</dd>
                </div>
              ))}
            </dl>
          )}
        </Block>
      </div>

      <Block id="solution" n={num()} title="The solution">
        {s ? (
          <ol className="border-t border-line">
            {s.decisions.map((d) => (
              <li key={d.title} className="grid gap-2 border-b border-line py-6 sm:grid-cols-[7rem_1fr] sm:gap-6">
                <span className="font-mono text-[0.75rem] tracking-[0.04em] text-accent-ink uppercase sm:pt-1.5">{d.answers}</span>
                <div>
                  <h3 className="font-display text-[1.375rem] leading-snug font-[430]">{d.title}</h3>
                  <p className="mt-2 max-w-[60ch] text-fg-2">{d.body}</p>
                </div>
              </li>
            ))}
          </ol>
        ) : (
          <p className="max-w-[60ch] text-lead text-fg-2">{p.solution}</p>
        )}
      </Block>

      {!s && (
        <Block id="built" n={num()} title="What I built">
          <ul className="space-y-4">
            {p.contribution.map((c) => (
              <li key={c} className="grid max-w-[64ch] grid-cols-[14px_1fr] gap-4">
                <span aria-hidden className="mt-[0.6em] size-1.5 rounded-full bg-accent" />
                {c}
              </li>
            ))}
          </ul>
        </Block>
      )}

      {s && (
        <Wide
          id="walkthrough"
          n={num()}
          title="Product walkthrough"
          aside={s.walkthroughIntro}
        >
          <FlowWalkthrough flows={s.flows} id={`flow-${p.slug}`} />
          {s.screens?.length ? (
            <div className="mt-16 grid gap-14 md:mt-20 md:gap-20">
              {s.screens.map((sc, i) => (
                <figure key={sc.title} className="reveal grid items-center gap-6 lg:grid-cols-12 lg:gap-12">
                  <div className={`lg:col-span-7 ${i % 2 ? "lg:order-2" : ""}`}>
                    <ProjectFrame src={sc.image} alt={sc.alt} url={p.url} sizes="(min-width: 1024px) 56vw, 100vw" />
                  </div>
                  <figcaption className="lg:col-span-5">
                    <p className="kicker">
                      screen <b>{String(i + 1).padStart(2, "0")}</b> · {sc.caption}
                    </p>
                    <h3 className="mt-3 font-display text-[1.625rem] leading-tight font-[430]">{sc.title}</h3>
                    <p className="mt-3 text-fg-2">{sc.body}</p>
                    <p className="mt-5 border-l-2 border-accent pl-4 text-[0.9375rem]">{sc.value}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : null}
        </Wide>
      )}

      <Wide
        id="architecture"
        n={num()}
        title="System architecture"
        aside={s?.architectureIntro}
      >
        {s ? (
          <Architecture arch={s.architecture} label={`${p.name} architecture: ${s.architecture.hops.map((h) => `${h.n}. ${h.route}`).join("; ")}`} />
        ) : (
          <figure className="plate p-5 md:p-8">
            <SystemDiagram project={p} />
            {p.systemNote && <figcaption className="meta mt-6 border-t border-line pt-4">{p.systemNote}</figcaption>}
          </figure>
        )}
      </Wide>

      <Block id="stack" n={num()} title="Technology">
        {s ? <Stack groups={s.stack} /> : <p className="text-fg-2">{p.stack.join(" · ")}</p>}
      </Block>

      {s ? (
        <Wide id="deep-dives" n={num()} title="Engineering deep dives" aside="The problems that took the most thought, and what each solution cost.">
          {s.deepDives.map((d, i) => (
            <DeepDive key={d.title} d={d} i={i} />
          ))}
        </Wide>
      ) : (
        p.challenges.length > 0 && (
          <Block id="challenges" n={num()} title="Engineering challenges">
            <div className="grid gap-x-10 gap-y-12 md:grid-cols-2">
              {p.challenges.map((c) => (
                <div key={c.title}>
                  <h3 className="font-display text-xl font-medium">{c.title}</h3>
                  <p className="mt-3 text-fg-2">{c.body}</p>
                </div>
              ))}
            </div>
          </Block>
        )
      )}

      <Block id="results" n={num()} title="Results">
        {s ? (
          <>
            <Metrics items={p.metrics} size="md" />
            <p className="meta mt-5 max-w-[64ch]">{s.metricsNote}</p>
            <h3 className="meta mt-12">Delivered</h3>
            <ul className="mt-3 border-t border-line">
              {s.delivered.map((r) => (
                <li key={r} className="grid grid-cols-[1.25rem_1fr] gap-3 border-b border-line py-3.5">
                  <Check size={16} aria-hidden className="mt-1 text-success" />
                  {r}
                </li>
              ))}
            </ul>
          </>
        ) : (
          <ul className="space-y-4">
            {p.results.map((r) => (
              <li key={r} className="max-w-[60ch] border-b border-line pb-4 text-lead last:border-b-0">
                {r}
              </li>
            ))}
          </ul>
        )}
      </Block>

      {s && s.learnings.length > 0 && (
        <Block id="learnings" n={num()} title="Learnings and next steps">
          <dl className="grid gap-x-8 gap-y-8 md:grid-cols-3">
            {s.learnings.map((l) => (
              <div key={l.title}>
                <dt className="font-semibold">{l.title}</dt>
                <dd className="mt-2 text-[0.9375rem] text-fg-2">{l.body}</dd>
              </div>
            ))}
          </dl>
        </Block>
      )}

      <nav aria-label="Project links and next project" className="border-t border-line py-16 md:py-24">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          {p.url && (
            <a
              href={p.url}
              target="_blank"
              rel="noreferrer"
              className="press inline-flex items-center gap-2 rounded-full bg-fg px-5 py-2.5 text-[0.9375rem] font-medium text-bg hover:bg-accent-ink"
            >
              Visit {host(p.url)}
              <ArrowUpRight size={15} aria-hidden />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
          {s && <span className="text-[0.9375rem] text-fg-3">Source: {s.source.toLowerCase()}</span>}
          <Link href="/work" className="link-draw text-[0.9375rem] text-fg-2 hover:text-fg">
            All projects
          </Link>
        </div>
        <Link href={`/work/${next.slug}`} className="group mt-16 block">
          <span className="kicker">next on the trace →</span>
          <span className="mt-4 flex items-center justify-between gap-6">
            <span className="font-display text-h2 font-[430]">
              {next.name}
              <span className="text-accent">.</span>
              <span className="block font-display text-h3 text-fg-3 italic transition-colors duration-(--dur-med) group-hover:text-fg-2">{next.kind}</span>
            </span>
            <ArrowRight
              size={40}
              aria-hidden
              className="shrink-0 text-accent-ink transition-transform duration-(--dur-med) ease-(--ease-out) group-hover:translate-x-2"
            />
          </span>
        </Link>
      </nav>
    </article>
  );
}
