"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const getSnapshot = () => true;
const getServerSnapshot = () => false;

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const isMounted = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  const isDark = isMounted && resolvedTheme === "dark";

  return (
    <button
      type="button"
      disabled={!isMounted}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={
        isMounted
          ? `Switch to ${isDark ? "light" : "dark"} mode`
          : "Loading theme preference"
      }
      className="inline-flex size-9.5 shrink-0 items-center justify-center rounded-lg border border-zinc-200 p-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-500 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
    >
      {!isMounted ? (
        <span className="size-5" aria-hidden="true" />
      ) : isDark ? (
        <Sun className="size-5" aria-hidden="true" />
      ) : (
        <Moon className="size-5" aria-hidden="true" />
      )}
      <span className="sr-only">{isDark ? "Light mode" : "Dark mode"}</span>
    </button>
  );
}
