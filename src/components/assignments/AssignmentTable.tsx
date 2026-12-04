import Link from "next/link";

import { RemoveAssignment } from "@/components/assignments/RemoveAssignment";
import { EditButton } from "@/components/ui/EditButton";
import type { Assignment } from "@/types/assignment.type";
import { formatCalendarDate } from "@/utils/data-format.util";

type AssignmentItem = Assignment & { courseName: string };

export default function AssignmentTable({
  assignments,
}: {
  assignments: AssignmentItem[];
}) {
  return (
    <div className="bg-card border-border overflow-x-auto rounded-lg border shadow-sm">
      <table className="w-full border-collapse text-left text-sm">
        <thead className="border-border bg-card border-b">
          <tr>
            {["Title", "Course", "Status", "Due date", "Actions"].map(
              (heading) => (
                <th
                  className="text-foreground px-4 py-3 text-xs font-semibold tracking-wider uppercase"
                  key={heading}
                  scope="col"
                >
                  {heading}
                </th>
              ),
            )}
          </tr>
        </thead>
        <tbody className="divide-border divide-y">
          {assignments.length === 0 ? (
            <tr>
              <td
                className="text-muted-foreground px-4 py-6 text-center"
                colSpan={5}
              >
                No assignments found.
              </td>
            </tr>
          ) : (
            assignments.map((assignment) => (
              <tr
                className="hover:bg-accent/40 transition-colors"
                key={assignment.id}
              >
                <td className="px-4 py-3 font-medium">
                  <Link
                    className="hover:underline"
                    href={`/assignments/${assignment.id}`}
                  >
                    {assignment.title}
                  </Link>
                </td>
                <td className="px-4 py-3">{assignment.courseName}</td>
                <td className="px-4 py-3">
                  {assignment.status.replace("_", " ")}
                </td>
                <td className="text-muted-foreground px-4 py-3 whitespace-nowrap">
                  {formatCalendarDate(
                    assignment.dueAt.toISOString().slice(0, 10),
                  )}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1">
                    <EditButton
                      link={`/assignments/${assignment.id}/edit`}
                      label="Edit assignment"
                    />
                    <RemoveAssignment id={assignment.id} />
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
