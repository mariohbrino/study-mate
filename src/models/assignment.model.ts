import { and, eq, getTableColumns, ne } from "drizzle-orm";

import * as tables from "@/database/schema";
import type {
  StoreAssignmentInput,
  UpdateAssignmentInput,
} from "@/types/assignment.type";
import type { Database } from "@/types/database.type";

const safeAssignmentColumns = {
  id: tables.assignments.id,
  title: tables.assignments.title,
  description: tables.assignments.description,
  courseId: tables.assignments.courseId,
  dueAt: tables.assignments.dueAt,
  status: tables.assignments.status,
  createdAt: tables.assignments.createdAt,
  updatedAt: tables.assignments.updatedAt,
};

export const createAssignmentModel = (db: Database) => {
  return {
    async get(studentId: string) {
      return db
        .select()
        .from(tables.assignments)
        .where(eq(tables.assignments.studentId, studentId));
    },

    async getSafe(studentId: string) {
      return db
        .select(safeAssignmentColumns)
        .from(tables.assignments)
        .where(eq(tables.assignments.studentId, studentId));
    },

    async store(
      studentId: string,
      data: Omit<StoreAssignmentInput, "studentId">,
    ) {
      const [assignment] = await db
        .insert(tables.assignments)
        .values({ ...data, studentId })
        .returning({
          ...getTableColumns(tables.assignments),
        });

      return assignment;
    },

    async findByStudentId(studentId: string) {
      return db
        .select()
        .from(tables.assignments)
        .where(eq(tables.assignments.studentId, studentId));
    },

    async findById(id: string, studentId: string) {
      const [assignment] = await db
        .select()
        .from(tables.assignments)
        .where(
          and(
            eq(tables.assignments.id, id),
            eq(tables.assignments.studentId, studentId),
          ),
        );

      return assignment ?? null;
    },

    async findByTitle(title: string, studentId: string, excludeId?: string) {
      const [assignment] = await db
        .select()
        .from(tables.assignments)
        .where(
          and(
            eq(tables.assignments.title, title),
            eq(tables.assignments.studentId, studentId),
            excludeId ? ne(tables.assignments.id, excludeId) : undefined,
          ),
        );

      return assignment ?? null;
    },

    async findByIdSafe(id: string, studentId: string) {
      const [assignment] = await db
        .select(safeAssignmentColumns)
        .from(tables.assignments)
        .where(
          and(
            eq(tables.assignments.id, id),
            eq(tables.assignments.studentId, studentId),
          ),
        );

      return assignment ?? null;
    },

    async update(id: string, studentId: string, data: UpdateAssignmentInput) {
      const [assignment] = await db
        .update(tables.assignments)
        .set({ ...data, updatedAt: new Date() })
        .where(
          and(
            eq(tables.assignments.id, id),
            eq(tables.assignments.studentId, studentId),
          ),
        )
        .returning({
          ...getTableColumns(tables.assignments),
        });

      return assignment ?? null;
    },

    async remove(id: string, studentId: string) {
      const [assignment] = await db
        .delete(tables.assignments)
        .where(
          and(
            eq(tables.assignments.id, id),
            eq(tables.assignments.studentId, studentId),
          ),
        )
        .returning({
          ...getTableColumns(tables.assignments),
        });

      return assignment ?? null;
    },
  };
};
