// src/components/Footer.tsx
import { ArrowUp, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { navLinks, site } from "../data/site";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-zinc-950">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#top" className="text-lg font-bold tracking-tight text-white">
              {site.name}
              <span className="text-emerald-400">.</span>
            </a>
            <p className="mt-3 max-w-sm text-sm leading-snug text-zinc-400">
              {site.role} building fast, practical web apps with React,
              TypeScript and Python.
            </p>
            <div className="mt-5 flex gap-2">
              {[
                { href: site.github, label: "GitHub", Icon: Github },
                { href: site.linkedin, label: "LinkedIn", Icon: Linkedin },
                { href: `mailto:${site.email}`, label: "Email", Icon: Mail },
              ].map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  aria-label={label}
                  className="rounded-xl border border-white/10 bg-white/5 p-2.5 text-zinc-300 transition hover:border-emerald-400/40 hover:text-emerald-300"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-zinc-400 transition hover:text-emerald-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-white">
              Get in Touch
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-zinc-400">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-start gap-2 break-all transition hover:text-emerald-300"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  {site.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                {site.location}
              </li>
            </ul>
            <a
              href="#contact"
              className="mt-5 inline-block rounded-lg bg-gradient-to-r from-emerald-400 to-teal-500 px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90"
            >
              Let's Talk
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-sm text-zinc-500">
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p className="text-sm text-zinc-500">
            Built with React, TypeScript and Tailwind CSS.
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 text-sm text-zinc-400 transition hover:text-emerald-300"
          >
            Back to top
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
