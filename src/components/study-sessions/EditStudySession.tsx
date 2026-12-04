"use client";

import { updateStudySession } from "@/actions/study-session.actions";
import StudySessionFormFields from "@/components/study-sessions/StudySessionFormFields";
import type { FormState } from "@/types/form-state.type";
import type {
  StudySession,
  StudySessionField,
} from "@/types/study-session.type";
import Link from "next/link";
import { useActionState } from "react";

const initialState: FormState<StudySessionField> = {};

export default function EditStudySessionForm({
  session,
  assignments,
}: {
  session: StudySession;
  assignments: { id: string; title: string }[];
}) {
  const [state, formAction, pending] = useActionState(
    (prevState: FormState<StudySessionField>, formData: FormData) =>
      updateStudySession(prevState, session.id, formData),
    initialState,
  );
  return (
    <form
      action={formAction}
      aria-busy={pending}
      noValidate
      className="border-border bg-card text-card-foreground flex w-full flex-col gap-6 rounded-xl border p-6 shadow-sm sm:p-8"
    >
      <header className="flex flex-col gap-1">
        <h2 className="text-lg font-semibold">Study session details</h2>
        <p className="text-muted-foreground text-sm">
          Update the schedule, subject, status, or linked assignment.
        </p>
      </header>
      <StudySessionFormFields
        state={state}
        assignments={assignments}
        session={session}
      />
      {state.message && (
        <p
          role="alert"
          aria-live="polite"
          className="rounded-md border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-300"
        >
          {state.message}
        </p>
      )}
      <div className="border-border flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:items-center sm:justify-end">
        <Link
          href={`/study-sessions/${session.id}`}
          className="border-border hover:bg-muted focus-visible:ring-ring flex items-center justify-center rounded-md border px-5 py-2 font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none"
        >
          Cancel
        </Link>
        <button
          type="submit"
          disabled={pending}
          className="bg-primary text-primary-foreground focus-visible:ring-ring rounded-md px-5 py-2 font-medium hover:opacity-90 focus-visible:ring-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60"
        >
          {pending ? "Saving..." : "Save changes"}
        </button>
      </div>
    </form>
  );
}
