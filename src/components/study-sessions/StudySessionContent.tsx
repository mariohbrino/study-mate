"use client";

import { clsx } from "clsx";
import { ListIcon, TableIcon, type LucideIcon } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useDebouncedCallback } from "use-debounce";

import StudySessionList from "@/components/study-sessions/StudySessionList";
import StudySessionTable from "@/components/study-sessions/StudySessionTable";
import type { StudySession } from "@/types/study-session.type";

type View = "list" | "table";
const views: { value: View; label: string; Icon: LucideIcon }[] = [
  { value: "list", label: "Card view", Icon: ListIcon },
  { value: "table", label: "Table view", Icon: TableIcon },
];

export default function StudySessionContent({
  sessions,
  assignments,
}: {
  sessions: StudySession[];
  assignments: { id: string; title: string }[];
}) {
  const params = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const view: View = params.get("view") === "table" ? "table" : "list";
  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    next.set("page", "1");
    router.push(`${pathname}?${next.toString()}`, { scroll: false });
  };
  const search = useDebouncedCallback(
    (value: string) => update("search", value),
    300,
  );
  const setView = (value: View) => {
    const next = new URLSearchParams(params.toString());
    next.set("view", value);
    router.push(`${pathname}?${next.toString()}`, { scroll: false });
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <input
          type="search"
          aria-label="Search study sessions"
          placeholder="Search title or subject..."
          defaultValue={params.get("search") ?? ""}
          onChange={(event) => search(event.target.value)}
          className="bg-background border-border rounded-md border p-2"
        />
        <select
          aria-label="Filter by assignment"
          value={params.get("assignmentId") ?? ""}
          onChange={(event) => update("assignmentId", event.target.value)}
          className="bg-background border-border rounded-md border p-2"
        >
          <option value="">All assignments</option>
          {assignments.map((assignment) => (
            <option key={assignment.id} value={assignment.id}>
              {assignment.title}
            </option>
          ))}
        </select>
        <select
          aria-label="Filter by status"
          value={params.get("status") ?? ""}
          onChange={(event) => update("status", event.target.value)}
          className="bg-background border-border rounded-md border p-2"
        >
          <option value="">All statuses</option>
          <option value="pending">Pending</option>
          <option value="in_progress">In progress</option>
          <option value="completed">Completed</option>
        </select>
        <input
          type="date"
          aria-label="Filter by scheduled date"
          value={params.get("date") ?? ""}
          onChange={(event) => update("date", event.target.value)}
          className="bg-background border-border rounded-md border p-2"
        />
      </div>
      <div className="flex items-center justify-end">
        <div
          aria-label="Study session layout"
          className="bg-card border-border flex gap-1 rounded-lg border p-1 shadow-sm"
          role="group"
        >
          {views.map(({ value, label, Icon }) => (
            <button
              key={value}
              type="button"
              aria-label={label}
              aria-pressed={view === value}
              title={label}
              onClick={() => setView(value)}
              className={clsx(
                "focus-visible:ring-ring rounded-md p-1.5 transition-colors focus-visible:ring-2 focus-visible:outline-none",
                view === value
                  ? "bg-accent text-accent-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-muted",
              )}
            >
              <Icon aria-hidden="true" className="h-5 w-5" />
            </button>
          ))}
        </div>
      </div>
      {view === "list" ? (
        <StudySessionList sessions={sessions} />
      ) : (
        <StudySessionTable sessions={sessions} />
      )}
    </div>
  );
}
