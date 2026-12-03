import EditStudySessionForm from "@/components/study-sessions/EditStudySession";
import { getAuthStudent } from "@/domains/student.domain";
import { createAssignmentModel } from "@/models/assignment.model";
import { createStudySessionModel } from "@/models/study-session.model";
import { studySessionSearchParamsSchema } from "@/schemas/study-session.schema";
import { database } from "@/services/database.service";
import { auth } from "@clerk/nextjs/server";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const metadata: Metadata = { title: "Edit Study Session" };
type Props = { params: Promise<{ id: string }> };

export default async function EditStudySessionPage({ params }: Props) {
  await auth.protect();
  const validated = studySessionSearchParamsSchema.safeParse(await params);
  if (!validated.success) notFound();
  const student = await getAuthStudent();
  if (!student) notFound();
  const db = database();
  const [session, assignments] = await Promise.all([
    createStudySessionModel(db).findById(validated.data.id, student.id),
    createAssignmentModel(db).getSafe(student.id),
  ]);
  if (!session) notFound();
  return (
    <main className="bg-muted my-6 w-[min(100%-3rem,var(--container-5xl))] grow self-center rounded-2xl p-6 md:my-8">
      <div className="flex flex-col gap-6">
        <div className="mt-4 flex flex-col gap-1">
          <p className="text-muted-foreground text-sm font-medium tracking-wide uppercase">
            Study Session Details
          </p>
          <h1 className="text-foreground text-2xl font-bold">
            Edit Study Session
          </h1>
        </div>
        <EditStudySessionForm
          session={session}
          assignments={assignments.map(({ id, title }) => ({ id, title }))}
        />
      </div>
    </main>
  );
}
