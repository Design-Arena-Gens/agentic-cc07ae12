import { skills } from "@/lib/data";

export function SkillsSection() {
  return (
    <section className="bg-background py-24">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6">
        <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-zinc-500">
            Core strengths
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl">
            The toolset I rely on to guide products from idea to impact.
          </h2>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {skills.map((category) => (
            <div
              key={category.title}
              className="rounded-3xl border border-zinc-900/10 bg-white/70 p-8 shadow-sm dark:border-zinc-700/30 dark:bg-zinc-900/90"
            >
              <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
                {category.title}
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                {category.skills.map((skill) => (
                  <li key={skill} className="flex items-center gap-3">
                    <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
