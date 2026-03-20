"use client";

import { useState } from "react";
import Link from "next/link";
import { signIn } from "next-auth/react";

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const res = await fetch("/api/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    if (!res.ok) {
      const j = await res.json().catch(() => null);
      setError(j?.error || "Signup failed");
      setLoading(false);
      return;
    }

    // Auto-login after signup
    await signIn("credentials", {
      email,
      password,
      redirect: true,
      callbackUrl: "/dashboard",
    });

    setLoading(false);
  }

  return (
    <main className="mx-auto max-w-md px-4 py-16">
      <h1 className="text-2xl font-semibold">Sign up</h1>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
        Already have an account? <Link className="underline" href="/login">Login</Link>
      </p>

      <form onSubmit={onSubmit} className="mt-6 space-y-3">
        <input
          className="w-full px-3 py-2 rounded-md border border-zinc-300 dark:border-zinc-700 bg-transparent"
          placeholder="Name (optional)"
          value={name}
          onChange={(e) => setName(e.target.value)}
          type="text"
        />
        <input
          className="w-full px-3 py-2 rounded-md border border-zinc-300 dark:border-zinc-700 bg-transparent"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          type="email"
          required
        />
        <input
          className="w-full px-3 py-2 rounded-md border border-zinc-300 dark:border-zinc-700 bg-transparent"
          placeholder="Password (min 6 chars)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          type="password"
          minLength={6}
          required
        />
        {error ? (
          <div className="text-sm text-red-600">{error}</div>
        ) : null}
        <button
          className="w-full px-3 py-2 rounded-md bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
          disabled={loading}
          type="submit"
        >
          {loading ? "Creating…" : "Create account"}
        </button>
      </form>
    </main>
  );
}
