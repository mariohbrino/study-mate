import { sql } from "drizzle-orm";
import {
  check,
  foreignKey,
  pgTable,
  timestamp,
  uniqueIndex,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";

import { assignments } from "@/database/schemas/assignments.schema";
import { students } from "@/database/schemas/students.schema";
import type { StudySessionStatus } from "@/types/study-session.type";

export const studySessions = pgTable(
  "study_sessions",
  {
    id: uuid("id")
      .primaryKey()
      .default(sql`uuidv7()`),
    studentId: uuid("student_id").notNull(),
    assignmentId: uuid("assignment_id"),
    title: varchar("title", { length: 200 }).notNull(),
    subject: varchar("subject", { length: 120 }).notNull(),
    status: varchar("status", { length: 255 })
      .$type<StudySessionStatus>()
      .notNull()
      .default("pending"),
    scheduledAt: timestamp("scheduled_at", { mode: "date" })
      .notNull()
      .defaultNow(),
    durationMinutes: varchar("duration_minutes", { length: 255 }).notNull(),
    createdAt: timestamp("created_at", { mode: "date" }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { mode: "date" }).notNull().defaultNow(),
  },
  (table) => [
    uniqueIndex("study_sessions_title_key").on(table.title, table.studentId),
    check(
      "study_sessions_status_check",
      sql`${table.status} IN ('pending', 'in_progress', 'completed')`,
    ),
    foreignKey({
      name: "study_sessions_student_id_fkey",
      columns: [table.studentId],
      foreignColumns: [students.id],
    })
      .onDelete("restrict")
      .onUpdate("restrict"),
    foreignKey({
      name: "study_sessions_assignment_id_fkey",
      columns: [table.assignmentId],
      foreignColumns: [assignments.id],
    })
      .onDelete("restrict")
      .onUpdate("restrict"),
  ],
);
