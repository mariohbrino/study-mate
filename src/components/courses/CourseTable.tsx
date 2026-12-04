"use client";

import Link from "next/link";

import { RemoveCourse } from "@/components/courses/RemoveCourse";
import { EditButton } from "@/components/ui/EditButton";
import type { Course } from "@/types/course.type";

type CourseTableProps = {
  courses: Course[];
};

export default function CourseTable({ courses }: CourseTableProps) {
  return (
    <div className="bg-card border-border min-h-80 overflow-x-auto rounded-lg border shadow-sm">
      <table className="w-full border-collapse text-left text-sm">
        <thead className="border-border bg-card border-b">
          <tr>
            <th className="text-foreground px-4 py-3 text-xs font-semibold tracking-wider uppercase">
              Title
            </th>
            <th className="text-foreground px-4 py-3 text-xs font-semibold tracking-wider uppercase">
              Created At
            </th>
            <th className="text-foreground px-4 py-3 text-xs font-semibold tracking-wider uppercase">
              Updated At
            </th>
            <th className="text-foreground px-4 py-3 text-xs font-semibold tracking-wider uppercase">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-border divide-y">
          {courses.length === 0 ? (
            <tr>
              <td
                className="text-muted-foreground px-4 py-6 text-center"
                colSpan={4}
              >
                No courses found.
              </td>
            </tr>
          ) : (
            courses.map((course) => (
              <tr
                className="hover:bg-accent/40 transition-colors"
                key={course.id}
              >
                <td className="px-4 py-3 font-medium">
                  <Link
                    className="hover:underline"
                    href={`/courses/${course.id}`}
                  >
                    {course.name}
                  </Link>
                </td>
                <td className="text-muted-foreground px-4 py-3 whitespace-nowrap">
                  {new Date(course.createdAt).toLocaleString()}
                </td>
                <td className="text-muted-foreground px-4 py-3 whitespace-nowrap">
                  {new Date(course.updatedAt).toLocaleString()}
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-row items-center">
                    <EditButton
                      link={`/courses/${course.id}/edit`}
                      label="Edit course"
                    />
                    <RemoveCourse id={course.id} />
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
