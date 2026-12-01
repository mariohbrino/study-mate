"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef } from "react";

import { updateCourse } from "@/actions/course.action";
import { Field } from "@/components/ui/Field";
import type { Course, CourseField } from "@/types/course.type";
import type { FormState } from "@/types/form-state.type";

const initialState: FormState<CourseField> = {};

export const EditCourseForm = ({ course }: { course: Course }) => {
  const formRef = useRef<HTMLFormElement>(null);
  const [state, formAction, pending] = useActionState(
    (state: FormState<CourseField>, formData: FormData) =>
      updateCourse(state, course.id, formData),
    initialState,
  );

  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    for (const field of ["name"] as const) {
      const input = form.elements.namedItem(field);
      const value = course[field];
      if (
        (input instanceof HTMLInputElement ||
          input instanceof HTMLTextAreaElement) &&
        typeof value === "string"
      ) {
        input.defaultValue = value;
        input.value = value;
      }
    }
  }, [course]);

  return (
    <form
      ref={formRef}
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
          className="rounded-md border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-300"
        >
          {state.message}
        </p>
      )}

      <div className="border-border flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:items-center sm:justify-end">
        <Link
          href="/courses"
          className="border-border hover:bg-muted focus-visible:ring-ring flex items-center justify-center rounded-md border px-5 py-2 font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none"
        >
          Cancel
        </Link>
        <button
          type="submit"
          disabled={pending}
          className="bg-primary text-primary-foreground focus-visible:ring-ring flex items-center justify-center gap-2 rounded-md px-5 py-2 font-medium transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60"
        >
          <span aria-label="submit-label">Update Course</span>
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
        </button>
      </div>
    </form>
  );
};
