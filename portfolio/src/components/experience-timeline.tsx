import { timeline } from "@/lib/data";

export function ExperienceTimeline() {
  return (
    <section
      id="experience"
      className="bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 py-24 text-zinc-100"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6">
        <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-zinc-400">
            Experience
          </p>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Leading teams to deliver reliable software with measurable outcomes.
          </h2>
        </div>
        <ol className="relative space-y-12 before:absolute before:left-3 before:top-0 before:h-full before:w-px before:bg-gradient-to-b before:from-zinc-700/40 before:via-zinc-600/20 before:to-transparent md:space-y-16">
          {timeline.map((item) => (
            <li key={item.role} className="relative pl-14">
              <span className="absolute left-0 top-0 flex h-6 w-6 items-center justify-center rounded-full border border-zinc-600/40 bg-zinc-950">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <div className="flex flex-col gap-3">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-zinc-400">
                    {item.period}
                  </p>
                  <h3 className="text-2xl font-semibold tracking-tight">
                    {item.role}
                  </h3>
                  <p className="text-sm text-zinc-400">{item.company}</p>
                </div>
                <p className="max-w-2xl text-base leading-7 text-zinc-300">
                  {item.summary}
                </p>
                <ul className="space-y-2 text-sm text-zinc-300">
                  {item.achievements.map((achievement) => (
                    <li key={achievement} className="flex gap-3">
                      <span className="mt-2 h-1 w-4 flex-shrink-0 rounded-full bg-emerald-400/80" />
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2 text-xs font-medium uppercase tracking-[0.3em] text-zinc-400">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-zinc-700/50 px-3 py-1"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
