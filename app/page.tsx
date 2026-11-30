import type { Metadata } from "next";
import Link from "next/link";
import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";

export const metadata: Metadata = {
  title: "Landing pages",
  description: "Index of all landing pages in this project.",
};

const LANDING_ROOT = join(process.cwd(), "app", "landingPages");

function getLandingPages(): string[] {
  if (!existsSync(LANDING_ROOT)) return [];

  return readdirSync(LANDING_ROOT, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && existsSync(join(LANDING_ROOT, entry.name, "page.tsx")))
    .map((entry) => entry.name)
    .sort((a, b) => a.localeCompare(b));
}

export default function Home() {
  const pages = getLandingPages();

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-16 sm:px-10 sm:py-24">
      <header className="mb-12 border-b border-zinc-200 pb-8 dark:border-zinc-800">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
          app/landingPages
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-black sm:text-5xl dark:text-zinc-50">
          Landing pages
        </h1>
        <p className="mt-3 max-w-xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          {pages.length} page{pages.length === 1 ? "" : "s"} available. Select one to open it.
        </p>
      </header>

      {pages.length === 0 ? (
        <p className="text-zinc-600 dark:text-zinc-400">
          No landing pages found. Add a folder with a <code className="font-mono">page.tsx</code> inside{" "}
          <code className="font-mono">app/landingPages</code>.
        </p>
      ) : (
        <ul className="grid gap-6 sm:grid-cols-2">
          {pages.map((folder) => (
            <li
              key={folder}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-600"
            >
              <div className="relative aspect-[16/10] overflow-hidden border-b border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900">
                <iframe
                  src={`/landingPages/${folder}`}
                  title={`${folder} preview`}
                  loading="lazy"
                  tabIndex={-1}
                  aria-hidden="true"
                  className="pointer-events-none h-[calc(100%+18px)] w-[calc(100%+18px)] border-0"
                />
              </div>
              <div className="flex items-center justify-between gap-4 p-5">
                <div className="flex min-w-0 flex-col gap-1">
                  <h2 className="truncate text-lg font-semibold tracking-tight text-black dark:text-zinc-50">
                    {folder}
                  </h2>
                  <code className="truncate font-mono text-xs text-zinc-500 dark:text-zinc-500">
                    /landingPages/{folder}
                  </code>
                </div>
                <span className="shrink-0 text-sm font-medium text-black transition-transform group-hover:translate-x-1 dark:text-zinc-50">
                  Open page →
                </span>
              </div>
              <Link
                href={`/landingPages/${folder}`}
                aria-label={`Open ${folder}`}
                className="absolute inset-0 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black dark:focus-visible:outline-zinc-100"
              />
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
