import type { courses } from "@/database/schemas/courses.schema";

export type Course = typeof courses.$inferSelect;

export type CourseField = "name";
