// src/components/Projects.tsx
import { projects } from "../data/projects";
import { ProjectCard } from "./ProjectCard";

export function Projects() {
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

      <div className="mt-10 grid items-stretch gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}