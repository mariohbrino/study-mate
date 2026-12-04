"use client";

import Link from "next/link";
import { useActionState, useState } from "react";

import { storeAssignment, updateAssignment } from "@/actions/assignment.action";
import { FieldErrors } from "@/components/ui/FieldErrors";
import { CancelLink, SubmitButton } from "@/components/ui/FormButtons";
import type { Assignment, AssignmentField } from "@/types/assignment.type";
import type { Course } from "@/types/course.type";
import type { FormState } from "@/types/form-state.type";

const initialState: FormState<AssignmentField> = {};

const updateAssignmentWithId = (
  assignmentId: string,
  prevState: FormState<AssignmentField>,
  formData: FormData,
) => updateAssignment(prevState, assignmentId, formData);

type AssignmentFormProps = {
  courses: Course[];
  assignment?: Assignment;
};

export default function AssignmentForm({
  courses,
  assignment,
}: AssignmentFormProps) {
  const action = assignment
    ? updateAssignmentWithId.bind(null, assignment.id)
    : storeAssignment;
  const [state, formAction, pending] = useActionState(action, initialState);
  const [editedValues, setEditedValues] = useState<
    Partial<Record<AssignmentField, string>>
  >({});
  const getValue = (field: AssignmentField, initialValue?: string) =>
    editedValues[field] ?? state.values?.[field] ?? initialValue ?? "";

  return (
    <form
      action={formAction}
      aria-busy={pending}
      noValidate
      className="border-border bg-card text-card-foreground flex w-full flex-col gap-6 rounded-xl border p-6 shadow-sm sm:p-8"
    >
      <header className="flex flex-col gap-1">
        <h2 className="text-lg font-semibold">Assignment details</h2>
        <p className="text-muted-foreground text-sm">
          Add the details and course for this assignment.
        </p>
      </header>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="title" className="text-sm font-medium">
          Title
        </label>
        <input
          id="title"
          name="title"
          type="text"
          maxLength={255}
          value={getValue("title", assignment?.title)}
          onChange={(event) =>
            setEditedValues((values) => ({
              ...values,
              title: event.target.value,
            }))
          }
          aria-invalid={Boolean(state.errors?.title)}
          aria-describedby="title-errors"
          className="border-border bg-card text-card-foreground focus:ring-primary w-full rounded-md border px-3 py-2 shadow-sm transition focus:ring-2 focus:outline-none"
        />
        <FieldErrors id="title-errors" errors={state.errors?.title} />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="description" className="text-sm font-medium">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          rows={4}
          maxLength={255}
          value={getValue("description", assignment?.description)}
          onChange={(event) =>
            setEditedValues((values) => ({
              ...values,
              description: event.target.value,
            }))
          }
          aria-invalid={Boolean(state.errors?.description)}
          aria-describedby="description-errors"
          className="border-border bg-card text-card-foreground focus:ring-primary w-full resize-y rounded-md border px-3 py-2 shadow-sm transition focus:ring-2 focus:outline-none"
        />
        <FieldErrors
          id="description-errors"
          errors={state.errors?.description}
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="courseId" className="text-sm font-medium">
            Course
          </label>
          <select
            id="courseId"
            name="courseId"
            value={getValue("courseId", assignment?.courseId)}
            onChange={(event) =>
              setEditedValues((values) => ({
                ...values,
                courseId: event.target.value,
              }))
            }
            aria-invalid={Boolean(state.errors?.courseId)}
            aria-describedby="courseId-errors"
            className="border-border bg-card text-card-foreground focus:ring-primary w-full rounded-md border px-3 py-2 shadow-sm transition focus:ring-2 focus:outline-none"
          >
            <option value="">Select a course</option>
            {courses.map((course) => (
              <option key={course.id} value={course.id}>
                {course.name}
              </option>
            ))}
          </select>
          <FieldErrors id="courseId-errors" errors={state.errors?.courseId} />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="status" className="text-sm font-medium">
            Status
          </label>
          <select
            id="status"
            name="status"
            value={getValue("status", assignment?.status ?? "pending")}
            onChange={(event) =>
              setEditedValues((values) => ({
                ...values,
                status: event.target.value,
              }))
            }
            aria-invalid={Boolean(state.errors?.status)}
            aria-describedby="status-errors"
            className="border-border bg-card text-card-foreground focus:ring-primary w-full rounded-md border px-3 py-2 shadow-sm transition focus:ring-2 focus:outline-none"
          >
            <option value="pending">Pending</option>
            <option value="in_progress">In progress</option>
            <option value="completed">Completed</option>
          </select>
          <FieldErrors id="status-errors" errors={state.errors?.status} />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="dueAt" className="text-sm font-medium">
          Due date
        </label>
        <input
          id="dueAt"
          name="dueAt"
          type="date"
          value={getValue(
            "dueAt",
            assignment?.dueAt.toISOString().slice(0, 10),
          )}
          onChange={(event) =>
            setEditedValues((values) => ({
              ...values,
              dueAt: event.target.value,
            }))
          }
          aria-invalid={Boolean(state.errors?.dueAt)}
          aria-describedby="dueAt-errors"
          className="border-border bg-card text-card-foreground focus:ring-primary w-full rounded-md border px-3 py-2 shadow-sm transition focus:ring-2 focus:outline-none"
        />
        <FieldErrors id="dueAt-errors" errors={state.errors?.dueAt} />
      </div>

      {state.message && (
        <p
          role="alert"
          aria-live="polite"
          className="border-destructive bg-destructive/10 text-foreground rounded-md border px-3 py-2 text-sm"
        >
          {state.message}
        </p>
      )}

      <div className="border-border flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:items-center sm:justify-end">
        <CancelLink href="/assignments" />
        <SubmitButton disabled={pending || courses.length === 0}>
          {pending
            ? "Saving..."
            : assignment
              ? "Save changes"
              : "Create assignment"}
        </SubmitButton>
      </div>
      {courses.length === 0 && (
        <p className="text-muted-foreground text-sm">
          Create a{" "}
          <Link className="text-foreground underline" href="/courses/new">
            course
          </Link>{" "}
          before adding an assignment.
        </p>
      )}
    </form>
  );
}
