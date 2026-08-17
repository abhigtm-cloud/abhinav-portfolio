import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { profile } from "@/lib/data";

const stages = [
  { label: "Full-Stack Development", detail: "React, Next.js, Flutter, REST APIs" },
  { label: "Backend & Distributed Systems", detail: "Node.js, PostgreSQL, Redis, MQTT, RabbitMQ" },
  { label: "AI Engineering", detail: "LangChain, MCP, Oracle MCP Server, AI APIs" },
];

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-5xl px-6 py-24 scroll-mt-16">
      <Reveal>
        <SectionHeading index="01" title="About" />
      </Reveal>

      <div className="grid md:grid-cols-5 gap-12">
        <Reveal className="md:col-span-3" delay={0.05}>
          <p className="text-foreground/85 leading-relaxed text-[15px]">{profile.summary}</p>
        </Reveal>

        <Reveal className="md:col-span-2" delay={0.1}>
          <div className="card rounded-lg p-5">
            <p className="kicker text-muted mb-4">Career progression</p>
            <ol className="space-y-4">
              {stages.map((s, i) => (
                <li key={s.label} className="flex gap-3">
                  <span className="font-serif italic text-accent mt-0.5">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="text-sm text-foreground font-medium">{s.label}</p>
                    <p className="text-xs text-muted mt-0.5">{s.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
