"use client";

import { useState, type FormEvent } from "react";
import { PROFILE } from "@/data/portfolio";

export function ContactCard() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const emailSubject = subject.trim() || `Hello from ${name.trim() || "your portfolio"}`;
    const bodyLines = [
      name.trim() ? `From: ${name.trim()}` : "",
      "",
      message.trim(),
    ]
      .filter(Boolean)
      .join("\n");

    const mailto = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      emailSubject
    )}&body=${encodeURIComponent(bodyLines)}`;
    window.location.href = mailto;
  }

  return (
    <div className="grid grid-cols-1 gap-7 rounded-2xl border border-border bg-surface p-5 sm:gap-8 sm:p-6 md:grid-cols-5 md:p-8">
      <div className="flex min-w-0 flex-col justify-between md:col-span-2">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-accent">
            Direct Contact
          </p>
          <h3 className="mt-2 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            Let&apos;s build something solid.
          </h3>
          <p className="mt-3 text-sm leading-6 text-muted">
            Whether you&apos;re hiring for a software engineering role or want to
            collaborate on a web project, feel free to reach out directly.
          </p>
        </div>

        <div className="mt-6 space-y-3">
          <div className="flex min-w-0 items-center justify-between gap-2 rounded-xl border border-border bg-background/70 px-3.5 py-2.5">
            <a
              href={`mailto:${PROFILE.email}`}
              className="min-w-0 truncate font-mono text-xs text-foreground hover:text-accent"
            >
              {PROFILE.email}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="shrink-0 rounded-md border border-border bg-surface-elevated px-2.5 py-1.5 font-mono text-[11px] text-muted transition-colors hover:border-accent/50 hover:text-foreground cursor-pointer"
            >
              {copied ? "Copied" : "Copy"}
            </button>
          </div>

          <div className="flex flex-wrap gap-x-4 gap-y-2 pt-1">
            {PROFILE.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="py-1 font-mono text-xs text-muted transition-colors hover:text-accent"
              >
                {social.label} ↗
              </a>
            ))}
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="min-w-0 space-y-4 md:col-span-3">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="block min-w-0 text-xs font-mono text-muted">
            Your Name
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Alex Rivera"
              className="mt-1.5 w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-base text-foreground placeholder:text-muted/60 focus:border-accent focus:outline-none sm:text-sm"
            />
          </label>
          <label className="block min-w-0 text-xs font-mono text-muted">
            Subject
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Role / Project inquiry"
              className="mt-1.5 w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-base text-foreground placeholder:text-muted/60 focus:border-accent focus:outline-none sm:text-sm"
            />
          </label>
        </div>

        <label className="block min-w-0 text-xs font-mono text-muted">
          Message
          <textarea
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell me about your team, timeline, or what you're building..."
            className="mt-1.5 w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-base text-foreground placeholder:text-muted/60 focus:border-accent focus:outline-none sm:text-sm"
          />
        </label>

        <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted">
            Opens your email client with the message pre-filled.
          </p>
          <button
            type="submit"
            className="inline-flex h-11 w-full shrink-0 items-center justify-center rounded-lg bg-accent px-5 text-sm font-medium text-slate-950 transition-opacity hover:opacity-90 sm:h-10 sm:w-auto cursor-pointer"
          >
            Compose Email
          </button>
        </div>
      </form>
    </div>
  );
}
