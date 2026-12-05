"use client";

import { storeStudySession } from "@/actions/study-session.actions";
import StudySessionFormFields from "@/components/study-sessions/StudySessionFormFields";
import { CancelLink, SubmitButton } from "@/components/ui/FormButtons";
import type { FormState } from "@/types/form-state.type";
import type { StudySessionField } from "@/types/study-session.type";
import { useActionState } from "react";

const initialState: FormState<StudySessionField> = {};

export default function CreateStudySessionForm({
  assignments,
}: {
  assignments: { id: string; title: string }[];
}) {
  const [state, formAction, pending] = useActionState(
    storeStudySession,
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
          Plan a focused study session and optionally connect it to an
          assignment.
        </p>
      </header>
      <StudySessionFormFields state={state} assignments={assignments} />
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
        <CancelLink href="/study-sessions" />
        <SubmitButton disabled={pending}>
          {pending ? "Creating..." : "Create study session"}
        </SubmitButton>
      </div>
    </form>
  );
}
