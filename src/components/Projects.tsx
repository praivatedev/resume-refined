// src/components/Projects.tsx
import { ExternalLink, Github } from "lucide-react";
import { featuredProject, otherProjects } from "../data/projects";
import { ProjectCard } from "./ProjectCard";

export function Projects() {
  const featured = featuredProject;
  const rest = otherProjects;

  return (
    <section id="projects" className="scroll-mt-20 py-10">
      <p className="text-sm font-medium uppercase tracking-widest text-emerald-400">
        Portfolio
      </p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
        Featured Work
      </h2>
      <p className="mt-3 max-w-2xl leading-snug text-zinc-400">
        Real projects, built to solve real problems.
      </p>

      {/* Featured project */}
      {featured && (
        <article className="mt-10 grid overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/60 lg:grid-cols-2">
          <div className="relative min-h-64 bg-gradient-to-br from-emerald-500/25 to-teal-600/25">
            {featured.image && (
              <img
                src={featured.image}
                alt={featured.title}
                className="absolute inset-0 h-full w-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            )}
          </div>

          <div className="flex flex-col p-6 sm:p-8">
            <span className="w-fit rounded-full bg-gradient-to-r from-emerald-400 to-teal-500 px-3 py-1 text-xs font-semibold text-white">
              Featured Project
            </span>
            <h3 className="mt-4 text-2xl font-bold text-white">
              {featured.title}
            </h3>
            <p className="mt-1 font-medium text-emerald-300">{featured.tagline}</p>
            <p className="mt-3 leading-snug text-zinc-400">
              {featured.description}
            </p>
            <ul className="mt-4 flex-1 space-y-1.5 text-sm text-zinc-300">
              {featured.highlights.map((h) => (
                <li key={h} className="flex gap-2">
                  <span className="text-emerald-400">▸</span>
                  {h}
                </li>
              ))}
            </ul>

            <ul className="mt-5 flex flex-wrap gap-2">
              {featured.tech.map((t) => (
                <li
                  key={t}
                  className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-0.5 text-xs text-emerald-300"
                >
                  {t}
                </li>
              ))}
            </ul>

            {(featured.liveUrl || featured.githubUrl) && (
              <div className="mt-6 flex gap-3">
                {featured.liveUrl && (
                  <a
                    href={featured.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
                  >
                    <ExternalLink className="h-4 w-4" /> Live Demo
                  </a>
                )}
                {featured.githubUrl && (
                  <a
                    href={featured.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
                  >
                    <Github className="h-4 w-4" /> View Code
                  </a>
                )}
              </div>
            )}
          </div>
        </article>
      )}

      {/* Other projects */}
      {rest.length > 0 && (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </section>
  );
}
