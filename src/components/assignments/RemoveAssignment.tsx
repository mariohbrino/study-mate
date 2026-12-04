"use client";

import { LoaderIcon, Trash2 } from "lucide-react";
import { useActionState, useState } from "react";

import { removeAssignment } from "@/actions/assignment.action";
import type { RemoveState } from "@/types/remove-state.type";

const initialState: RemoveState = {};

const removeAssignmentAction = (
  assignmentId: string,
  prevState: RemoveState,
  formData: FormData,
) => {
  void prevState;
  void formData;
  return removeAssignment(assignmentId);
};

export function RemoveAssignment({ id }: { id: string }) {
  const [state, formAction, pending] = useActionState(
    removeAssignmentAction.bind(null, id),
    initialState,
  );

  const [dismissed, setDismissed] = useState(false);

  const showError = Boolean(state?.error) && !dismissed;

  return (
    <form
      action={formAction}
      onSubmit={() => setDismissed(false)}
      className="flex flex-col items-end gap-1"
    >
      <button
        aria-label="Remove assignment"
        type="submit"
        disabled={pending}
        className="bg-destructive text-destructive-foreground flex cursor-pointer flex-row items-center gap-2 rounded-r-2xl px-4 py-2 text-sm font-medium hover:brightness-90 disabled:cursor-not-allowed disabled:opacity-50 dark:hover:brightness-110"
      >
        <Trash2 aria-hidden="true" className="size-4" />
        {pending && (
          <LoaderIcon aria-hidden="true" className="size-4 animate-spin" />
        )}
      </button>
      {state.message && (
        <p role="alert" className="text-destructive max-w-48 text-xs">
          {state.message}
        </p>
      )}
      {state.error && !pending && showError && (
        <p role="alert" className="text-destructive max-w-48 text-xs">
          {state.error}
        </p>
      )}
    </form>
  );
}
