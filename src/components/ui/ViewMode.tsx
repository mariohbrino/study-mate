"use client";

import { clsx } from "clsx";
import { ListIcon, type LucideIcon, TableIcon } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import type { DisplayMode } from "@/types/display-mode.type";

const VIEW_OPTIONS: {
  value: DisplayMode;
  label: string;
  Icon: LucideIcon;
}[] = [
  { value: "list", label: "Card view", Icon: ListIcon },
  { value: "table", label: "Table view", Icon: TableIcon },
];

export const ViewMode = ({ viewMode }: { viewMode: DisplayMode }) => {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const view: DisplayMode =
    searchParams.get("view") === "table" ? "table" : viewMode;

  const handleViewChange = (nextView: DisplayMode) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("view", nextView);
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  return (
    <div className="flex justify-end">
      <div
        aria-label="Assignment layout"
        className="bg-card border-border flex gap-1 rounded-lg border p-1 shadow-sm"
        role="group"
      >
        {VIEW_OPTIONS.map(({ value, label, Icon }) => {
          const isActive = view === value;
          return (
            <button
              aria-label={label}
              aria-pressed={isActive}
              className={clsx(
                "focus-visible:ring-ring cursor-pointer rounded-md p-1.5 transition-colors focus-visible:ring-2 focus-visible:outline-none",
                isActive
                  ? "bg-accent text-accent-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
              key={value}
              onClick={() => handleViewChange(value)}
              title={label}
              type="button"
            >
              <Icon aria-hidden="true" className="size-5" />
            </button>
          );
        })}
      </div>
    </div>
  );
};
