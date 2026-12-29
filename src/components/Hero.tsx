// src/components/Hero.tsx
import { ArrowRight, Download, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { site } from "../data/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden py-12 sm:py-16">
      {/* Background glow */}
      <div className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-emerald-500/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-teal-600/20 blur-3xl" />

      <div className="relative grid items-center gap-12 lg:grid-cols-2">
        {/* Left: text */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            Available for opportunities
          </span>

          <h1 className="mt-4 text-4xl font-bold leading-[1.05] tracking-tight text-red sm:text-5xl lg:text-6xl">
            Hi, I'm {site.name}
            <span className="block bg-gradient-to-r from-emerald-400 to-teal-500 bg-clip-text text-transparent">
              {site.role}
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            I build fast, practical web apps with Javascript, TypeScript and Python,
            including real systems used by real people every day.
          </p>

          <p className="mt-4 flex items-center gap-2 text-sm text-zinc-500">
            <MapPin className="h-4 w-4 text-emerald-400" />
            {site.location}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={site.cv}
              download
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-500/25 transition hover:opacity-90"
            >
              <Download className="h-4 w-4" />
              Download CV
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              View Projects
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-8 flex gap-2">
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

        {/* Right: code card */}
        <div className="relative">
          <div className="rounded-2xl border border-white/10 bg-zinc-900/80 shadow-2xl shadow-black/40 backdrop-blur">
            <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-red-400" />
              <span className="h-3 w-3 rounded-full bg-yellow-400" />
              <span className="h-3 w-3 rounded-full bg-green-400" />
              <span className="ml-2 text-xs text-zinc-500">developer.ts</span>
            </div>
            <pre className="overflow-x-auto p-5 text-sm leading-relaxed">
              <code>
                <span className="text-blue-400">const</span>{" "}
                <span className="text-emerald-300">developer</span>{" "}
                <span className="text-zinc-400">= {"{"}</span>
                {"\n  "}
                <span className="text-zinc-300">role:</span>{" "}
                <span className="text-emerald-300">"{site.role}"</span>
                <span className="text-zinc-400">,</span>
                {"\n  "}
                <span className="text-zinc-300">stack:</span>{" "}
                <span className="text-zinc-400">[</span>
                <span className="text-emerald-300">"React"</span>
                <span className="text-zinc-400">,</span>{" "}
                <span className="text-emerald-300">"TypeScript"</span>
                <span className="text-zinc-400">,</span>{" "}
                <span className="text-emerald-300">"Python"</span>
                <span className="text-zinc-400">],</span>
                {"\n  "}
                <span className="text-zinc-300">tools:</span>{" "}
                <span className="text-zinc-400">[</span>
                <span className="text-emerald-300">"Docker"</span>
                <span className="text-zinc-400">,</span>{" "}
                <span className="text-emerald-300">"Supabase"</span>
                <span className="text-zinc-400">,</span>{" "}
                <span className="text-emerald-300">"Git"</span>
                <span className="text-zinc-400">],</span>
                {"\n  "}
                <span className="text-zinc-300">openToWork:</span>{" "}
                <span className="text-orange-300">true</span>
                <span className="text-zinc-400">,</span>
                {"\n"}
                <span className="text-zinc-400">{"}"};</span>
              </code>
            </pre>
          </div>

          <div className="absolute -bottom-4 -left-4 rounded-xl border border-emerald-400/30 bg-zinc-900 px-4 py-2 text-sm font-medium text-emerald-300 shadow-lg">
            React · TypeScript · Docker
          </div>
        </div>
      </div>
    </section>
  );
}
