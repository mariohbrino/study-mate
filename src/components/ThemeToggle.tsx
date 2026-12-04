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
      className="border-border text-foreground hover:bg-accent hover:text-accent-foreground focus-visible:outline-ring inline-flex size-9.5 shrink-0 items-center justify-center rounded-lg border p-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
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
