"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight } from "@phosphor-icons/react";
import { NodeIllustration } from "@/components/workflow/art";
import { hues } from "@/components/workflow/workflow-diagram";
import type { CaseStudy } from "@/lib/content";

// The detailed, step-by-step view of a product's workflows. The homepage card keeps the one-glance overview.
export function FlowWalkthrough({ flows, id }: { flows: CaseStudy["flows"]; id: string }) {
  const [f, setF] = useState(0);
  const [s, setS] = useState(0);
  const flow = flows[f];
  const step = flow.steps[s];
  const pick = (i: number) => {
    setF(i);
    setS(0);
  };

  return (
    <div className="plate wf-plate overflow-hidden">
      <div role="tablist" aria-label="Workflows" className="flex gap-1 overflow-x-auto border-b border-line px-3 pt-3 sm:px-5">
        {flows.map((x, i) => (
          <button
            key={x.id}
            type="button"
            role="tab"
            id={`${id}-tab-${x.id}`}
            aria-selected={i === f}
            aria-controls={`${id}-panel`}
            onClick={() => pick(i)}
            onKeyDown={(e) => {
              const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
              if (!d) return;
              const n = (f + d + flows.length) % flows.length;
              pick(n);
              document.getElementById(`${id}-tab-${flows[n].id}`)?.focus();
            }}
            tabIndex={i === f ? 0 : -1}
            className={`-mb-px shrink-0 border-b-2 px-3 py-2.5 text-[0.9375rem] font-medium transition-colors ${
              i === f ? "border-accent text-fg" : "border-transparent text-fg-3 hover:text-fg-2"
            }`}
          >
            {x.label}
            <span aria-hidden className="ml-2 font-mono text-[0.75rem] text-fg-3">{x.steps.length}</span>
          </button>
        ))}
      </div>

      <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${flow.id}`} className="grid lg:grid-cols-12">
        <div className="border-line p-4 sm:p-6 lg:col-span-5 lg:border-r">
          <p className="text-[0.9375rem] text-fg-2">{flow.intro}</p>
          <ol className="mt-5 grid gap-1.5">
            {flow.steps.map((x, i) => (
              <li key={x.title}>
                <button
                  type="button"
                  onClick={() => setS(i)}
                  aria-current={i === s ? "step" : undefined}
                  className={`press grid w-full grid-cols-[1.75rem_1fr] items-center gap-3 rounded-lg border px-3 py-2.5 text-left transition-colors ${
                    i === s ? "border-line-strong bg-raised" : "border-transparent hover:bg-raised/60"
                  }`}
                >
                  <span
                    className={`grid size-6 place-items-center rounded-full font-mono text-[0.6875rem] font-semibold ${
                      i === s ? "bg-accent-ink text-white dark:text-black" : "border border-line-strong text-fg-3"
                    }`}
                  >
                    {i + 1}
                  </span>
                  <span className={`text-[0.9375rem] leading-snug ${i === s ? "font-semibold text-fg" : "text-fg-2"}`}>{x.title}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>

        <div
          aria-live="polite"
          className="wf-hue cs-live flex flex-col border-t border-line p-4 sm:p-6 lg:col-span-7 lg:border-t-0"
          style={{ "--hue": hues[step.hue] } as React.CSSProperties}
        >
          <div className="grid gap-5 sm:grid-cols-[minmax(0,11rem)_1fr] sm:items-start">
            <div key={`${flow.id}-${s}`} className="cs-well aspect-[4/3] w-full max-w-[11rem] rounded-xl bg-(--tint) p-2">
              <NodeIllustration name={step.art} />
            </div>
            <div>
              <p className="kicker">
                step <b>{s + 1}</b> of {flow.steps.length}
              </p>
              <h3 className="mt-1.5 font-display text-[1.5rem] leading-tight font-[430]">{step.title}</h3>
            </div>
          </div>
          <dl className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <dt className="meta">What happens</dt>
              <dd className="mt-1.5 text-[0.9375rem] leading-relaxed text-fg-2">{step.what}</dd>
            </div>
            <div>
              <dt className="meta">Why it matters</dt>
              <dd className="mt-1.5 text-[0.9375rem] leading-relaxed text-fg">{step.value}</dd>
            </div>
          </dl>
          <p className="mt-6 font-mono text-[0.75rem] text-fg-3">
            <span className="sr-only">Runs on: </span>
            {step.tech.join(" · ")}
          </p>
          <div className="mt-auto flex items-center justify-between gap-3 pt-6">
            <button
              type="button"
              onClick={() => setS(s - 1)}
              disabled={s === 0}
              className="press inline-flex items-center gap-1.5 text-[0.875rem] text-fg-2 hover:text-fg disabled:invisible"
            >
              <ArrowLeft size={14} aria-hidden /> Previous
            </button>
            {s < flow.steps.length - 1 ? (
              <button
                type="button"
                onClick={() => setS(s + 1)}
                className="press inline-flex items-center gap-1.5 rounded-full bg-fg px-4 py-2 text-[0.875rem] font-medium text-bg hover:bg-accent-ink"
              >
                Next: {flow.steps[s + 1].title} <ArrowRight size={14} aria-hidden />
              </button>
            ) : f < flows.length - 1 ? (
              <button
                type="button"
                onClick={() => pick(f + 1)}
                className="press inline-flex items-center gap-1.5 rounded-full border border-line-strong px-4 py-2 text-[0.875rem] font-medium hover:border-accent"
              >
                {flows[f + 1].label} <ArrowRight size={14} aria-hidden />
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
