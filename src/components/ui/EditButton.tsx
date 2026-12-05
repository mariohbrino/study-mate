import { Pencil } from "lucide-react";
import Link from "next/link";

interface EditButtonProps {
  link: string;
  label: string;
}

export function EditButton({ link, label }: EditButtonProps) {
  return (
    <Link
      aria-label={label}
      href={link}
      className="bg-foreground text-background cursor-pointer rounded-l-2xl px-4 py-2 text-sm font-medium hover:brightness-90 disabled:cursor-not-allowed disabled:opacity-50 dark:hover:brightness-110"
    >
      <Pencil aria-hidden="true" size={16} />
    </Link>
  );
}
