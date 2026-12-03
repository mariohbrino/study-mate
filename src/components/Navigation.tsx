"use client";

import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useState } from "react";
import ThemeToggle from "./ThemeToggle";

const navigationLinks = [
  { label: "Courses", href: "/courses", authRequired: true },
  { label: "Assignments", href: "/assignments", authRequired: true },
  { label: "Study Sessions", href: "/study-sessions", authRequired: true },
  { label: "Study Planner", href: "/study-planner", authRequired: true },
];

export default function Navigation() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const linkStyles =
    "rounded-lg px-4 py-2 text-sm font-medium transition-colors duration-200";

  const getLinkClass = (href: string) => {
    const isActive = pathname === href;

    return `${linkStyles} ${
      isActive
        ? "bg-zinc-100 text-zinc-950 dark:bg-zinc-800 dark:text-white"
        : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white"
    }`;
  };

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/95 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/95">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="text-xl font-bold tracking-tight text-zinc-950 dark:text-white"
          onClick={() => setMenuOpen(false)}
        >
          Study Mate
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-2 md:flex"
        >
          <Show when="signed-in">
            {navigationLinks
              .filter((link) => link.authRequired)
              .map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={getLinkClass(link.href)}
                  aria-current={pathname === link.href ? "page" : undefined}
                >
                  {link.label}
                </Link>
              ))}
          </Show>
          {navigationLinks
            .filter((link) => !link.authRequired)
            .map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={getLinkClass(link.href)}
                aria-current={pathname === link.href ? "page" : undefined}
              >
                {link.label}
              </Link>
            ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />

          <Suspense>
            <Show when="signed-out">
              <SignInButton>
                <button className="text-foreground hover:bg-accent hover:text-accent-foreground border-border h-9 cursor-pointer rounded-full border px-4 text-sm font-medium transition-colors">
                  Sign In
                </button>
              </SignInButton>
              <SignUpButton>
                <button className="bg-foreground text-background hover:bg-foreground/85 focus-visible:ring-ring inline-flex h-9 items-center rounded-full px-4 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none">
                  Sign Up
                </button>
              </SignUpButton>
            </Show>
            <Show when="signed-in">
              <UserButton />
            </Show>
          </Suspense>

          <button
            type="button"
            className="rounded-lg p-2 text-zinc-700 transition-colors hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-500 md:hidden dark:text-zinc-200 dark:hover:bg-zinc-800"
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? (
              <span className="px-2 text-xl" aria-hidden="true">
                ✕
              </span>
            ) : (
              <span className="px-2 text-xl" aria-hidden="true">
                ☰
              </span>
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="flex flex-col gap-2 border-t border-zinc-200 px-6 py-4 md:hidden dark:border-zinc-800"
        >
          <Show when="signed-in">
            {navigationLinks
              .filter((link) => link.authRequired)
              .map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={getLinkClass(link.href)}
                  aria-current={pathname === link.href ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
          </Show>
          {navigationLinks
            .filter((link) => !link.authRequired)
            .map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={getLinkClass(link.href)}
                aria-current={pathname === link.href ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
        </nav>
      )}
    </header>
  );
}
