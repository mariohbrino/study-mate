import { auth } from "@clerk/nextjs/server";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import CreateStudySessionForm from "@/components/study-sessions/CreateStudySession";
import { getAuthStudent } from "@/domains/student.domain";
import { createAssignmentModel } from "@/models/assignment.model";
import { database } from "@/services/database.service";

export const metadata: Metadata = { title: "Create Study Session" };

export default async function NewStudySessionPage() {
  await auth.protect();
  const student = await getAuthStudent();
  if (!student) notFound();
  const assignments = await createAssignmentModel(database()).getSafe(
    student.id,
  );
  return (
    <main className="bg-muted my-6 w-[min(100%-3rem,var(--container-5xl))] grow self-center rounded-2xl p-6 md:my-8">
      <div className="flex flex-col gap-6">
        <div className="mt-4 flex flex-col gap-1">
          <p className="text-muted-foreground text-sm font-medium tracking-wide uppercase">
            Plan your time
          </p>
          <h1 className="text-foreground text-2xl font-bold">
            Create Study Session
          </h1>
        </div>
        <CreateStudySessionForm
          assignments={assignments.map(({ id, title }) => ({ id, title }))}
        />
      </div>
    </main>
  );
}
