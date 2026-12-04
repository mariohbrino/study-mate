import { auth } from "@clerk/nextjs/server";
import type { Metadata } from "next";

import AssignmentForm from "@/components/assignments/AssignmentForm";
import { getAuthStudent } from "@/domains/student.domain";
import { createCourseModel } from "@/models/course.model";
import { database } from "@/services/database.service";

export const instant = false;
export const metadata: Metadata = {
  title: "Create Assignment",
};

export default async function NewAssignmentPage() {
  await auth.protect();
  const authStudent = await getAuthStudent();
  if (!authStudent) {
    throw new Error("Unable to load the authenticated student.");
  }

  const courses = await createCourseModel(database()).findByStudentId(
    authStudent.id,
  );

  return (
    <main className="bg-muted my-6 w-[min(100%-3rem,var(--container-5xl))] grow self-center rounded-2xl p-6 md:my-8">
      <div className="flex flex-col gap-6">
        <div className="mt-4 flex flex-col gap-1">
          <p className="text-muted-foreground text-sm font-medium tracking-wide uppercase">
            Create a new assignment
          </p>
          <h1 className="text-foreground text-2xl font-bold">
            Create Assignment
          </h1>
        </div>
        <AssignmentForm courses={courses} />
      </div>
    </main>
  );
}
