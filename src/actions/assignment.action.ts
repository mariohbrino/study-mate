"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

import { getAuthStudent } from "@/domains/student.domain";
import { createAssignmentModel } from "@/models/assignment.model";
import { createCourseModel } from "@/models/course.model";
import {
  assignmentIdSchema,
  assignmentSchema,
} from "@/schemas/assignment.schema";
import { database } from "@/services/database.service";
import type { AssignmentField } from "@/types/assignment.type";
import type { FormState } from "@/types/form-state.type";
import type { RemoveState } from "@/types/remove-state.type";

const getFormValues = (
  formData: FormData,
): Record<AssignmentField, string> => ({
  title: formData.get("title")?.toString() ?? "",
  description: formData.get("description")?.toString() ?? "",
  status: formData.get("status")?.toString() ?? "",
  courseId: formData.get("courseId")?.toString() ?? "",
  dueDate: formData.get("dueDate")?.toString() ?? "",
});

export async function storeAssignment(
  prevState: FormState<AssignmentField>,
  formData: FormData,
): Promise<FormState<AssignmentField>> {
  void prevState;

  const authStudent = await getAuthStudent();
  if (!authStudent) {
    return { message: "Unauthorized." };
  }

  const values = getFormValues(formData);
  const validated = await assignmentSchema(authStudent.id).safeParseAsync(
    values,
  );
  if (!validated.success) {
    return {
      errors: z.flattenError(validated.error).fieldErrors,
      message: "Please fix the errors below and try again.",
      values,
    };
  }

  const courseModel = createCourseModel(database());
  const course = await courseModel.findById(
    validated.data.courseId,
    authStudent.id,
  );
  if (!course) {
    return {
      errors: { courseId: ["Select a course that belongs to your account."] },
      message: "Please fix the errors below and try again.",
      values,
    };
  }

  try {
    await createAssignmentModel(database()).store(
      authStudent.id,
      validated.data,
    );
  } catch (error) {
    console.error("Error occurred while creating assignment", error);
    throw new Error("Failed to create assignment");
  }

  revalidatePath("/assignments");
  redirect("/assignments");
}

export async function updateAssignment(
  prevState: FormState<AssignmentField>,
  assignmentId: string,
  formData: FormData,
): Promise<FormState<AssignmentField>> {
  void prevState;

  const authStudent = await getAuthStudent();
  if (!authStudent) {
    return { message: "Unauthorized." };
  }

  const values = getFormValues(formData);
  const validatedId = assignmentIdSchema.safeParse({ id: assignmentId });
  if (!validatedId.success) {
    return { message: "Invalid assignment ID.", values };
  }

  const assignmentModel = createAssignmentModel(database());
  const existingAssignment = await assignmentModel.findById(
    validatedId.data.id,
    authStudent.id,
  );
  if (!existingAssignment) {
    return { message: "Assignment not found.", values };
  }

  const validated = await assignmentSchema(
    authStudent.id,
    validatedId.data.id,
  ).safeParseAsync(values);
  if (!validated.success) {
    return {
      errors: z.flattenError(validated.error).fieldErrors,
      message: "Please fix the errors below and try again.",
      values,
    };
  }

  const course = await createCourseModel(database()).findById(
    validated.data.courseId,
    authStudent.id,
  );
  if (!course) {
    return {
      errors: { courseId: ["Select a course that belongs to your account."] },
      message: "Please fix the errors below and try again.",
      values,
    };
  }

  try {
    const updatedAssignment = await assignmentModel.update(
      validatedId.data.id,
      authStudent.id,
      validated.data,
    );
    if (!updatedAssignment) {
      return { message: "Assignment not found.", values };
    }
  } catch (error) {
    console.error("Error occurred while updating assignment", error);
    throw new Error("Failed to update assignment");
  }

  revalidatePath("/assignments");
  redirect("/assignments");
}

export async function removeAssignment(
  assignmentId: string,
): Promise<RemoveState> {
  const authStudent = await getAuthStudent();
  if (!authStudent) {
    return { message: "Unauthorized." };
  }

  const validatedId = assignmentIdSchema.safeParse({ id: assignmentId });
  if (!validatedId.success) {
    return { message: "Invalid assignment ID." };
  }

  try {
    const assignment = await createAssignmentModel(database()).remove(
      validatedId.data.id,
      authStudent.id,
    );
    if (!assignment) {
      return { message: "Assignment not found." };
    }
  } catch (error) {
    console.error("Error occurred while deleting assignment", error);
    return { message: "Unable to delete assignment." };
  }

  revalidatePath("/assignments");
  redirect("/assignments");
}
