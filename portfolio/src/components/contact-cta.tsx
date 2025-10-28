import Link from "next/link";

export function ContactCta() {
  return (
    <section className="relative isolate overflow-hidden py-24">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-emerald-200 via-white to-sky-200 opacity-60 blur-3xl dark:from-emerald-500/30 dark:via-zinc-950 dark:to-indigo-500/30" />
      <div className="mx-auto flex w-full max-w-4xl flex-col items-center gap-6 px-6 text-center">
        <span className="inline-flex items-center rounded-full border border-zinc-900/10 bg-white px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-600 shadow-sm dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
          Collaboration
        </span>
        <h2 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl">
          Ready to build? Let’s create software your team is proud to ship.
        </h2>
        <p className="text-lg leading-8 text-zinc-600 dark:text-zinc-300">
          Whether you need a founder-friendly technical partner, a platform
          architect, or a guide for scaling delivery, I can help.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href="/contact"
            className="inline-flex items-center rounded-full bg-zinc-900 px-6 py-3 text-sm font-semibold text-white shadow transition hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            Open Contact Form
          </Link>
          <a
            href="mailto:alex@murphy.dev"
            className="inline-flex items-center rounded-full border border-zinc-900/10 bg-white px-6 py-3 text-sm font-semibold text-zinc-900 shadow transition hover:border-zinc-900/40 hover:text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-zinc-500"
          >
            alex@murphy.dev
          </a>
        </div>
      </div>
    </section>
  );
}
