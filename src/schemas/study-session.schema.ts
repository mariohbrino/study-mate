import { z } from "zod";

import { paginationSchema } from "@/schemas/pagination.schema";

export const studySessionStatusSchema = z.enum([
  "pending",
  "in_progress",
  "completed",
]);

const optionalAssignmentId = z.preprocess(
  (value: unknown) => (value === "" ? null : value),
  z.uuid().nullable().optional(),
);

export const studySessionSearchParamsSchema = z.object({
  id: z.uuid(),
});

export const studySessionListParamsSchema = z.object({
  studentId: z.uuid(),
});

export const studySessionFormSchema = z.object({
  assignmentId: optionalAssignmentId,
  title: z.string().trim().min(1, "Title is required.").max(200),
  subject: z.string().trim().min(1, "Subject is required.").max(120),
  status: studySessionStatusSchema,
  scheduledAt: z
    .string()
    .trim()
    .min(1, "Scheduled date is required.")
    .pipe(z.coerce.date()),
  durationMinutes: z
    .string()
    .trim()
    .regex(/^[1-9]\d{0,2}$/, "Duration must be between 1 and 999 minutes."),
});

export const studySessionUpdateFormSchema = studySessionFormSchema
  .partial()
  .refine((value) => Object.keys(value).length > 0, {
    message: "At least one field must be provided.",
  });

export const studySessionQuerySchema = paginationSchema({
  search: z.string().trim().default(""),
  assignmentId: z.preprocess(
    (value: unknown) => (value === "" ? undefined : value),
    z.uuid().optional(),
  ),
  status: z.preprocess(
    (value: unknown) => (value === "" ? undefined : value),
    studySessionStatusSchema.optional(),
  ),
  date: z.preprocess(
    (value: unknown) => (value === "" ? undefined : value),
    z.iso.date().optional(),
  ),
  view: z.enum(["list", "table"]).default("list"),
});

export type StudySessionFormInput = z.infer<typeof studySessionFormSchema>;
export type StudySessionUpdateFormInput = z.infer<
  typeof studySessionUpdateFormSchema
>;
export type StudySessionQuery = z.infer<typeof studySessionQuerySchema>;
