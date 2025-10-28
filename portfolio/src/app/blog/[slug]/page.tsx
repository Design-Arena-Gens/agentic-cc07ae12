import { Metadata } from "next";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import { format } from "date-fns";
import { blogPosts } from "@/lib/data";

type Params = {
  slug: string;
};

function getPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}

export function generateStaticParams(): Params[] {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({
  params,
}: {
  params: Params;
}): Metadata {
  const post = getPost(params.slug);
  if (!post) {
    return { title: "Post not found" };
  }

  return {
    title: `${post.title} · Alex Murphy`,
    description: post.excerpt,
  };
}

export default function BlogPostPage({ params }: { params: Params }) {
  const post = getPost(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="bg-background">
      <div className="mx-auto flex min-h-screen w-full max-w-3xl flex-col gap-10 px-6 py-24">
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-500">
            {format(new Date(post.publishedAt), "MMM d, yyyy")} ·{" "}
            {post.readingTime}
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            {post.title}
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-300">
            {post.excerpt}
          </p>
        </div>
        <article className="markdown-body">
          <ReactMarkdown>{post.content}</ReactMarkdown>
        </article>
      </div>
    </div>
  );
}
