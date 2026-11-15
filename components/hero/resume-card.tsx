import { EnvelopeSimple, GithubLogo, LinkedinLogo, MapPin } from "@phosphor-icons/react/ssr";
import { site } from "@/lib/content";

// Words from the hero lead, typed and erased in turn by CSS (.tw-word). No JS.
const words = ["RAG grounded in real sources", "voice AI with cloned voices", "Stripe payments and refunds", "CRM and booking integrations"];
const rows = [
  { k: "email", Icon: EnvelopeSimple, v: site.email, href: `mailto:${site.email}` },
  { k: "github", Icon: GithubLogo, v: site.links.github.replace("https://", ""), href: site.links.github },
  { k: "linkedin", Icon: LinkedinLogo, v: "in/hassanshahzad-x", href: site.links.linkedin },
  { k: "base", Icon: MapPin, v: site.location },
];

export function ResumeCard() {
  return (
    <div className="group relative mx-auto w-full max-w-[34rem] lg:mr-0">
      <article
        aria-label="Résumé card"
        className="plate @container relative -rotate-2 p-7 transition-transform duration-(--dur-slow) ease-(--ease-out) group-focus-within:rotate-0 group-hover:rotate-0 sm:p-10"
      >
        {/* Paperclip */}
        <svg
          aria-hidden
          viewBox="0 0 24 64"
          className="absolute -top-6 right-10 h-16 w-6 rotate-6 text-fg-3"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        >
          <path d="M8 22V10a4 4 0 0 1 8 0v36a7 7 0 0 1-14 0V16" />
        </svg>

        {/* Sized to the card so the title stays on one line. */}
        <p className="font-display text-[min(2.25rem,7.6cqi)] leading-[1.1] whitespace-nowrap font-medium tracking-[-0.015em]">
          AI full-stack <em>engineer.</em>
        </p>

        <p className="mt-5 font-mono text-[0.875rem] text-fg-2" aria-label={`I build ${words.join(", ")}`}>
          <span aria-hidden>
            <span className="text-accent-ink">&gt;</span> I build{" "}
            {words.map((w, k) => (
              <span key={w}>
                <span className="tw-word text-fg" style={{ "--n": w.length, "--k": k } as React.CSSProperties}>
                  {w}
                </span>
                {k < words.length - 1 && <span className="tw-sep"> · </span>}
              </span>
            ))}
            <span className="caret ml-0.5 text-accent" />
          </span>
        </p>

        <dl className="mt-7 grid grid-cols-[1.75rem_1fr] items-center gap-y-3 border-t border-line pt-6 font-mono text-[0.8125rem]">
          {rows.map((r) => (
            <div key={r.k} className="contents">
              <dt className="text-fg-3">
                <r.Icon size={18} aria-hidden />
                <span className="sr-only">{r.k}</span>
              </dt>
              <dd className="truncate">
                {r.href ? (
                  <a href={r.href} className="link-draw" {...(r.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>
                    {r.v}
                  </a>
                ) : (
                  r.v
                )}
              </dd>
            </div>
          ))}
        </dl>
      </article>
    </div>
  );
}
