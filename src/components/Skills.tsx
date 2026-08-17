import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { skillGroups } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-5xl px-6 py-24 scroll-mt-16">
      <Reveal>
        <SectionHeading index="02" title="Skills" />
      </Reveal>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border border border-border rounded-lg overflow-hidden">
        {skillGroups.map((group, i) => (
          <Reveal key={group.title} delay={(i % 3) * 0.05}>
            <div className="bg-surface h-full p-5">
              <p className="kicker text-accent mb-3">{group.title}</p>
              <p className="text-sm text-foreground/80 leading-relaxed">
                {group.skills.join(" · ")}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
