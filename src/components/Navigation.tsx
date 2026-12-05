"use client";

import { UserButton, useAuth } from "@clerk/nextjs";
import { MenuIcon, XIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useState } from "react";

import ThemeToggle from "@/components/ThemeToggle";

const navigationLinks = [
  { label: "Home", href: "/", authRequired: false },
  { label: "Courses", href: "/courses", authRequired: true },
  { label: "Assignments", href: "/assignments", authRequired: true },
  { label: "Study Sessions", href: "/study-sessions", authRequired: true },
];

export default function Navigation({
  initialSignedIn,
}: {
  initialSignedIn: boolean;
}) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const { isLoaded, isSignedIn: clerkSignedIn } = useAuth();
  // Use the server-resolved state until Clerk finishes loading on the client.
  const isSignedIn = isLoaded ? clerkSignedIn : initialSignedIn;

  const linkStyles =
    "rounded-lg px-4 py-2 text-sm font-medium transition-colors duration-200";

  const avatarPlaceholder = (
    <span
      aria-hidden="true"
      className="bg-accent size-7 rounded-full motion-safe:animate-pulse"
    />
  );

  const getLinkClass = (href: string) => {
    const isActive = pathname === href;

    return `${linkStyles} ${
      isActive
        ? "bg-accent text-accent-foreground"
        : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
    }`;
  };

  return (
    <header className="border-border bg-background/95 sticky top-0 z-50 border-b backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-6 lg:gap-12">
          <Link
            href="/"
            className="text-foreground text-xl font-bold tracking-tight"
            onClick={() => setMenuOpen(false)}
          >
            Study Mate
          </Link>

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-2 md:flex"
          >
            {navigationLinks.map((link) =>
              !link.authRequired || (link.authRequired && isSignedIn) ? (
                <Link
                  key={link.href}
                  href={link.href}
                  className={getLinkClass(link.href)}
                  aria-current={pathname === link.href ? "page" : undefined}
                >
                  {link.label}
                </Link>
              ) : null,
            )}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle />

          {!isSignedIn ? (
            <>
              <Link
                href="/sign-in"
                className="text-foreground border-border hover:bg-accent-foreground hover:text-background hover:border-accent-foreground rounded-xl border px-4 py-2 text-sm font-medium transition-colors duration-200"
              >
                Sign In
              </Link>

              <Link
                href="/sign-up"
                className="text-background bg-foreground hover:bg-foreground/85 rounded-xl px-4 py-2 text-sm font-medium transition-colors duration-200"
              >
                Sign Up
              </Link>
            </>
          ) : (
            <div className="flex size-7 shrink-0 items-center justify-center">
              <Suspense fallback={avatarPlaceholder}>
                {isLoaded ? (
                  <UserButton fallback={avatarPlaceholder} />
                ) : (
                  avatarPlaceholder
                )}
              </Suspense>
            </div>
          )}

          <button
            type="button"
            className="text-foreground hover:bg-accent hover:text-accent-foreground focus-visible:outline-ring inline-flex size-11 shrink-0 items-center justify-center rounded-lg p-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 md:hidden"
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span
              className="border-border text-foreground inline-flex size-9.5 shrink-0 items-center justify-center rounded-lg border p-2 text-sm font-medium transition-colors"
              aria-hidden="true"
            >
              {menuOpen ? <XIcon /> : <MenuIcon />}
            </span>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-border flex flex-col gap-2 border-t px-6 py-4 md:hidden"
        >
          {navigationLinks.map((link) =>
            !link.authRequired || (link.authRequired && isSignedIn) ? (
              <Link
                key={link.href}
                href={link.href}
                className={getLinkClass(link.href)}
                aria-current={pathname === link.href ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ) : null,
          )}
        </nav>
      )}
    </header>
  );
}
