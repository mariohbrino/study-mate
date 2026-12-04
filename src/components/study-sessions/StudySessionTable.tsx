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

export default function StudySessionTable({
  sessions,
}: {
  sessions: StudySession[];
}) {
  return (
    <div className="bg-card border-border min-h-80 overflow-x-auto rounded-lg border shadow-sm">
      <table className="w-full border-collapse text-left text-sm">
        <thead className="border-border bg-card border-b">
          <tr>
            <th className="px-4 py-3 text-xs font-semibold uppercase">Title</th>
            <th className="px-4 py-3 text-xs font-semibold uppercase">
              Subject
            </th>
            <th className="px-4 py-3 text-xs font-semibold uppercase">
              Status
            </th>
            <th className="px-4 py-3 text-xs font-semibold uppercase">
              Scheduled
            </th>
            <th className="px-4 py-3 text-xs font-semibold uppercase">
              Duration
            </th>
            <th className="px-4 py-3 text-xs font-semibold uppercase">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-border divide-y">
          {!sessions.length ? (
            <tr>
              <td
                className="text-muted-foreground px-4 py-6 text-center"
                colSpan={6}
              >
                No study sessions found.
              </td>
            </tr>
          ) : (
            sessions.map((session) => (
              <tr
                className="hover:bg-accent/40 transition-colors"
                key={session.id}
              >
                <td className="px-4 py-3 font-medium">
                  <Link
                    className="hover:underline"
                    href={`/study-sessions/${session.id}`}
                  >
                    {session.title}
                  </Link>
                </td>
                <td className="px-4 py-3">{session.subject}</td>
                <td className="px-4 py-3">{statusLabel[session.status]}</td>
                <td className="text-muted-foreground px-4 py-3 whitespace-nowrap">
                  {formatDate(session.scheduledAt)}
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  {session.durationMinutes} min
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center">
                    <EditButton
                      link={`/study-sessions/${session.id}/edit`}
                      label="Edit study session"
                    />
                    <RemoveStudySession id={session.id} />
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
