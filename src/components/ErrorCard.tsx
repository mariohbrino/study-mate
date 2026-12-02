import { TriangleAlertIcon } from "lucide-react";
import Link from "next/link";

interface ErrorCardProps {
  title: string;
  description?: string;
  messages?: string[];
  action?: { href: string; label: string };
}

export default function ErrorCard({
  title,
  description,
  messages = [],
  action,
}: ErrorCardProps) {
  return (
    <div
      role="alert"
      className="bg-card border-border mx-auto flex w-full max-w-md flex-col items-center gap-4 rounded-lg border p-8 text-center shadow-sm"
    >
      <TriangleAlertIcon className="text-destructive size-10" aria-hidden />
      <div className="flex flex-col gap-1">
        <h2 className="text-lg font-semibold">{title}</h2>
        {description && (
          <p className="text-card-foreground text-sm">{description}</p>
        )}
      </div>
      {messages.length > 0 && (
        <ul className="text-card-foreground flex flex-col gap-1 text-sm">
          {messages.map((message, index) => (
            <li key={`${index}-${message}`}>{message}</li>
          ))}
        </ul>
      )}
      {action && (
        <Link
          href={action.href}
          className="bg-foreground text-background hover:bg-foreground/90 focus-visible:ring-ring rounded-md px-4 py-2 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none"
        >
          {action.label}
        </Link>
      )}
    </div>
  );
}
