"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { projects, projectIconMap, Project } from "@/lib/data";

type Props = {
  project: Project;
  index: number;
};

export function ProjectCard({ project, index }: Props) {
  const Icon = projectIconMap[project.icon];

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="group relative overflow-hidden rounded-3xl border border-zinc-900/10 bg-white/60 p-8 shadow-sm transition hover:-translate-y-1 hover:border-zinc-900/20 hover:shadow-2xl dark:border-zinc-700/30 dark:bg-zinc-900/80 dark:hover:border-zinc-500/40"
    >
      <div className="flex items-center gap-4">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-zinc-900 to-zinc-700 text-white shadow-lg">
          <Icon className="h-5 w-5" />
        </span>
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">
            {project.year}
          </p>
          <h3 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
            {project.title}
          </h3>
        </div>
      </div>
      <p className="mt-4 text-sm font-semibold uppercase tracking-[0.24em] text-zinc-400">
        Selected work
      </p>
      <p className="mt-2 text-lg leading-7 text-zinc-600 dark:text-zinc-300">
        {project.description}
      </p>
      <p className="mt-4 text-sm text-zinc-500 dark:text-zinc-400">
        {project.summary}
      </p>
      <ul className="mt-6 space-y-2 text-sm text-zinc-600 dark:text-zinc-300">
        {project.highlights.map((highlight) => (
          <li key={highlight} className="flex gap-2">
            <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-zinc-400" />
            <span>{highlight}</span>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-[0.3em] text-zinc-500">
        {project.tech.map((item) => (
          <span
            key={item}
            className="rounded-full border border-zinc-900/10 px-3 py-1 dark:border-zinc-700"
          >
            {item}
          </span>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap gap-3 text-sm font-medium">
        {project.liveUrl && (
          <Link
            href={project.liveUrl}
            className="rounded-full border border-transparent bg-zinc-900 px-4 py-2 text-white transition hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit Site
          </Link>
        )}
        {project.repoUrl && (
          <Link
            href={project.repoUrl}
            className="rounded-full border border-zinc-900/10 px-4 py-2 text-zinc-700 transition hover:border-zinc-900/40 hover:text-zinc-900 dark:border-zinc-700 dark:text-zinc-300 dark:hover:border-zinc-500 dark:hover:text-zinc-100"
            target="_blank"
            rel="noopener noreferrer"
          >
            View Repo
          </Link>
        )}
        <Link
          href={`/projects/${project.slug}`}
          className="rounded-full border border-transparent px-4 py-2 text-zinc-700 transition hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-zinc-100"
        >
          Case Study →
        </Link>
      </div>
    </motion.article>
  );
}

export function ProjectsGrid() {
  return (
    <section id="projects" className="bg-background py-24">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6">
        <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-zinc-500">
            Projects
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl">
            Selected case studies that demonstrate product impact and technical
            depth.
          </h2>
        </div>
        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
