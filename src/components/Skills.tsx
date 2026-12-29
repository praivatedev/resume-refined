// src/components/Skills.tsx
import { skillGroups } from "../data/skills";

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 py-10">
      <p className="text-sm font-medium uppercase tracking-widest text-emerald-400">
        What I Work With
      </p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
        Skills
      </h2>
      <p className="mt-3 max-w-2xl leading-snug text-zinc-400">
        Tools I use to build and ship real applications.
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {skillGroups.map(({ title, icon: Icon, skills }) => (
          <article
            key={title}
            className="rounded-2xl border border-white/10 bg-zinc-900/60 p-6 transition hover:border-emerald-400/40"
          >
            <div className="flex items-center gap-3">
              <span className="rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 p-2.5 text-white shadow-lg shadow-emerald-500/20">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="text-lg font-semibold text-white">{title}</h3>
            </div>

            <ul className="mt-5 flex flex-wrap gap-2">
              {skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-zinc-200 transition hover:border-emerald-400/40 hover:text-emerald-300"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
