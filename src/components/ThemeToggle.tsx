"use client";

import { useEffect, useState } from "react";

type Theme = "dark" | "light";

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  if (theme === "light") {
    root.classList.add("light");
  } else {
    root.classList.remove("light");
  }
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === "undefined") return "dark";
    const stored = window.localStorage.getItem("theme");
    return stored === "light" ? "light" : "dark";
  });

  useEffect(() => {
    applyTheme(theme);
    window.localStorage.setItem("theme", theme);
  }, [theme]);

  const nextTheme: Theme = theme === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(nextTheme)}
      aria-label={`Switch to ${nextTheme} mode`}
      className="inline-flex h-10 sm:h-9 items-center gap-2 rounded-lg border border-border bg-surface px-3 text-xs font-mono text-muted transition-colors hover:border-accent/50 hover:text-foreground cursor-pointer"
    >
      <span
        aria-hidden="true"
        className="inline-block h-2 w-2 rounded-full bg-accent"
      />
      <span>{theme === "dark" ? "Dark" : "Light"}</span>
    </button>
  );
}
