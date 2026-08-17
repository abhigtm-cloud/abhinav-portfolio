import { Lock } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { projects } from "@/lib/data";

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-5xl px-6 py-24 scroll-mt-16">
      <Reveal>
        <SectionHeading index="03" title="Projects" />
      </Reveal>

      <div className="grid md:grid-cols-2 gap-5">
        {projects.map((project, i) => (
          <Reveal key={project.name} delay={(i % 2) * 0.06}>
            <div className="card h-full flex flex-col rounded-lg p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="kicker text-accent mb-2">{project.subtitle}</p>
                  <h3 className="font-serif text-xl text-foreground leading-tight">
                    {project.name}
                  </h3>
                </div>
                {project.confidential && (
                  <span title="Details confidential" className="shrink-0 text-muted mt-1">
                    <Lock size={15} />
                  </span>
                )}
              </div>

              <p className="mt-4 text-sm text-foreground/80 leading-relaxed">
                {project.description}
              </p>

              <p className="mt-4 text-sm text-muted leading-relaxed italic">{project.role}</p>

              <p className="mt-5 pt-4 border-t border-border text-xs text-muted font-mono">
                {project.stack.join(" / ")}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
