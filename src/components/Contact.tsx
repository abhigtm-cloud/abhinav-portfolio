import { Mail, MapPin, Phone } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { profile } from "@/lib/data";

const items = [
  { icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
  { icon: Phone, label: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
  { icon: MapPin, label: profile.location, href: undefined },
  { icon: GithubIcon, label: "GitHub", href: profile.github },
  { icon: LinkedinIcon, label: "LinkedIn", href: profile.linkedin },
];

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-5xl px-6 py-24 scroll-mt-16">
      <Reveal>
        <SectionHeading index="05" title="Contact" />
      </Reveal>

      <Reveal delay={0.05}>
        <div className="card rounded-xl p-8 sm:p-12 text-center">
          <h3 className="font-serif text-3xl sm:text-4xl text-foreground">
            Let&apos;s build something.
          </h3>
          <p className="mt-3 text-muted max-w-md mx-auto">
            Open to software developer roles and collaboration. Reach out — I usually
            reply within a day.
          </p>

          <a
            href={`mailto:${profile.email}`}
            className="btn-ink inline-flex mt-7 items-center gap-2 rounded-full px-6 py-3 text-sm font-medium"
          >
            <Mail size={16} />
            Say hello
          </a>

          <div className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-3">
            {items.map(({ icon: Icon, label, href }) =>
              href ? (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noreferrer" : undefined}
                  className="inline-flex items-center gap-2 text-sm text-muted hover:text-accent transition-colors"
                >
                  <Icon size={15} />
                  {label}
                </a>
              ) : (
                <span key={label} className="inline-flex items-center gap-2 text-sm text-muted">
                  <Icon size={15} />
                  {label}
                </span>
              )
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
