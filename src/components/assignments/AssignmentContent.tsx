"use client";

import type { ReactNode } from "react";

import { AssignmentFilter } from "@/components/assignments/AssignmentFilter";
import { ViewMode } from "@/components/ui/ViewMode";
import type { AssignmentStatus } from "@/types/assignment.type";
import type { Course } from "@/types/course.type";
import type { DisplayMode } from "@/types/display-mode.type";

type AssignmentContentProps = {
  list: ReactNode;
  table: ReactNode;
  courses: Course[];
  viewMode: DisplayMode;
  filters: {
    q: string;
    courseId?: string;
    status?: AssignmentStatus;
    dueDate?: string;
  };
};

export default function AssignmentContent({
  list,
  table,
  courses,
  viewMode,
  filters,
}: AssignmentContentProps) {
  return (
    <div className="flex flex-col gap-4">
      <AssignmentFilter
        courses={courses}
        filters={{ ...filters, view: viewMode }}
      />
      <ViewMode viewMode={viewMode} />
      {viewMode === "list" ? list : table}
    </div>
  );
}
