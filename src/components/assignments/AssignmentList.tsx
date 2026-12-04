import Link from "next/link";

import { RemoveAssignment } from "@/components/assignments/RemoveAssignment";
import { EditButton } from "@/components/ui/EditButton";
import type { Assignment, AssignmentStatus } from "@/types/assignment.type";
import { formatCalendarDate } from "@/utils/data-format.util";

type AssignmentItem = Assignment & { courseName: string };

const statusLabels: Record<AssignmentStatus, string> = {
  pending: "Pending",
  in_progress: "In progress",
  completed: "Completed",
};

export default function AssignmentList({
  assignments,
}: {
  assignments: AssignmentItem[];
}) {
  if (assignments.length === 0) {
    return (
      <p className="text-muted-foreground border-border rounded-lg border border-dashed p-8 text-center text-sm">
        No assignments found.
      </p>
    );
  }

  return (
    <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {assignments.map((assignment) => (
        <li
          key={assignment.id}
          className="bg-card group border-border hover:border-primary/60 flex h-full flex-col overflow-hidden rounded-lg border shadow-sm transition-shadow hover:shadow-md"
        >
          <section className="flex grow flex-col gap-2 p-4">
            <div className="flex items-start justify-between gap-3">
              <h2 className="group-hover:text-primary line-clamp-2 text-lg font-semibold wrap-break-word">
                <Link
                  className="focus-visible:ring-primary rounded-sm focus-visible:ring-2 focus-visible:outline-none"
                  href={`/assignments/${assignment.id}`}
                >
                  {assignment.title}
                </Link>
              </h2>
              <span className="bg-muted text-muted-foreground shrink-0 rounded-full px-2.5 py-1 text-xs font-medium">
                {statusLabels[assignment.status]}
              </span>
            </div>
            <p className="text-muted-foreground line-clamp-3 text-sm wrap-break-word">
              {assignment.description}
            </p>
            <p className="text-sm font-medium">{assignment.courseName}</p>
            <p className="text-muted-foreground text-sm">
              Due{" "}
              <time dateTime={assignment.dueAt.toISOString()}>
                {formatCalendarDate(
                  assignment.dueAt.toISOString().slice(0, 10),
                )}
              </time>
            </p>
          </section>
          <footer className="border-border bg-muted/30 flex items-center justify-between gap-4 border-t px-4 py-3">
            <Link
              className="text-primary focus-visible:ring-primary rounded-sm text-sm font-medium hover:underline focus-visible:ring-2 focus-visible:outline-none"
              href={`/assignments/${assignment.id}`}
            >
              View assignment <span aria-hidden="true">&rarr;</span>
            </Link>
            <div className="flex items-center gap-1">
              <EditButton
                link={`/assignments/${assignment.id}/edit`}
                label="Edit assignment"
              />
              <RemoveAssignment id={assignment.id} />
            </div>
          </footer>
        </li>
      ))}
    </ul>
  );
}
