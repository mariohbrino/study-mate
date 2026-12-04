"use client";

import { useActionState } from "react";

import { storeCourse } from "@/actions/course.action";
import { Field } from "@/components/ui/Field";
import { CancelLink, SubmitButton } from "@/components/ui/FormButtons";
import type { CourseField } from "@/types/course.type";
import type { FormState } from "@/types/form-state.type";

const initialState: FormState<CourseField> = {};

export const CreateCourseForm = () => {
  const [state, formAction, pending] = useActionState(
    storeCourse,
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
        <h2 className="text-lg font-semibold">Course details</h2>
        <p className="text-muted-foreground text-sm">
          Give your course a name so you can start organizing assignments and
          deadlines.
        </p>
      </header>

      <Field
        state={state}
        placeholder="e.g. Web Frontend Development"
        field="name"
        title="Course Name"
      />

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
        <CancelLink href="/courses" />
        <SubmitButton disabled={pending}>
          <span aria-label="submit-label">Create Course</span>
          {pending && (
            <svg
              aria-label="Loading"
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-loader preview-icon animate-spin [animation-duration:2s]"
            >
              <path d="M12 2v4" />
              <path d="m16.2 7.8 2.9-2.9" />
              <path d="M18 12h4" />
              <path d="m16.2 16.2 2.9 2.9" />
              <path d="M12 18v4" />
              <path d="m4.9 19.1 2.9-2.9" />
              <path d="M2 12h4" />
              <path d="m4.9 4.9 2.9 2.9" />
            </svg>
          )}
        </SubmitButton>
      </div>
    </form>
  );
};
