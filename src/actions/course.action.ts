"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

import { getAuthStudent } from "@/domains/student.domain";
import { createCourseModel } from "@/models/course.model";
import { courseIdSchema, courseSchema } from "@/schemas/course.schema";
import { database } from "@/services/database.service";
import type { CourseField } from "@/types/course.type";
import type { FormState } from "@/types/form-state.type";
import type { RemoveState } from "@/types/remove-state.type";

export async function storeCourse(
  prevState: FormState<CourseField>,
  formData: FormData,
): Promise<FormState<CourseField>> {
  void prevState;

  const authStudent = await getAuthStudent();
  if (!authStudent) {
    return { message: "Unauthorized." };
  }

  const values = {
    name: formData.get("name")?.toString() ?? "",
  };

  const validated = await courseSchema(authStudent.id).safeParseAsync(values);
  if (!validated.success) {
    return {
      errors: z.flattenError(validated.error).fieldErrors,
      message: "Please fix the errors below and try again.",
      values,
    };
  }

  try {
    const courseModel = createCourseModel(database());
    await courseModel.store(authStudent.id, validated.data);
  } catch (error) {
    console.log("Error occurred while creating course", error);
    throw new Error("Failed to create course");
  }

  revalidatePath("/courses");
  redirect("/courses");
}

export async function updateCourse(
  prevState: FormState<CourseField>,
  courseId: string,
  formData: FormData,
): Promise<FormState<CourseField>> {
  void prevState;

  const authStudent = await getAuthStudent();
  if (!authStudent) {
    return { message: "Unauthorized." };
  }

  const values = {
    name: formData.get("name")?.toString() ?? "",
  };

  const validatedId = await courseIdSchema.safeParseAsync({ id: courseId });
  if (!validatedId.success) {
    return {
      message: "Invalid course ID",
      values,
    };
  }

  const validated = await courseSchema(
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

  try {
    const courseModel = createCourseModel(database());
    const course = await courseModel.findById(
      validatedId.data.id,
      authStudent.id,
    );
    if (!course) {
      return {
        message: "Updating course not belonging to the authenticated student.",
      };
    }

    await courseModel.update(
      authStudent.id,
      validatedId.data.id,
      validated.data,
    );
  } catch (error) {
    console.log("Error occurred while updating course", error);
    throw new Error("Failed to update course");
  }

  revalidatePath("/courses");
  redirect("/courses");
}

export async function removeCourse(courseId: string): Promise<RemoveState> {
  const validated = await courseIdSchema.safeParseAsync({ id: courseId });
  if (!validated.success) {
    return { message: "Invalid course ID" };
  }

  try {
    const authStudent = await getAuthStudent();
    if (!authStudent) {
      return { message: "Unauthorized." };
    }

    const courseModel = createCourseModel(database());
    const courseBelongToStudent = await courseModel.findById(
      validated.data.id,
      authStudent.id,
    );
    if (!courseBelongToStudent) {
      return {
        message: "Removing course not belonging to the authenticated student.",
      };
    }

    await courseModel.remove(authStudent.id, validated.data.id);
  } catch (error) {
    console.log("Error occurred while deleting course", error);
    throw new Error("Failed to delete course");
  }

  revalidatePath("/courses");
  redirect("/courses");
}
