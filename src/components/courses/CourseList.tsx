import Link from "next/link";

import { RemoveCourse } from "@/components/courses/RemoveCourse";
import { EditButton } from "@/components/ui/EditButton";
import { Course } from "@/types/course.type";
import { formatDate } from "@/utils/data-format.util";

export default function CourseList({
  courses,
  actions = true,
}: {
  courses: Course[];
  actions?: boolean;
}) {
  if (courses.length === 0) {
    return (
      <p className="text-muted-foreground border-border rounded-lg border border-dashed p-8 text-center text-sm">
        No courses yet.
      </p>
    );
  }

  return (
    <div className="min-h-80">
      <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {courses.map((course) => (
          <li
            key={course.id}
            className="bg-card group focus-visible:ring-primary border-border hover:border-primary/60 flex h-full flex-col overflow-hidden rounded-lg border shadow-sm transition-shadow hover:shadow-md focus-visible:ring-2 focus-visible:outline-none"
          >
            <section className="flex grow flex-col gap-1 p-4">
              <h2 className="group-hover:text-primary line-clamp-2 text-lg font-semibold wrap-break-word">
                {course.name}
              </h2>
              <p className="text-muted-foreground text-sm">
                Created{" "}
                <time dateTime={new Date(course.createdAt).toISOString()}>
                  {formatDate(course.createdAt)}
                </time>
              </p>
            </section>
            <footer className="border-border bg-muted/30 flex flex-row items-center justify-between gap-4 border-t px-4 py-3">
              <Link
                className="text-primary focus-visible:ring-primary rounded-sm text-sm font-medium hover:underline focus-visible:ring-2 focus-visible:outline-none"
                href={`/courses/${course.id}`}
              >
                View course <span aria-hidden="true">&rarr;</span>
              </Link>
              {actions ? (
                <div className="flex flex-row items-center">
                  <EditButton
                    link={`/courses/${course.id}/edit`}
                    label="Edit course"
                  />
                  <RemoveCourse id={course.id} />
                </div>
              ) : null}
            </footer>
          </li>
        ))}
      </ul>
    </div>
  );
}
