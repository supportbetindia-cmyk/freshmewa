import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

export type PolicySection = { title: string; intro?: string; items: ReactNode[] };

/** Shared layout for the legal pages (privacy policy, terms). */
export default function PolicyPage({ title, accent, intro, sections }: { title: string; accent: string; intro: ReactNode; sections: PolicySection[] }) {
  return (
    <main>
      <section className="grain relative overflow-hidden bg-cream-deep pb-10 pt-28 sm:pb-14 lg:pt-32">
        <div className="relative mx-auto max-w-4xl px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-sm text-ink-muted">
            <Link href="/" className="hover:text-forest">Home</Link>
            <ChevronRight aria-hidden="true" className="size-3.5" />
            <span aria-current="page">{title} {accent}</span>
          </nav>
          <Reveal>
            <h1 className="font-poster text-[clamp(3.5rem,8vw,7rem)] uppercase leading-[0.88] text-forest">
              {title} <span className="text-gold">{accent}</span>
            </h1>
            <p className="mt-5 max-w-2xl leading-relaxed text-ink-muted">{intro}</p>
          </Reveal>
        </div>
      </section>

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-4xl space-y-4 px-5 sm:px-8">
          {sections.map((s, i) => (
            <Reveal key={s.title} className="rounded-[1.5rem] border border-forest/10 bg-white/60 p-6 sm:p-8">
              <h2 className="font-poster text-2xl uppercase text-forest sm:text-3xl">
                <span className="text-gold">{i + 1}.</span> {s.title}
              </h2>
              {s.intro && <p className="mt-3 text-sm leading-relaxed text-ink-muted">{s.intro}</p>}
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink-muted marker:text-gold">
                {s.items.map((it, j) => (
                  <li key={j}>{it}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}
