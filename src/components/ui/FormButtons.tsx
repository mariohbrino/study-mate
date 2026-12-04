import Link from "next/link";
import type { ReactNode } from "react";

const baseStyles =
  "focus-visible:ring-ring inline-flex h-9 items-center justify-center gap-2 rounded-xl px-4 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none";

export function CancelLink({ href }: { href: string }) {
  return (
    <Link
      href={href}
      className={`${baseStyles} border-border hover:bg-accent hover:text-accent-foreground border`}
    >
      Cancel
    </Link>
  );
}

const primaryStyles = `${baseStyles} bg-foreground text-background hover:bg-foreground/85`;

export function PrimaryLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link href={href} className={primaryStyles}>
      {children}
    </Link>
  );
}

export function SubmitButton({
  disabled,
  children,
}: {
  disabled?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="submit"
      disabled={disabled}
      className={`${primaryStyles} disabled:cursor-not-allowed disabled:opacity-60`}
    >
      {children}
    </button>
  );
}
