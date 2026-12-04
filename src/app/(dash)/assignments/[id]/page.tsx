import { auth } from "@clerk/nextjs/server";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { RemoveAssignment } from "@/components/assignments/RemoveAssignment";
import { EditButton } from "@/components/ui/EditButton";
import { getAuthStudent } from "@/domains/student.domain";
import { createAssignmentModel } from "@/models/assignment.model";
import { createCourseModel } from "@/models/course.model";
import { assignmentIdSchema } from "@/schemas/assignment.schema";
import { database } from "@/services/database.service";
import { formatCalendarDate, formatDate } from "@/utils/data-format.util";

export const metadata: Metadata = {
  title: "Assignment Details",
};

export default async function AssignmentDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await auth.protect();
  const authStudent = await getAuthStudent();
  if (!authStudent) {
    throw new Error("Unable to load the authenticated student.");
  }

  const validatedId = assignmentIdSchema.safeParse(await params);
  if (!validatedId.success) {
    notFound();
  }

  const assignment = await createAssignmentModel(database()).findById(
    validatedId.data.id,
    authStudent.id,
  );
  if (!assignment) {
    notFound();
  }

  const course = await createCourseModel(database()).findById(
    assignment.courseId,
    authStudent.id,
  );
  if (!course) {
    notFound();
  }

  const details = [
    { label: "Description", value: assignment.description },
    {
      label: "Course",
      value: (
        <Link
          href={`/courses/${course.id}`}
          className="text-primary hover:underline"
        >
          {course.name}
        </Link>
      ),
    },
    { label: "Status", value: assignment.status.replace("_", " ") },
    {
      label: "Due date",
      value: formatCalendarDate(assignment.dueAt.toISOString().slice(0, 10)),
      dateTime: assignment.dueAt.toISOString(),
    },
    {
      label: "Created",
      value: formatDate(assignment.createdAt),
      dateTime: assignment.createdAt.toISOString(),
    },
    {
      label: "Last updated",
      value: formatDate(assignment.updatedAt),
      dateTime: assignment.updatedAt.toISOString(),
    },
  ];

  return (
    <main className="bg-muted my-6 w-[min(100%-3rem,var(--container-5xl))] grow self-center rounded-2xl p-6 md:my-8">
      <header className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <p className="text-muted-foreground text-sm font-medium tracking-wide uppercase">
            Assignment details
          </p>
          <h1 className="text-3xl font-bold wrap-break-word">
            {assignment.title}
          </h1>
        </div>
        <div className="flex items-center">
          <EditButton
            link={`/assignments/${assignment.id}/edit`}
            label="Edit assignment"
          />
          <RemoveAssignment id={assignment.id} />
        </div>
      </header>
      <section
        aria-label="Assignment information"
        className="bg-card border-border mt-8 rounded-lg border p-6 shadow-sm"
      >
        <dl className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {details.map(({ label, value, dateTime }) => (
            <div className="flex flex-col gap-1" key={label}>
              <dt className="text-muted-foreground text-sm font-medium">
                {label}
              </dt>
              <dd className="text-base wrap-break-word">
                {dateTime ? <time dateTime={dateTime}>{value}</time> : value}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </main>
  );
}
