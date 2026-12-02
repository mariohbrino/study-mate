import { z } from "zod";

import type { courses } from "@/database/schemas/courses.schema";
import { courseQuerySchema } from "@/schemas/course.schema";

export type Course = typeof courses.$inferSelect;

export type CourseField = "name";

export type CourseQuery = z.output<typeof courseQuerySchema>;
