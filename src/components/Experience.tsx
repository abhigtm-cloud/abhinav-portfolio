import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { experience, education, certifications } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-5xl px-6 py-24 scroll-mt-16">
      <Reveal>
        <SectionHeading index="04" title="Experience" />
      </Reveal>

      <div className="relative pl-6 border-l border-border space-y-10">
        {experience.map((job, i) => (
          <Reveal key={job.company} delay={i * 0.08}>
            <div className="relative">
              <span
                className={`absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full ${
                  job.current ? "bg-accent" : "bg-border"
                }`}
              />
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="font-serif text-lg text-foreground">
                  {job.role} <span className="text-muted font-sans text-base">· {job.company}</span>
                </h3>
                <span className="kicker text-muted">{job.period}</span>
              </div>
              {job.current && (
                <span className="inline-block mt-1 kicker text-accent">currently working</span>
              )}
              <p className="mt-3 text-sm text-foreground/75 leading-relaxed max-w-2xl">
                {job.description}
              </p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.15}>
        <div className="mt-16 grid sm:grid-cols-2 gap-5">
          <div className="card rounded-lg p-6">
            <p className="kicker text-accent mb-3">Education</p>
            <p className="text-sm text-foreground font-medium">{education.degree}</p>
            <p className="text-sm text-muted mt-1">{education.school}</p>
            <div className="flex justify-between mt-3 kicker text-muted">
              <span>{education.period}</span>
              <span>{education.detail}</span>
            </div>
          </div>

          <div className="card rounded-lg p-6">
            <p className="kicker text-accent mb-3">Certifications</p>
            <ul className="space-y-2">
              {certifications.map((cert) => (
                <li key={cert.name} className="flex justify-between text-sm gap-3">
                  <span className="text-foreground/85">{cert.name}</span>
                  <span className="text-muted text-xs shrink-0 mt-0.5">{cert.issuer}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
