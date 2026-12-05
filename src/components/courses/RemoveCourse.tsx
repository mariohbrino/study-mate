"use client";

import { LoaderIcon, Trash2Icon, XIcon } from "lucide-react";
import { useActionState, useState } from "react";

import { removeCourse } from "@/actions/course.action";
import type { RemoveState } from "@/types/remove-state.type";

const initialState: RemoveState = {};

const removeAction = async (id: string) => {
  try {
    await removeCourse(id);
    return initialState;
  } catch {
    return {
      error:
        "Failed to remove the course, it may have an assignment associated with it. Please try again later.",
    };
  }
};

export const RemoveCourse = ({ id }: { id: string }) => {
  const [state, formAction, pending] = useActionState<RemoveState>(
    () => removeAction(id),
    initialState,
  );

  const [dismissed, setDismissed] = useState(false);

  const showError = Boolean(state?.error) && !dismissed;

  return (
    <form
      action={formAction}
      onSubmit={() => setDismissed(false)}
      className="relative flex flex-col items-end gap-2"
    >
      <button
        aria-label="Remove course"
        type="submit"
        className="bg-destructive text-destructive-foreground flex cursor-pointer flex-row items-center gap-2 rounded-r-2xl px-4 py-2 text-sm font-medium hover:brightness-90 disabled:cursor-not-allowed disabled:opacity-50 dark:hover:brightness-110"
        disabled={pending}
      >
        <Trash2Icon aria-hidden="true" className="size-4" />
        {pending && (
          <LoaderIcon aria-hidden="true" className="size-4 animate-spin" />
        )}
      </button>
      {state?.error && !pending && showError && (
        <div
          role="alert"
          className="bg-foreground text-background absolute right-0 bottom-full z-50 mb-2 flex w-max max-w-72 items-start gap-3 rounded-md px-3 py-2 text-sm shadow-lg"
        >
          <p className="flex-1">{state.error}</p>

          <button
            type="button"
            aria-label="Dismiss error"
            onClick={() => setDismissed(true)}
            className="shrink-0 rounded-sm opacity-80 hover:opacity-100"
          >
            <XIcon aria-hidden="true" className="size-4" />
          </button>
        </div>
      )}
    </form>
  );
};
