import Image from "next/image";
import { ABOUT } from "@/data/content";
import { Reveal, SectionHead } from "@/components/ui/Reveal";

export function About() {
  return (
    <section id="about" className="relative mx-auto max-w-[1400px] px-6 py-28 md:px-12 md:py-32">
      <SectionHead index="01" title="About" />
      <div className="grid gap-16 lg:grid-cols-[1.2fr_1fr] lg:gap-24">
        <div>
          <Reveal>
            <p className="text-2xl font-medium leading-snug md:text-4xl md:leading-tight">{ABOUT.lead}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted">{ABOUT.body}</p>
          </Reveal>
          <Reveal delay={0.15}>
            <dl className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
              {ABOUT.facts.map(([k, v]) => (
                <div key={k} className="bg-surface p-5">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">{k}</dt>
                  <dd className="mt-2 font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mx-auto w-full max-w-md">
          <div className="relative aspect-[3/4] overflow-hidden rounded-3xl border border-line">
            <Image src="/intro3.jpg" alt="Swarnendu by a lake" fill sizes="(min-width:1024px) 28rem, 90vw" className="object-cover" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
