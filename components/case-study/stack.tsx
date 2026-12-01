import * as icons from "simple-icons";
import type { SimpleIcon } from "simple-icons";
import type { CaseStudy } from "@/lib/content";

// Server-only: the icon set never reaches the browser, only the few paths rendered here.
// Near-black and near-white brand marks (Next.js, ElevenLabs, TanStack...) take the text colour so they stay visible in both themes.
// `icon` is a simple-icons export name, or a logo file in public/stack/ for brands simple-icons lacks.
// A "*.mono.svg" file is single-colour, so it is drawn as a mask in the text colour, like the dark marks above.
function Mark({ name }: { name?: string }) {
  if (name?.startsWith("/")) {
    if (name.includes(".mono.")) {
      const mask = `url(${name}) center / contain no-repeat`;
      return <span aria-hidden className="size-4 shrink-0 bg-current" style={{ mask, WebkitMask: mask }} />;
    }
    // eslint-disable-next-line @next/next/no-img-element -- static export, tiny fixed-size logo
    return <img src={name} alt="" aria-hidden className="h-4 w-auto min-w-4 max-w-12 shrink-0 object-contain" />;
  }
  const icon = name ? (icons as unknown as Record<string, SimpleIcon>)[name] : undefined;
  if (!icon) return <span aria-hidden className="size-4 rounded-sm border border-line-strong" />;
  const n = parseInt(icon.hex, 16);
  const lum = ((n >> 16) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000;
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="size-4 shrink-0" fill={lum < 60 || lum > 210 ? "currentColor" : `#${icon.hex}`}>
      <path d={icon.path} />
    </svg>
  );
}

export function Stack({ groups }: { groups: CaseStudy["stack"] }) {
  return (
    <dl className="grid gap-x-10 border-t border-line sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(13rem,1fr))]">
      {groups.map((g) => (
        <div key={g.group} className="border-b border-line py-5">
          <dt className="meta">{g.group}</dt>
          <dd className="mt-3">
            <ul className="grid gap-2.5">
              {g.items.map((t) => (
                <li key={t.name} className="flex items-center gap-2.5 text-[0.9375rem]">
                  <Mark name={t.icon} />
                  <span className="font-medium">{t.name}</span>
                </li>
              ))}
            </ul>
          </dd>
        </div>
      ))}
    </dl>
  );
}
