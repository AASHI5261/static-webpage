import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aashi — Software Engineer & Full-Stack Developer",
  description:
    "Static personal portfolio for Aashi showcasing full-stack web applications, systems tooling, and frontend architecture.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body className="min-h-full flex flex-col overflow-x-hidden bg-background text-foreground selection:bg-accent-soft selection:text-accent">
        {children}
      </body>
    </html>
  );
}
