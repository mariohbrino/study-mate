import RemoveStudySession from "@/components/study-sessions/RemoveStudySession";
import { EditButton } from "@/components/ui/EditButton";
import type { StudySession } from "@/types/study-session.type";
import { formatDate } from "@/utils/data-format.util";
import Link from "next/link";

const statusLabel = {
  pending: "Pending",
  in_progress: "In progress",
  completed: "Completed",
} as const;

export default function StudySessionList({
  sessions,
}: {
  sessions: StudySession[];
}) {
  if (!sessions.length)
    return (
      <p className="text-muted-foreground border-border rounded-lg border border-dashed p-8 text-center text-sm">
        No study sessions found.
      </p>
    );
  return (
    <ul className="grid min-h-80 grid-cols-1 content-start gap-4 md:grid-cols-2 lg:grid-cols-3">
      {sessions.map((session) => (
        <li
          key={session.id}
          className="bg-card border-border flex h-full flex-col overflow-hidden rounded-lg border shadow-sm transition-shadow hover:shadow-md"
        >
          <section className="flex grow flex-col gap-2 p-4">
            <div className="flex items-start justify-between gap-2">
              <h2 className="line-clamp-2 text-lg font-semibold wrap-break-word">
                {session.title}
              </h2>
              <span className="bg-muted text-muted-foreground shrink-0 rounded-full px-2 py-1 text-xs">
                {statusLabel[session.status]}
              </span>
            </div>
            <p className="text-muted-foreground text-sm">{session.subject}</p>
            <dl className="mt-2 grid grid-cols-2 justify-items-start gap-3 text-sm">
              <div>
                <dt className="text-muted-foreground">Scheduled</dt>
                <dd>{formatDate(session.scheduledAt)}</dd>
              </div>
              <div className="justify-self-end">
                <dt className="text-muted-foreground">Duration</dt>
                <dd>{session.durationMinutes} min</dd>
              </div>
            </dl>
          </section>
          <footer className="border-border bg-muted/30 flex items-center justify-between gap-3 border-t px-4 py-3">
            <Link
              className="text-primary text-sm font-medium hover:underline"
              href={`/study-sessions/${session.id}`}
            >
              View session <span aria-hidden="true">→</span>
            </Link>
            <div className="flex items-center">
              <EditButton
                link={`/study-sessions/${session.id}/edit`}
                label="Edit study session"
              />
              <RemoveStudySession id={session.id} />
            </div>
          </footer>
        </li>
      ))}
    </ul>
  );
}
