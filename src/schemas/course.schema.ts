import { z } from "zod";

import { isDuplicateCourse } from "@/domains/course.domain";

export const courseIdSchema = z.object({
  id: z.uuid(),
});

export const courseSchema = (studentId: string, excludeId?: string) => {
  return z.object({
    name: z
      .string()
      .trim()
      .min(1, "Name is required.")
      .max(120)
      .refine(
        async (name) => {
          return isDuplicateCourse(name, studentId, excludeId);
        },
        { message: "A course with this name already exists." },
      ),
  });
};
