import { testimonials } from "@/lib/data";

export function TestimonialsSection() {
  return (
    <section className="bg-gradient-to-br from-zinc-50 via-white to-zinc-100 py-24 dark:from-zinc-900 dark:via-zinc-950 dark:to-zinc-900">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6">
        <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-zinc-500">
            Testimonials
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl">
            Trusted partner for product and engineering leaders.
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <figure
              key={testimonial.name}
              className="flex h-full flex-col justify-between rounded-3xl border border-zinc-900/10 bg-white/70 p-8 shadow-sm dark:border-zinc-700/30 dark:bg-zinc-900/90"
            >
              <blockquote className="text-base leading-7 text-zinc-600 dark:text-zinc-300">
                “{testimonial.quote}”
              </blockquote>
              <figcaption className="mt-6 text-sm">
                <p className="font-semibold text-zinc-900 dark:text-zinc-100">
                  {testimonial.name}
                </p>
                <p className="text-zinc-500 dark:text-zinc-400">
                  {testimonial.title}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
