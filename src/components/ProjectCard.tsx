// src/components/ProjectCard.tsx
import { ArrowUpRight, ArrowRight, Github, ImageIcon } from "lucide-react";
import type { Project } from "../data/projects";

export function ProjectCard({ project }: { project: Project }) {
    const projectUrl = project.liveUrl || project.githubUrl;

    const screenshot = (
        <>
            {project.image ? (
                <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    onError={(e) => {
                        e.currentTarget.style.display = "none";
                    }}
                />
            ) : null}
            <div className="absolute inset-0 flex items-center justify-center text-emerald-300/50">
                <ImageIcon className="h-10 w-10" />
            </div>
            {projectUrl && (
                <div className="absolute inset-0 flex items-center justify-center bg-zinc-950/60 opacity-0 transition duration-300 group-hover:opacity-100">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400 px-4 py-2 text-sm font-semibold text-zinc-950">
                        View Project
                        <ArrowUpRight className="h-4 w-4" />
                    </span>
                </div>
            )}
        </>
    );

    return (
        <article className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/60 transition hover:-translate-y-1 hover:border-emerald-400/40 hover:shadow-xl hover:shadow-emerald-500/10">
            {/* Screenshot: clickable when the project has a link */}
            {projectUrl ? (
                <a
                    href={projectUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View ${project.title}`}
                    className="relative block aspect-video cursor-pointer overflow-hidden bg-gradient-to-br from-emerald-500/20 to-teal-600/20"
                >
                    {screenshot}
                </a>
            ) : (
                <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-emerald-500/20 to-teal-600/20">
                    {screenshot}
                </div>
            )}

            <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-semibold text-white">
                    {projectUrl ? (
                        <a
                            href={projectUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 transition hover:text-emerald-300"
                        >
                            {project.title}
                            <ArrowUpRight className="h-4 w-4 text-emerald-400 opacity-0 transition group-hover:opacity-100" />
                        </a>
                    ) : (
                        project.title
                    )}
                </h3>
                <p className="mt-1 text-sm font-medium text-emerald-300">{project.tagline}</p>
                <p className="mt-2 flex-1 text-sm leading-snug text-zinc-400">
                    {project.description}
                </p>

                <ul className="mt-4 flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                        <li
                            key={t}
                            className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-0.5 text-xs text-emerald-300"
                        >
                            {t}
                        </li>
                    ))}
                </ul>

                {(project.liveUrl || project.githubUrl) && (
                    <div className="mt-5 flex gap-4 border-t border-white/10 pt-4">
                        {project.liveUrl && (
                            <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="group/btn relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-emerald-400 to-teal-500 px-4 py-2 text-sm font-semibold text-zinc-950 shadow-lg shadow-emerald-500/25 transition duration-300 hover:-translate-y-0.5 hover:shadow-emerald-500/50 hover:brightness-110 active:translate-y-0 active:scale-95"
                            >
                                {/* Shine sweep */}
                                <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover/btn:translate-x-full" />
                                {/* Pulsing live dot */}
                                <span className="relative flex h-2 w-2">
                                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-zinc-950 opacity-60" />
                                    <span className="relative inline-flex h-2 w-2 rounded-full bg-zinc-950" />
                                </span>
                                Live Demo
                                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                            </a>
                        )}
                        {project.githubUrl && (
                            <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-300 transition hover:text-white"
                            >
                                <Github className="h-4 w-4" /> Code
                            </a>
                        )}
                    </div>
                )}
            </div>
        </article>
    );
}
