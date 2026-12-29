// src/components/About.tsx
import { BookOpen, Briefcase, MapPin } from "lucide-react";
import { site } from "../data/site";

const facts = [
  { icon: MapPin, label: "Based in", value: site.location },
  { icon: Briefcase, label: "Focus", value: "Sharpening my craft to write senior-level code at ease — fewer hacks, more intention." },
  { icon: BookOpen, label: "Currently", value: "Studying CS50 Computer Science" },
];

export function About() {
  const initials = site.name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <section id="about" className="scroll-mt-20 py-12">
      <p className="text-sm font-medium uppercase tracking-widest text-emerald-400">
        About Me
      </p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
        A bit about me
      </h2>

      <div className="mt-10 grid items-start gap-10 lg:grid-cols-[240px_1fr]">
        {/* Photo / initials */}
        <div className="relative mx-auto w-44 sm:w-52 lg:mx-0">
          {/* Glow behind the photo */}
          <div className="absolute inset-0 rounded-full bg-emerald-500/25 blur-2xl" />
          <div className="relative aspect-square overflow-hidden rounded-full border-2 border-emerald-400/40 bg-gradient-to-br from-emerald-500/25 to-teal-600/25 shadow-xl shadow-black/40 ring-4 ring-emerald-400/10">
            <div className="absolute inset-0 flex items-center justify-center text-5xl font-bold text-emerald-300/70">
              {initials}
            </div>
            <img
              src="/profile.jpg"
              alt={site.name}
              className="absolute inset-0 h-full w-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          </div>
          <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-emerald-400/30 bg-zinc-900 px-4 py-1.5 text-sm font-medium text-emerald-300 shadow-lg">
            {site.role}
          </div>
        </div>

        {/* Text */}
        <div>
          <div className="space-y-4 leading-snug text-zinc-400">
            <p>
              I'm a developer based in {site.location}. I build practical web
              applications, the kind that solve a specific problem for specific
              people, rather than demos that never leave my laptop.
            </p>
            <p>
              My main project is a queue management system for a matatu SACCO
              stage: QR scanning to add vehicles to the queue, a hold system
              that keeps a driver's position, and automatic SMS alerts before
              loading. Building it taught me more about real users, offline
              support, and shipping under constraints than any tutorial.
            </p>
            <p>
              I work mainly with React, TypeScript and Tailwind on the
              frontend, Supabase for data, and Docker for packaging. I'm
              currently studying CS50 to strengthen my computer science
              fundamentals, and I'm looking for a role where I can keep
              building real things and learn from a team.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {facts.map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="rounded-2xl border border-white/10 bg-zinc-900/60 p-4"
              >
                <Icon className="h-5 w-5 text-emerald-400" />
                <p className="mt-3 text-xs font-medium uppercase tracking-widest text-zinc-500">
                  {label}
                </p>
                <p className="mt-1 text-sm font-medium leading-snug text-zinc-200">
                  {value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
