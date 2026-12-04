import { auth } from "@clerk/nextjs/server";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import AssignmentForm from "@/components/assignments/AssignmentForm";
import { getAuthStudent } from "@/domains/student.domain";
import { createAssignmentModel } from "@/models/assignment.model";
import { createCourseModel } from "@/models/course.model";
import { assignmentIdSchema } from "@/schemas/assignment.schema";
import { database } from "@/services/database.service";

export const metadata: Metadata = {
  title: "Edit Assignment",
};

export default async function EditAssignmentPage({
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

  const courses = await createCourseModel(database()).findByStudentId(
    authStudent.id,
  );

  return (
    <main className="bg-muted my-6 w-[min(100%-3rem,var(--container-5xl))] grow self-center rounded-2xl p-6 md:my-8">
      <div className="flex flex-col gap-6">
        <div className="mt-4 flex flex-col gap-1">
          <p className="text-muted-foreground text-sm font-medium tracking-wide uppercase">
            Assignment details
          </p>
          <h1 className="text-foreground text-2xl font-bold">
            Edit Assignment
          </h1>
        </div>
        <AssignmentForm assignment={assignment} courses={courses} />
      </div>
    </main>
  );
}
