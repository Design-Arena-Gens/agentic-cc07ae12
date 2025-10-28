import Link from "next/link";
import { format } from "date-fns";
import { blogPosts } from "@/lib/data";

export function BlogSection() {
  const sorted = [...blogPosts].sort((a, b) =>
    a.publishedAt < b.publishedAt ? 1 : -1,
  );

  return (
    <section id="blog" className="bg-background py-24">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6">
        <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-zinc-500">
            Writing
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl">
            Sharing playbooks on how teams can build resilient, joyful products.
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {sorted.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex h-full flex-col justify-between rounded-3xl border border-zinc-900/10 bg-white/70 p-6 shadow-sm transition hover:-translate-y-1 hover:border-zinc-900/30 hover:shadow-xl dark:border-zinc-700/30 dark:bg-zinc-900/90 dark:hover:border-zinc-500/60"
            >
              <div className="space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-400">
                  {format(new Date(post.publishedAt), "MMM d, yyyy")}
                </p>
                <h3 className="text-xl font-semibold text-zinc-900 transition group-hover:text-zinc-700 dark:text-zinc-50 dark:group-hover:text-zinc-200">
                  {post.title}
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  {post.excerpt}
                </p>
              </div>
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.3em] text-zinc-400">
                {post.readingTime}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
