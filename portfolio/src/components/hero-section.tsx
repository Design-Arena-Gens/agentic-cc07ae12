import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export function HeroSection() {
  return (
    <section
      id="about"
      className="relative isolate overflow-hidden bg-gradient-to-br from-zinc-50 via-white to-zinc-100 dark:from-zinc-900 dark:via-zinc-950 dark:to-zinc-900"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-24 md:flex-row md:items-center md:justify-between">
        <div className="space-y-6 md:max-w-xl">
          <span className="inline-flex items-center rounded-full border border-zinc-900/10 bg-white px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-600 shadow-sm dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
            Full Stack Lead · Product-Minded
          </span>
          <h1 className="text-4xl font-semibold tracking-tight text-zinc-900 sm:text-5xl dark:text-zinc-50">
            I build resilient platforms that empower product teams to ship with
            confidence.
          </h1>
          <p className="text-lg leading-8 text-zinc-600 dark:text-zinc-300">
            I’m Alex Murphy, a senior full stack engineer crafting developer
            platforms and user experiences that scale. I partner with product
            teams to translate complex ideas into reliable, performant software.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-zinc-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
            >
              View Selected Work <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-zinc-900/10 bg-white px-6 py-3 text-sm font-semibold text-zinc-900 shadow transition hover:border-zinc-900/40 hover:text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-zinc-500"
            >
              Start a Project
            </Link>
          </div>
          <dl className="grid grid-cols-2 gap-5 text-sm text-zinc-500 dark:text-zinc-300 sm:grid-cols-3">
            <div>
              <dt className="font-semibold text-zinc-900 dark:text-zinc-100">
                12+ years
              </dt>
              <dd>building products end-to-end</dd>
            </div>
            <div>
              <dt className="font-semibold text-zinc-900 dark:text-zinc-100">
                40+ launches
              </dt>
              <dd>across SaaS, commerce, and fintech</dd>
            </div>
            <div>
              <dt className="font-semibold text-zinc-900 dark:text-zinc-100">
                Platform mindset
              </dt>
              <dd>mentoring teams to move fast safely</dd>
            </div>
          </dl>
        </div>
        <div className="relative flex justify-center md:w-80">
          <div className="relative overflow-hidden rounded-3xl border border-zinc-900/5 bg-white shadow-2xl dark:bg-zinc-950">
            <Image
              src="/avatar.svg"
              alt="Portrait of Alex Murphy"
              width={320}
              height={400}
              className="h-full w-full object-cover"
              priority
            />
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-zinc-200 to-transparent dark:via-zinc-800" />
    </section>
  );
}
