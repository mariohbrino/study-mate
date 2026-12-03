"use client";

import { removeStudySession } from "@/actions/study-session.actions";
import type { RemoveState } from "@/types/remove-state.type";
import { useActionState } from "react";

export default function RemoveStudySession({ id }: { id: string }) {
  const [state, formAction, pending] = useActionState(
    (prevState: RemoveState) => removeStudySession(prevState, id),
    {},
  );
  return (
    <form action={formAction}>
      <button
        type="submit"
        disabled={pending}
        className="rounded-md bg-red-700 px-3 py-2 text-sm font-medium text-white hover:bg-red-700/80 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {pending ? "Deleting..." : "Delete"}
      </button>
      {state.message && (
        <p role="alert" className="mt-2 text-sm text-red-600 dark:text-red-400">
          {state.message}
        </p>
      )}
    </form>
  );
}
