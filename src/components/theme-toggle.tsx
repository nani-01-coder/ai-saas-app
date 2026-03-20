"use client";

import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  return (
    <button
      className="px-3 py-2 rounded-md border border-zinc-300 dark:border-zinc-700 text-sm"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      type="button"
    >
      {theme === "dark" ? "Light" : "Dark"}
    </button>
  );
}
