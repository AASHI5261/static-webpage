import { ContactCard } from "@/components/ContactCard";
import { Navbar } from "@/components/Navbar";
import { ProjectShowcase } from "@/components/ProjectShowcase";
import {
  ABOUT_HIGHLIGHTS,
  EXPERIENCE,
  PROFILE,
  SKILL_GROUPS,
} from "@/data/portfolio";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-border">
          <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-35" />
          <div className="relative mx-auto grid max-w-5xl grid-cols-1 gap-8 px-4 py-12 sm:gap-10 sm:px-6 sm:py-20 md:grid-cols-12 md:items-center lg:py-28">
            <div className="min-w-0 md:col-span-7">
              <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-mono text-muted">
                <span className="inline-block h-2 w-2 shrink-0 rounded-full bg-emerald" />
                <span className="leading-snug">{PROFILE.availability}</span>
              </div>

              <h1 className="mt-5 text-3xl font-semibold leading-[1.18] tracking-tight text-foreground sm:mt-6 sm:text-5xl sm:leading-[1.12]">
                Hi, I&apos;m {PROFILE.name}.{" "}
                <span className="text-accent">{PROFILE.headline}</span>
              </h1>

              <p className="mt-4 max-w-xl text-base leading-7 text-muted sm:mt-5 sm:text-lg">
                {PROFILE.intro}
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
                <a
                  href="#projects"
                  className="inline-flex h-11 w-full items-center justify-center rounded-lg bg-accent px-5 text-sm font-medium text-slate-950 transition-opacity hover:opacity-90 sm:w-auto"
                >
                  View Projects
                </a>
                <a
                  href="#contact"
                  className="inline-flex h-11 w-full items-center justify-center rounded-lg border border-border bg-surface px-5 text-sm font-medium text-foreground transition-colors hover:border-accent/50 sm:w-auto"
                >
                  Get in Touch
                </a>
              </div>
            </div>

            <div className="min-w-0 md:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-border bg-surface p-4 shadow-lg shadow-black/20 sm:p-5">
                <div className="flex items-center justify-between border-b border-border pb-3">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald/80" />
                  </div>
                  <span className="font-mono text-[11px] text-muted">
                    profile.ts
                  </span>
                </div>
                <pre className="mt-4 max-w-full overflow-x-auto font-mono text-[11px] leading-6 text-muted sm:text-xs">
                  <code>
                    <span className="text-accent">const</span>{" "}
                    <span className="text-foreground">engineer</span> = {"{\n"}
                    {"  "}name:{" "}
                    <span className="text-emerald">&quot;{PROFILE.name}&quot;</span>,
                    {"\n"}
                    {"  "}role:{" "}
                    <span className="text-emerald">&quot;Full-Stack&quot;</span>,
                    {"\n"}
                    {"  "}location:{" "}
                    <span className="text-emerald">
                      &quot;{PROFILE.location}&quot;
                    </span>
                    ,{"\n"}
                    {"  "}stack: [
                    <span className="text-emerald">&quot;TypeScript&quot;</span>,{" "}
                    <span className="text-emerald">&quot;Next.js&quot;</span>,{" "}
                    <span className="text-emerald">&quot;PostgreSQL&quot;</span>
                    ],{"\n"}
                    {"  "}shipping: <span className="text-accent">true</span>,
                    {"\n"}
                    {"}"};
                  </code>
                </pre>
              </div>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-wider text-accent">
              01 / About
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Engineering with clarity and speed
            </h2>
            <p className="mt-3 text-base leading-7 text-muted">
              I enjoy working across the stack—designing crisp user interfaces,
              structuring predictable APIs, and automating away friction in the
              developer workflow.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {ABOUT_HIGHLIGHTS.map((item) => (
              <div
                key={item.label}
                className="min-w-0 rounded-2xl border border-border bg-surface p-5 sm:p-6 last:sm:col-span-2 last:lg:col-span-1"
              >
                <p className="font-mono text-xs text-accent">{item.label}</p>
                <h3 className="mt-2 text-lg font-semibold text-foreground">
                  {item.value}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section
          id="projects"
          className="border-t border-border bg-surface-elevated/30"
        >
          <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20">
            <div className="mb-8 max-w-2xl sm:mb-10">
              <p className="font-mono text-xs uppercase tracking-wider text-accent">
                02 / Selected Work
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Projects
              </h2>
              <p className="mt-3 text-base leading-7 text-muted">
                A sample of full-stack applications, UI kits, and developer
                utilities. Filter by category or expand architecture notes.
              </p>
            </div>

            <ProjectShowcase />
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="border-t border-border">
          <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20">
            <div className="mb-8 max-w-2xl sm:mb-10">
              <p className="font-mono text-xs uppercase tracking-wider text-accent">
                03 / Experience
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Where I&apos;ve built
              </h2>
            </div>

            <div className="space-y-5 sm:space-y-6">
              {EXPERIENCE.map((item) => (
                <article
                  key={`${item.role}-${item.period}`}
                  className="min-w-0 rounded-2xl border border-border bg-surface p-5 sm:p-6 md:p-7"
                >
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                    <div className="min-w-0">
                      <h3 className="text-base font-semibold text-foreground sm:text-lg">
                        {item.role}{" "}
                        <span className="font-normal text-muted">
                          · {item.company}
                        </span>
                      </h3>
                    </div>
                    <div className="shrink-0 font-mono text-xs text-muted">
                      {item.period} · {item.location}
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-6 text-muted">
                    {item.summary}
                  </p>

                  <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-foreground/90">
                    {item.achievements.map((achievement) => (
                      <li key={achievement}>{achievement}</li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-1.5 sm:gap-2">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-border bg-surface-elevated px-2.5 py-1 font-mono text-[11px] text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Skills */}
        <section
          id="skills"
          className="border-t border-border bg-surface-elevated/30"
        >
          <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20">
            <div className="mb-8 max-w-2xl sm:mb-10">
              <p className="font-mono text-xs uppercase tracking-wider text-accent">
                04 / Toolkit
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Technologies &amp; Stack
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
              {SKILL_GROUPS.map((group) => (
                <div
                  key={group.label}
                  className="min-w-0 rounded-2xl border border-border bg-surface p-5 sm:p-6"
                >
                  <h3 className="font-mono text-xs uppercase tracking-wider text-accent">
                    {group.label}
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-border bg-background/70 px-3 py-1.5 text-xs font-medium text-foreground"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="border-t border-border">
          <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20">
            <div className="mb-8 max-w-2xl sm:mb-10">
              <p className="font-mono text-xs uppercase tracking-wider text-accent">
                05 / Contact
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Get in touch
              </h2>
            </div>

            <ContactCard />
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-surface/60">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-4 py-8 text-center text-xs text-muted sm:flex-row sm:px-6 sm:text-left">
          <p className="font-mono">
            © 2026 {PROFILE.name}. Static Next.js portfolio.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-5 font-mono">
            <a href="#about" className="py-1 hover:text-foreground">
              About
            </a>
            <a href="#projects" className="py-1 hover:text-foreground">
              Projects
            </a>
            <a href="#contact" className="py-1 hover:text-foreground">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
