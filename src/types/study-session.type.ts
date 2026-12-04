import type { studySessions } from "@/database/schema";

export type StudySessionStatus = "pending" | "in_progress" | "completed";
export type StudySessionField =
  | "title"
  | "subject"
  | "status"
  | "assignmentId"
  | "scheduledAt"
  | "durationMinutes";

export type StudySession = typeof studySessions.$inferSelect;
export type StoreStudySessionInput = typeof studySessions.$inferInsert;
export type UpdateStudySessionInput = Partial<
  Pick<StudySession, StudySessionField>
>;
