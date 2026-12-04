import { FieldErrors } from "@/components/ui/FieldErrors";
import type { FormState } from "@/types/form-state.type";
import type {
  StudySession,
  StudySessionField,
  StudySessionStatus,
} from "@/types/study-session.type";

type AssignmentOption = { id: string; title: string };
type Props = {
  state: FormState<StudySessionField>;
  assignments: AssignmentOption[];
  session?: StudySession;
};

const statuses: { value: StudySessionStatus; label: string }[] = [
  { value: "pending", label: "Pending" },
  { value: "in_progress", label: "In progress" },
  { value: "completed", label: "Completed" },
];

const toLocalDateTime = (value?: Date | string) => {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return new Date(date.getTime() - date.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 16);
};

export default function StudySessionFormFields({
  state,
  assignments,
  session,
}: Props) {
  const values = state.values;
  const inputClass =
    "border-border bg-card text-card-foreground focus:ring-primary w-full rounded-md border px-3 py-2 shadow-sm transition focus:ring-2 focus:outline-none";
  const labelClass = "text-sm font-medium";
  return (
    <>
      <div className="flex flex-col gap-1.5">
        <label className={labelClass} htmlFor="title">
          Title
        </label>
        <input
          id="title"
          name="title"
          required
          maxLength={200}
          className={inputClass}
          placeholder="e.g. Review database concepts"
          defaultValue={values?.title ?? session?.title ?? ""}
        />
        <FieldErrors id="title-errors" errors={state.errors?.title} />
      </div>
      <div className="flex flex-col gap-1.5">
        <label className={labelClass} htmlFor="subject">
          Subject
        </label>
        <input
          id="subject"
          name="subject"
          required
          maxLength={120}
          className={inputClass}
          placeholder="e.g. Web Development"
          defaultValue={values?.subject ?? session?.subject ?? ""}
        />
        <FieldErrors id="subject-errors" errors={state.errors?.subject} />
      </div>
      <div className="flex flex-col gap-1.5">
        <label className={labelClass} htmlFor="status">
          Status
        </label>
        <select
          id="status"
          name="status"
          required
          className={inputClass}
          defaultValue={values?.status ?? session?.status ?? "pending"}
        >
          {statuses.map((status) => (
            <option key={status.value} value={status.value}>
              {status.label}
            </option>
          ))}
        </select>
        <FieldErrors id="status-errors" errors={state.errors?.status} />
      </div>
      <div className="flex flex-col gap-1.5">
        <label className={labelClass} htmlFor="assignmentId">
          Related assignment (optional)
        </label>
        <select
          id="assignmentId"
          name="assignmentId"
          className={inputClass}
          defaultValue={values?.assignmentId ?? session?.assignmentId ?? ""}
        >
          <option value="">No assignment</option>
          {assignments.map((assignment) => (
            <option key={assignment.id} value={assignment.id}>
              {assignment.title}
            </option>
          ))}
        </select>
        <FieldErrors
          id="assignmentId-errors"
          errors={state.errors?.assignmentId}
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <label className={labelClass} htmlFor="scheduledAt">
          Scheduled date and time
        </label>
        <input
          id="scheduledAt"
          name="scheduledAt"
          type="datetime-local"
          required
          className={inputClass}
          defaultValue={
            values?.scheduledAt ?? toLocalDateTime(session?.scheduledAt)
          }
        />
        <FieldErrors
          id="scheduledAt-errors"
          errors={state.errors?.scheduledAt}
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <label className={labelClass} htmlFor="durationMinutes">
          Duration (minutes)
        </label>
        <input
          id="durationMinutes"
          name="durationMinutes"
          type="number"
          min={1}
          max={999}
          required
          className={inputClass}
          placeholder="e.g. 45"
          defaultValue={
            values?.durationMinutes ?? session?.durationMinutes ?? ""
          }
        />
        <FieldErrors
          id="durationMinutes-errors"
          errors={state.errors?.durationMinutes}
        />
      </div>
    </>
  );
}
