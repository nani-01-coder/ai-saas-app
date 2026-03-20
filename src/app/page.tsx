import Link from "next/link";
import { Navbar } from "@/components/navbar";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 py-16">
        <h1 className="text-4xl font-bold tracking-tight">AI SaaS App</h1>
        <p className="mt-4 text-zinc-600 dark:text-zinc-300 max-w-2xl">
          Minimal full-stack AI SaaS starter: auth, dashboard, prompt → AI, and
          saved history.
        </p>
        <div className="mt-8 flex gap-3">
          <Link
            href="/signup"
            className="px-4 py-2 rounded-md bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
          >
            Get started
          </Link>
          <Link
            href="/dashboard"
            className="px-4 py-2 rounded-md border border-zinc-300 dark:border-zinc-700"
          >
            Open dashboard
          </Link>
        </div>
      </main>
    </>
  );
}
