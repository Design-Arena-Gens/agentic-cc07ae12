import Link from "next/link";
import { navigation } from "@/lib/data";

export function SiteFooter() {
  return (
    <footer className="border-t border-zinc-900/5 bg-background">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2">
          <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            Let’s build something remarkable.
          </p>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            © {new Date().getFullYear()} Alex Murphy. Crafted with Next.js and a
            love for thoughtful developer experiences.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-sm text-zinc-500 dark:text-zinc-400">
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="transition hover:text-zinc-900 dark:hover:text-zinc-100"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
