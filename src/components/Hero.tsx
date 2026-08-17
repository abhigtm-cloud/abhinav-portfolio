"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { profile, projects, skillGroups, certifications, experience } from "@/lib/data";

const stats = [
  { value: `${experience.length}`, label: "Internships" },
  { value: `${projects.length}`, label: "Projects shipped" },
  { value: `${skillGroups.length}`, label: "Skill domains" },
  { value: `${certifications.length}`, label: "Certifications" },
];

const focus = [
  "Backend systems & distributed architecture",
  "AI tooling — LangChain, MCP integrations",
  "Full-stack products, end to end",
];

function useLocalClock() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "Asia/Kolkata",
      }).format(new Date());
    setTime(format());
    const id = setInterval(() => setTime(format()), 30000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export default function Hero() {
  const time = useLocalClock();

  return (
    <section id="top" className="relative">
      <div className="mx-auto max-w-5xl px-6 pt-14 pb-24 sm:pt-20 sm:pb-28">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2 text-xs text-muted mb-14"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          <span className="kicker">Currently at JVTECH · open to opportunities</span>
          <span className="hidden sm:inline text-border">/</span>
          <span className="kicker hidden sm:inline">
            {profile.location.split(",")[0]} · {time ?? "--:--"} IST
          </span>
        </motion.div>

        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-16 items-start">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="font-mono text-sm text-accent"
            >
              Hi, I&apos;m {profile.name}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-serif mt-3 text-[2.6rem] sm:text-6xl leading-[1.05] tracking-tight text-foreground"
            >
              Full-Stack Dev.
              <br />
              Backend Engineer.
              <br />
              <span className="italic text-accent">AI Builder.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22 }}
              className="mt-7 max-w-lg text-[15px] text-muted leading-relaxed"
            >
              {profile.tagline} Full-stack development, backend engineering, distributed
              systems, and AI-powered applications — based in {profile.location}.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <a
                href="#projects"
                className="btn-ink inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-medium"
              >
                View projects
                <ArrowUpRight size={15} />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium text-foreground hover:border-accent hover:text-accent transition-colors"
              >
                Get in touch
              </a>

              <div className="flex items-center gap-4 ml-1">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="text-muted hover:text-accent transition-colors"
                >
                  <GithubIcon size={19} />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="text-muted hover:text-accent transition-colors"
                >
                  <LinkedinIcon size={19} />
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  aria-label="Email"
                  className="text-muted hover:text-accent transition-colors"
                >
                  <Mail size={19} />
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-14 grid grid-cols-4 gap-4 max-w-md border-t border-border pt-6"
            >
              {stats.map((s) => (
                <div key={s.label}>
                  <p className="font-serif text-2xl text-foreground">{s.value}</p>
                  <p className="kicker text-muted mt-1 leading-tight">{s.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="hidden lg:block"
          >
            <div className="card rounded-2xl p-7">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-border">
                <span className="font-serif italic text-2xl text-foreground">AG</span>
              </div>
              <p className="kicker text-muted mt-6 mb-3">Currently focused on</p>
              <ul className="space-y-3">
                {focus.map((item, i) => (
                  <li key={item} className="flex gap-3 text-sm text-foreground/85 leading-snug">
                    <span className="font-serif italic text-accent shrink-0">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-6 pt-5 border-t border-border flex items-center justify-between">
                <span className="kicker text-muted">{profile.location}</span>
                <span className="kicker text-foreground">{time ?? "--:--"} IST</span>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 hidden sm:inline-flex items-center gap-2 text-xs text-muted hover:text-accent transition-colors"
        >
          <ArrowDown size={14} />
          scroll to explore
        </motion.a>
      </div>
    </section>
  );
}
