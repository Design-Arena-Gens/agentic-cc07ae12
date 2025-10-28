import Link from "next/link";
import { format } from "date-fns";
import { blogPosts } from "@/lib/data";

export default function BlogIndexPage() {
  const sorted = [...blogPosts].sort((a, b) =>
    a.publishedAt < b.publishedAt ? 1 : -1,
  );

  return (
    <div className="bg-background">
      <div className="mx-auto flex min-h-screen w-full max-w-4xl flex-col gap-12 px-6 py-24">
        <header className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-zinc-500">
            Writing
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Deep dives into platform thinking, DX, and systems that scale.
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-300">
            Field notes from shipping production software, leading teams, and
            building developer experiences that last.
          </p>
        </header>
        <ul className="space-y-10">
          {sorted.map((post) => (
            <li key={post.slug} className="group">
              <Link href={`/blog/${post.slug}`} className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-500">
                  {format(new Date(post.publishedAt), "MMM d, yyyy")} ·{" "}
                  {post.readingTime}
                </p>
                <h2 className="text-2xl font-semibold text-zinc-900 transition group-hover:text-zinc-700 dark:text-zinc-50 dark:group-hover:text-zinc-200">
                  {post.title}
                </h2>
                <p className="text-base text-zinc-600 dark:text-zinc-400">
                  {post.excerpt}
                </p>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-400">
                  Read Article →
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
