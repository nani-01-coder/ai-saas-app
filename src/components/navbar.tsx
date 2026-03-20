import Link from "next/link";
import { auth } from "@/auth";
import { ThemeToggle } from "@/components/theme-toggle";

export async function Navbar() {
  const session = await auth();
  const loggedIn = Boolean((session?.user as unknown as { id?: string } | undefined)?.id);

  return (
    <header className="border-b border-zinc-200 dark:border-zinc-800">
      <div className="mx-auto max-w-5xl px-4 py-3 flex items-center justify-between">
        <Link href="/" className="font-semibold">
          AI SaaS
        </Link>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          {loggedIn ? (
            <>
              <Link
                href="/dashboard"
                className="px-3 py-2 rounded-md border border-zinc-300 dark:border-zinc-700 text-sm"
              >
                Dashboard
              </Link>
              <form action="/api/auth/signout" method="post">
                <button
                  className="px-3 py-2 rounded-md bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 text-sm"
                  type="submit"
                >
                  Sign out
                </button>
              </form>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="px-3 py-2 rounded-md border border-zinc-300 dark:border-zinc-700 text-sm"
              >
                Login
              </Link>
              <Link
                href="/signup"
                className="px-3 py-2 rounded-md bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 text-sm"
              >
                Sign up
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
