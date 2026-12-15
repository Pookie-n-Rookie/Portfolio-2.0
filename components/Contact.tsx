import Image from "next/image";
import { MailButton } from "@/components/MailButton";
import { GitHubIcon, InstagramIcon, LeetCodeIcon, LinkedInIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { SOCIAL_LINKS, isLive } from "@/lib/config";

const SOCIALS = [
  { label: "GitHub", href: SOCIAL_LINKS.github, Icon: GitHubIcon },
  { label: "LinkedIn", href: SOCIAL_LINKS.linkedin, Icon: LinkedInIcon },
  { label: "LeetCode", href: SOCIAL_LINKS.leetcode, Icon: LeetCodeIcon },
  { label: "Instagram", href: SOCIAL_LINKS.instagram, Icon: InstagramIcon },
].filter((s) => isLive(s.href));

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden border-t border-line px-6 pb-10 pt-28 md:px-12 md:pt-40">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-60" aria-hidden />
      <div className="relative mx-auto max-w-[1400px]">
        <Reveal delay={0.15} className="absolute right-0 top-0 hidden w-[clamp(200px,20vw,300px)] lg:block">
          <div className="relative aspect-[3/4] overflow-hidden rounded-3xl border border-line">
            <Image src="/intro2.jpg" alt="Swarnendu in front of a green wall" fill sizes="300px" className="object-cover object-[50%_25%]" />
          </div>
        </Reveal>
        <Reveal>
          <p className="mb-6 font-mono text-xs uppercase tracking-[0.25em] text-accent">05 — Contact</p>
          <h2 className="font-display text-[clamp(3.5rem,13vw,12rem)] uppercase leading-[0.9]">
            Let&apos;s build
            <br />
            <span className="text-accent">something.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="mt-14 max-w-2xl">
          <p className="mb-5 text-muted">
            Hiring, collaborating, or just curious? One click opens your mail app, addressed to me. I reply
            personally.
          </p>
          <MailButton />
          {isLive(SOCIAL_LINKS.resume) && (
            <a
              href={SOCIAL_LINKS.resume}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-block rounded-full border border-line px-7 py-4 font-semibold transition-colors hover:border-accent hover:text-accent"
            >
              Download resume
            </a>
          )}
        </Reveal>

        <footer className="mt-28 flex flex-col gap-6 border-t border-line pt-8 md:flex-row md:items-center md:justify-between">
          <div className="flex gap-3">
            {SOCIALS.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="grid size-11 place-items-center rounded-full border border-line text-muted transition-colors hover:border-accent hover:text-accent"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
          <p className="font-mono text-xs text-muted">© 2026 Swarnendu Banerjee · Built with Next.js, GSAP & Framer Motion</p>
        </footer>
      </div>
    </section>
  );
}
