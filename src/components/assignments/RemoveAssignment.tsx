"use client";

import { Trash2 } from "lucide-react";
import { useActionState } from "react";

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

  return (
    <form action={formAction} className="flex flex-col items-end gap-1">
      <button
        aria-label="Delete assignment"
        type="submit"
        disabled={pending}
        className="flex cursor-pointer flex-row items-center gap-2 rounded-r-2xl bg-red-700 px-4 py-2 text-sm font-medium text-white hover:bg-red-700/80 disabled:cursor-not-allowed disabled:bg-red-700/50"
      >
        <Trash2 aria-hidden="true" className="size-4" />
      </button>
      {state.message && (
        <p role="alert" className="text-destructive max-w-48 text-xs">
          {state.message}
        </p>
      )}
      {state.error && (
        <p role="alert" className="text-destructive max-w-48 text-xs">
          {state.error}
        </p>
      )}
    </form>
  );
}
