// src/components/Navbar.tsx
import { useEffect, useState } from "react";
import { Github, Linkedin, Menu, X } from "lucide-react";
import { navLinks, site } from "../data/site";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the link for the section currently on screen
  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector(link.href))
      .filter(Boolean) as Element[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const linkClass = (href: string) =>
    `group relative py-1 text-sm transition-colors duration-200 ${
      active === href ? "text-emerald-300" : "text-zinc-300 hover:text-white"
    }`;

  const underlineClass = (href: string) =>
    `absolute -bottom-0.5 left-0 h-0.5 rounded-full bg-gradient-to-r from-emerald-400 to-teal-500 transition-all duration-300 ${
      active === href ? "w-full" : "w-0 group-hover:w-full"
    }`;

  return (
    <header
      className={`sticky top-0 z-50 transition-colors ${
        scrolled
          ? "border-b border-white/10 bg-zinc-950/80 backdrop-blur"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a
          href="#top"
          onClick={() => setActive("")}
          className="text-lg font-bold tracking-tight text-white transition hover:text-emerald-300 active:scale-95"
        >
          {site.name}
          <span className="text-emerald-400">.</span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setActive(link.href)}
                className={linkClass(link.href)}
              >
                {link.label}
                <span className={underlineClass(link.href)} />
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 md:flex">
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="rounded-lg p-2 text-zinc-300 transition hover:-tranzinc-y-0.5 hover:bg-white/10 hover:text-emerald-300 active:scale-90"
          >
            <Github className="h-5 w-5" />
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="rounded-lg p-2 text-zinc-300 transition hover:-tranzinc-y-0.5 hover:bg-white/10 hover:text-emerald-300 active:scale-90"
          >
            <Linkedin className="h-5 w-5" />
          </a>
          <a
            href="#contact"
            onClick={() => setActive("#contact")}
            className="ml-2 rounded-lg bg-gradient-to-r from-emerald-400 to-teal-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition hover:-tranzinc-y-0.5 hover:shadow-emerald-500/40 hover:brightness-110 active:tranzinc-y-0 active:scale-95"
          >
            Let's Talk
          </a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          className="rounded-lg p-2 text-white transition hover:bg-white/10 hover:text-emerald-300 active:scale-90 md:hidden"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-zinc-950/95 px-4 py-4 backdrop-blur md:hidden">
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => {
                    setActive(link.href);
                    setOpen(false);
                  }}
                  className={`block rounded-lg px-3 py-2 transition active:scale-[0.98] ${
                    active === link.href
                      ? "bg-emerald-400/10 text-emerald-300"
                      : "text-zinc-200 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-center gap-2 px-3">
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="rounded-lg p-2 text-zinc-300 transition hover:bg-white/10 hover:text-emerald-300 active:scale-90"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="rounded-lg p-2 text-zinc-300 transition hover:bg-white/10 hover:text-emerald-300 active:scale-90"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href="#contact"
              onClick={() => {
                setActive("#contact");
                setOpen(false);
              }}
              className="ml-auto rounded-lg bg-gradient-to-r from-emerald-400 to-teal-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition hover:brightness-110 active:scale-95"
            >
              Let's Talk
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
