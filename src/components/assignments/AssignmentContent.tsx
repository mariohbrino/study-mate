"use client";

import { clsx } from "clsx";
import { ListIcon, type LucideIcon, TableIcon } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { ReactNode } from "react";

import type { AssignmentStatus } from "@/types/assignment.type";
import type { Course } from "@/types/course.type";
import { DEFAULT_PAGINATION_LIMIT } from "@/utils/pagination.util";

type AssignmentView = "list" | "table";

const VIEW_OPTIONS: {
  value: AssignmentView;
  label: string;
  Icon: LucideIcon;
}[] = [
  { value: "list", label: "Card view", Icon: ListIcon },
  { value: "table", label: "Table view", Icon: TableIcon },
];

type AssignmentContentProps = {
  list: ReactNode;
  table: ReactNode;
  courses: Course[];
  filters: {
    q: string;
    courseId?: string;
    status?: AssignmentStatus;
    dueDate?: string;
    view: AssignmentView;
  };
};

export default function AssignmentContent({
  list,
  table,
  courses,
  filters,
}: AssignmentContentProps) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const view: AssignmentView =
    searchParams.get("view") === "table" ? "table" : filters.view;

  const handleViewChange = (nextView: AssignmentView) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("view", nextView);
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  return (
    <div className="flex flex-col gap-4">
      <form
        action="/assignments"
        method="get"
        className="bg-card border-border grid gap-3 rounded-lg border p-4 shadow-sm sm:grid-cols-2 lg:grid-cols-5"
      >
        <label className="flex flex-col gap-1 text-sm font-medium">
          Search
          <input
            type="search"
            name="q"
            defaultValue={filters.q}
            placeholder="Title or description"
            className="border-border bg-card text-card-foreground focus:ring-primary w-full rounded-md border px-3 py-2 font-normal shadow-sm focus:ring-2 focus:outline-none"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm font-medium">
          Course
          <select
            name="courseId"
            defaultValue={filters.courseId ?? ""}
            className="border-border bg-card text-card-foreground focus:ring-primary w-full rounded-md border px-3 py-2 font-normal shadow-sm focus:ring-2 focus:outline-none"
          >
            <option value="">All courses</option>
            {courses.map((course) => (
              <option key={course.id} value={course.id}>
                {course.name}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-sm font-medium">
          Status
          <select
            name="status"
            defaultValue={filters.status ?? ""}
            className="border-border bg-card text-card-foreground focus:ring-primary w-full rounded-md border px-3 py-2 font-normal shadow-sm focus:ring-2 focus:outline-none"
          >
            <option value="">All statuses</option>
            <option value="pending">Pending</option>
            <option value="in_progress">In progress</option>
            <option value="completed">Completed</option>
          </select>
        </label>
        <label className="flex flex-col gap-1 text-sm font-medium">
          Due date
          <input
            type="date"
            name="dueDate"
            defaultValue={filters.dueDate}
            className="border-border bg-card text-card-foreground focus:ring-primary w-full rounded-md border px-3 py-2 font-normal shadow-sm focus:ring-2 focus:outline-none"
          />
        </label>
        <div className="flex items-end gap-2">
          <input type="hidden" name="view" value={view} />
          <input
            type="hidden"
            name="limit"
            value={
              searchParams.get("limit") ?? DEFAULT_PAGINATION_LIMIT.toString()
            }
          />
          <button
            type="submit"
            className="bg-primary text-primary-foreground focus-visible:ring-ring rounded-md px-4 py-2 text-sm font-medium transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:outline-none"
          >
            Apply filters
          </button>
        </div>
      </form>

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

      {view === "list" ? list : table}
    </div>
  );
}
