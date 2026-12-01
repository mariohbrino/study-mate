import Link from "next/link";

import { Course } from "@/types/course.type";
import { formatDate } from "@/utils/data-format.util";

export default function CourseList({ courses }: { courses: Course[] }) {
  if (courses.length === 0) {
    return (
      <p className="text-muted-foreground border-border rounded-lg border border-dashed p-8 text-center text-sm">
        No courses yet.
      </p>
    );
  }

  return (
    <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {courses.map((course) => (
        <li key={course.id}>
          <Link
            className="bg-card group focus-visible:ring-primary border-border hover:border-primary/60 flex h-full flex-col gap-3 rounded-lg border p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus-visible:ring-2 focus-visible:outline-none"
            href={`/courses/${course.id}`}
          >
            <section className="flex grow flex-col gap-1">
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
            <span className="text-primary text-sm font-medium group-hover:underline">
              View course <span aria-hidden="true">&rarr;</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
