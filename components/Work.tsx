import { PROJECTS } from "@/data/content";
import { ProjectsEditor } from "@/components/ProjectsEditor";
import { Reveal, SectionHead } from "@/components/ui/Reveal";

export function Work() {
  return (
    <section id="work" className="relative mx-auto max-w-[1400px] px-6 py-28 md:px-12 md:py-32">
      <SectionHead index="02" title="Work" kicker="Projects across every lane" />
      <Reveal>
        <ProjectsEditor projects={PROJECTS} />
      </Reveal>
    </section>
  );
}
