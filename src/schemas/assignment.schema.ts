import { z } from "zod";

import { isDuplicateAssignment } from "@/domains/assignment.domain";
import { paginationSchema } from "@/schemas/pagination.schema";

export const assignmentIdSchema = z.object({
  id: z.uuid(),
});

export const assignmentSchema = (studentId: string, excludeId?: string) =>
  z.object({
    title: z
      .string()
      .trim()
      .min(1, "Title is required.")
      .max(200)
      .refine(
        async (title) => isDuplicateAssignment(title, studentId, excludeId),
        { message: "An assignment with this title already exists." },
      ),
    description: z.string().trim().min(1, "Description is required.").max(255),
    status: z.enum(["pending", "in_progress", "completed"], {
      error: "Select a valid status.",
    }),
    courseId: z.uuid({ error: "Select a valid course." }),
    dueAt: z.coerce.date({
      error: "Enter a valid due date.",
    }),
  });

const assignmentFilters = {
  q: z.string().trim().default(""),
  courseId: z.preprocess(
    (value) => (value === "" ? undefined : value),
    z.uuid().optional(),
  ),
  status: z.preprocess(
    (value) => (value === "" ? undefined : value),
    z.enum(["pending", "in_progress", "completed"]).optional(),
  ),
  dueDate: z.preprocess(
    (value) => (value === "" ? undefined : value),
    z.iso.date().optional(),
  ),
  view: z.enum(["list", "table"]).default("list"),
};

export const assignmentQuerySchema = paginationSchema(assignmentFilters);
