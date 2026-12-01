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
      className="cursor-pointer rounded-l-2xl bg-gray-700 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700/80 disabled:cursor-not-allowed disabled:bg-gray-700/50"
    >
      <Pencil aria-hidden="true" size={16} />
    </Link>
  );
}
