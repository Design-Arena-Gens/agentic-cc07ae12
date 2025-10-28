import Link from "next/link";
import { projects } from "@/lib/data";

export default function ProjectsIndexPage() {
  const sorted = [...projects].sort((a, b) => b.year - a.year);

  return (
    <div className="bg-background">
      <div className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-12 px-6 py-24">
        <header className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-zinc-500">
            Projects
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Case studies spanning analytics, automation, and delightful product
            experiences.
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-300">
            Each project highlights how thoughtful architecture, collaboration,
            and craft unlock business outcomes.
          </p>
        </header>
        <div className="grid gap-8 md:grid-cols-2">
          {sorted.map((project) => (
            <article
              key={project.slug}
              className="flex h-full flex-col justify-between rounded-3xl border border-zinc-900/10 bg-white/70 p-6 shadow-sm dark:border-zinc-700/30 dark:bg-zinc-900/80"
            >
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-400">
                  {project.year}
                </p>
                <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
                  {project.title}
                </h2>
                <p className="text-base text-zinc-600 dark:text-zinc-300">
                  {project.description}
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2 text-xs font-medium uppercase tracking-[0.3em] text-zinc-400">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-zinc-900/10 px-3 py-1 dark:border-zinc-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <Link
                href={`/projects/${project.slug}`}
                className="mt-6 text-sm font-semibold uppercase tracking-[0.3em] text-zinc-500 transition hover:text-zinc-900 dark:hover:text-zinc-100"
              >
                View case study →
              </Link>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
