import RemoveStudySession from "@/components/study-sessions/RemoveStudySession";
import { EditButton } from "@/components/ui/EditButton";
import { getAuthStudent } from "@/domains/student.domain";
import { createStudySessionModel } from "@/models/study-session.model";
import { studySessionSearchParamsSchema } from "@/schemas/study-session.schema";
import { database } from "@/services/database.service";
import { formatDate } from "@/utils/data-format.util";
import { auth } from "@clerk/nextjs/server";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

export const metadata: Metadata = { title: "Study Session Details" };
type Props = { params: Promise<{ id: string }> };
const statusLabels = {
  pending: "Pending",
  in_progress: "In progress",
  completed: "Completed",
} as const;

export default async function StudySessionDetailsPage({ params }: Props) {
  await auth.protect();
  const validated = studySessionSearchParamsSchema.safeParse(await params);
  if (!validated.success) notFound();
  const student = await getAuthStudent();
  if (!student) notFound();
  const session = await createStudySessionModel(database()).findById(
    validated.data.id,
    student.id,
  );
  if (!session) notFound();

  const details = [
    { label: "Subject", value: session.subject },
    { label: "Status", value: statusLabels[session.status] },
    {
      label: "Scheduled",
      value: formatDate(session.scheduledAt),
      dateTime: new Date(session.scheduledAt).toISOString(),
    },
    { label: "Duration", value: `${session.durationMinutes} minutes` },
    {
      label: "Created",
      value: formatDate(session.createdAt),
      dateTime: new Date(session.createdAt).toISOString(),
    },
    {
      label: "Last updated",
      value: formatDate(session.updatedAt),
      dateTime: new Date(session.updatedAt).toISOString(),
    },
  ];

  return (
    <main className="bg-muted my-6 w-[min(100%-3rem,var(--container-5xl))] grow self-center rounded-2xl p-6 md:my-8">
      <header className="mt-4 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-muted-foreground text-sm font-medium tracking-wide uppercase">
            Study Session Details
          </p>
          <h1 className="text-3xl font-bold wrap-break-word">
            {session.title}
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <EditButton
            link={`/study-sessions/${session.id}/edit`}
            label="Edit study session"
          />
          <RemoveStudySession id={session.id} />
        </div>
      </header>
      <section
        aria-label="Study session information"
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
          {session.assignmentId && (
            <div className="flex flex-col gap-1">
              <dt className="text-muted-foreground text-sm font-medium">
                Assignment
              </dt>
              <dd>
                <Link
                  className="text-primary hover:underline"
                  href={`/assignments/${session.assignmentId}`}
                >
                  View related assignment
                </Link>
              </dd>
            </div>
          )}
        </dl>
      </section>
    </main>
  );
}
