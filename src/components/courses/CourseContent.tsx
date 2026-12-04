"use client";

import CourseList from "@/components/courses/CourseList";
import CourseTable from "@/components/courses/CourseTable";
import { SearchCourse } from "@/components/courses/SearchCourse";
import { ViewMode } from "@/components/ui/ViewMode";
import { Course } from "@/types/course.type";
import type { DisplayMode } from "@/types/display-mode.type";

type CourseContentProps = {
  courses: Course[];
  viewMode: DisplayMode;
};

export default function CourseContent({
  courses,
  viewMode,
}: CourseContentProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-3">
        <SearchCourse />
        <ViewMode viewMode={viewMode} />
      </div>
      {viewMode === "list" ? (
        <CourseList courses={courses} />
      ) : (
        <CourseTable courses={courses} />
      )}
    </div>
  );
}
