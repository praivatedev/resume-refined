// src/data/projects.ts
// Add a project = copy one object in the array below and edit it.
// Screenshots go in public/projects/ and are referenced as "/projects/name.png"

export interface Project {
    id: string; // unique slug, no spaces: "stage-queue-manager"
    title: string;
    tagline: string; // one line, shown on the card
    description: string; // 2-3 sentences
    image: string; // "/projects/stage-queue.png"
    tech: string[];
    liveUrl?: string; // delete this line if there is no live demo
    githubUrl?: string; // delete this line if the code is private
    featured: boolean; // true = shown big at the top (only use for 1 project)
    year: number;
    highlights: string[]; // what YOU built, 3-4 bullets
}

export const projects: Project[] = [
    {
        id: "stage-queue-manager",
        title: "Stage Queue Manager",
        tagline: "Matatu stage queue system with QR scanning and SMS alerts",
        description:
            "A PWA that manages vehicle queues at matatu stages by arrival order. Marshals scan a QR sticker on each car to add it to the queue, drivers get an SMS when they are 4 cars from loading, and cars can be put on hold without losing their position.",
        image: "/projects/jummotta.jpeg",
        tech: ["React", "TypeScript", "Tailwind CSS", "Supabase", "Africa's Talking", "PWA"],
        featured: true,
        liveUrl: "https://jummotta-app-michaels-projects-4409badb.vercel.app/",
        githubUrl: "https://github.com/your-username/my-portfolio",
        year: 2026,
        highlights: [
            "QR code scanning to add cars to the queue",
            "Hold system that skips a driver without losing their spot",
            "Automatic SMS notification 4 cars before loading",
            "Offline support with saved login for use at the stage",
        ],
    },
    {
        id: "portfolio-website",
        title: "Developer Portfolio",
        tagline: "Fast, responsive portfolio built with React and TypeScript",
        description:
            "My personal portfolio website showcasing my projects and skills. Built as a static site for instant loading, with all content driven from typed data files so adding a project takes one object.",
        image: "/projects/portfolio.png",
        tech: ["React", "TypeScript", "Tailwind CSS", "Vite", "Docker"],
        featured: false,
        year: 2026,
        highlights: [
            "Data-driven design: projects, skills and links in separate files",
            "Fully responsive, mobile-first layout",
            "Packaged with a multi-stage Docker build served by Nginx",
        ],
    },
    // TODO: copy the block above to add your next project.
    // Remember: unique id, screenshot in public/projects/, real links.
];

// Helpers so components don't repeat this logic
export const featuredProject = projects.find((p) => p.featured);
export const otherProjects = projects.filter((p) => !p.featured);
