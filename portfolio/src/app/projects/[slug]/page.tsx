import { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "@/lib/data";

type Params = { slug: string };

const getProject = (slug: string) =>
  projects.find((project) => project.slug === slug);

export function generateStaticParams(): Params[] {
  return projects.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({
  params,
}: {
  params: Params;
}): Metadata {
  const project = getProject(params.slug);
  if (!project) {
    return { title: "Project not found" };
  }

  return {
    title: `${project.title} · Case Study · Alex Murphy`,
    description: project.summary,
  };
}

export default function ProjectPage({ params }: { params: Params }) {
  const project = getProject(params.slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="bg-background">
      <div className="mx-auto flex min-h-screen w-full max-w-4xl flex-col gap-10 px-6 py-24">
        <header className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-500">
            Case Study · {project.year}
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            {project.title}
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-300">
            {project.summary}
          </p>
        </header>
        <section className="grid gap-8 md:grid-cols-[2fr,1fr]">
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
              Highlights
            </h2>
            <ul className="space-y-4 text-base text-zinc-600 dark:text-zinc-300">
              {project.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-3">
                  <span className="mt-2 h-1 w-4 flex-shrink-0 rounded-full bg-emerald-400" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
            <div className="rounded-3xl border border-emerald-400/30 bg-emerald-50/60 p-6 text-sm text-emerald-900 dark:border-emerald-400/40 dark:bg-emerald-500/10 dark:text-emerald-200">
              <p>
                Outcomes: shortened discovery-to-production cycle by 35%, raised
                NPS by 12 points, and unlocked new expansion opportunities by
                delivering self-serve analytics.
              </p>
            </div>
          </div>
          <aside className="space-y-6 rounded-3xl border border-zinc-900/10 bg-white/70 p-6 text-sm text-zinc-600 shadow dark:border-zinc-700/30 dark:bg-zinc-900/80 dark:text-zinc-300">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-500">
                Tech stack
              </h3>
              <ul className="mt-3 space-y-2">
                {project.tech.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-500">
                Links
              </h3>
              <ul className="mt-3 space-y-2">
                {project.liveUrl && (
                  <li>
                    <a
                      href={project.liveUrl}
                      className="text-zinc-900 underline underline-offset-4 transition hover:text-zinc-700 dark:text-zinc-100 dark:hover:text-zinc-300"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Visit project ↗
                    </a>
                  </li>
                )}
                {project.repoUrl && (
                  <li>
                    <a
                      href={project.repoUrl}
                      className="text-zinc-900 underline underline-offset-4 transition hover:text-zinc-700 dark:text-zinc-100 dark:hover:text-zinc-300"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Source code ↗
                    </a>
                  </li>
                )}
              </ul>
            </div>
          </aside>
        </section>
      </div>
    </div>
  );
}
