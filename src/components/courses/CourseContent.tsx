"use client";

import { clsx } from "clsx";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

import CourseList from "@/components/courses/CourseList";
import CourseTable from "@/components/courses/CourseTable";

import { Course } from "@/types/course.type";
import { ListIcon, type LucideIcon, TableIcon } from "lucide-react";
import { SearchCourse } from "./SearchCourse";

type CourseView = "table" | "list";

const VIEW_OPTIONS: { value: CourseView; label: string; Icon: LucideIcon }[] = [
  { value: "list", label: "Card view", Icon: ListIcon },
  { value: "table", label: "Table view", Icon: TableIcon },
];

export default function CourseContent({ courses }: { courses: Course[] }) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const viewParam = searchParams.get("view");
  const [view, setView] = useState<CourseView>(
    viewParam === "table" ? "table" : "list",
  );

  const handleViewChange = (value: CourseView) => {
    setView(value);
    const params = new URLSearchParams(searchParams.toString());
    params.set("view", value);
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-4">
        <SearchCourse></SearchCourse>
        <div
          aria-label="Course layout"
          className="bg-card border-border flex gap-1 self-end rounded-lg border p-1 shadow-sm"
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
                <Icon aria-hidden="true" className="h-5 w-5" />
              </button>
            );
          })}
        </div>
      </div>
      {view === "list" ? (
        <CourseList courses={courses} />
      ) : (
        <CourseTable courses={courses} />
      )}
    </div>
  );
}
