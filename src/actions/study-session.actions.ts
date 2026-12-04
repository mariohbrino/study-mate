"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

import { getAuthStudent } from "@/domains/student.domain";
import { createAssignmentModel } from "@/models/assignment.model";
import { createStudySessionModel } from "@/models/study-session.model";
import {
  studySessionFormSchema,
  studySessionSearchParamsSchema,
  studySessionUpdateFormSchema,
} from "@/schemas/study-session.schema";
import { database } from "@/services/database.service";
import type { FormState } from "@/types/form-state.type";
import type { RemoveState } from "@/types/remove-state.type";
import type { StudySessionField } from "@/types/study-session.type";

const getValues = (formData: FormData) => ({
  title: formData.get("title")?.toString() ?? "",
  subject: formData.get("subject")?.toString() ?? "",
  status: formData.get("status")?.toString() ?? "pending",
  assignmentId: formData.get("assignmentId")?.toString() ?? "",
  scheduledAt: formData.get("scheduledAt")?.toString() ?? "",
  durationMinutes: formData.get("durationMinutes")?.toString() ?? "",
});

const assignmentBelongsToStudent = async (
  assignmentId: string | null | undefined,
  studentId: string,
): Promise<boolean> => {
  if (!assignmentId) return true;
  const assignment = await createAssignmentModel(database()).findById(
    assignmentId,
    studentId,
  );
  return assignment !== null;
};

export async function storeStudySession(
  prevState: FormState<StudySessionField>,
  formData: FormData,
): Promise<FormState<StudySessionField>> {
  void prevState;
  const authStudent = await getAuthStudent();
  if (!authStudent) return { message: "Unauthorized." };

  const values = getValues(formData);
  const validated = studySessionFormSchema.safeParse(values);
  if (!validated.success) {
    return {
      errors: z.flattenError(validated.error).fieldErrors,
      message: "Please fix the errors below and try again.",
      values,
    };
  }

  if (
    !(await assignmentBelongsToStudent(
      validated.data.assignmentId,
      authStudent.id,
    ))
  ) {
    return {
      errors: { assignmentId: ["Please select one of your own assignments."] },
      message: "The selected assignment is not available.",
      values,
    };
  }

  try {
    await createStudySessionModel(database()).store(
      authStudent.id,
      validated.data,
    );
  } catch (error) {
    console.error("Unable to create study session:", error);
    return {
      message:
        "Unable to create the study session. Check that its title is unique.",
      values,
    };
  }

  revalidatePath("/study-sessions");
  redirect("/study-sessions");
}

export async function updateStudySession(
  prevState: FormState<StudySessionField>,
  studySessionId: string,
  formData: FormData,
): Promise<FormState<StudySessionField>> {
  void prevState;
  const authStudent = await getAuthStudent();
  if (!authStudent) return { message: "Unauthorized." };

  const values = getValues(formData);
  const validatedId = studySessionSearchParamsSchema.safeParse({
    id: studySessionId,
  });
  if (!validatedId.success)
    return { message: "Invalid study session ID.", values };

  const validated = studySessionUpdateFormSchema.safeParse(values);
  if (!validated.success) {
    return {
      errors: z.flattenError(validated.error).fieldErrors,
      message: "Please fix the errors below and try again.",
      values,
    };
  }

  if (
    !(await assignmentBelongsToStudent(
      validated.data.assignmentId,
      authStudent.id,
    ))
  ) {
    return {
      errors: { assignmentId: ["Please select one of your own assignments."] },
      message: "The selected assignment is not available.",
      values,
    };
  }

  try {
    const model = createStudySessionModel(database());
    const existing = await model.findById(validatedId.data.id, authStudent.id);
    if (!existing) return { message: "Study session not found." };
    const updated = await model.update(
      validatedId.data.id,
      authStudent.id,
      validated.data,
    );
    if (!updated) return { message: "Study session not found." };
  } catch (error) {
    console.error("Unable to update study session:", error);
    return {
      message:
        "Unable to update the study session. Check that its title is unique.",
      values,
    };
  }

  revalidatePath("/study-sessions");
  revalidatePath("/study-sessions/" + validatedId.data.id);
  redirect("/study-sessions");
}

export async function removeStudySession(
  prevState: RemoveState,
  studySessionId: string,
): Promise<RemoveState> {
  void prevState;
  const authStudent = await getAuthStudent();
  if (!authStudent) return { message: "Unauthorized." };

  const validatedId = studySessionSearchParamsSchema.safeParse({
    id: studySessionId,
  });
  if (!validatedId.success) return { message: "Invalid study session ID." };

  try {
    const removed = await createStudySessionModel(database()).remove(
      validatedId.data.id,
      authStudent.id,
    );
    if (!removed) return { message: "Study session not found." };
  } catch (error) {
    console.error("Unable to remove study session:", error);
    return { message: "Unable to remove the study session." };
  }

  revalidatePath("/study-sessions");
  redirect("/study-sessions");
}
