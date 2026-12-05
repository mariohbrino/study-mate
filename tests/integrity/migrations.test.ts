
import { readFileSync } from "node:fs";
import path from "node:path";

import { and, eq } from "drizzle-orm";
import { beforeAll, describe, expect, it } from "vitest";

import { assignments, courses, students } from "@/database/schema";
import { databaseClient } from "@tests/utils/database.util";
import { hasTable } from "@tests/utils/has-table.util";

describe("database migrations integrity tests", () => {
  let client: Awaited<ReturnType<typeof databaseClient>>;

  beforeAll(async () => {
    client = await databaseClient();
  }, 60000);

  it("should have a valid database client", () => {
    expect(client).toBeDefined();
  });

  it("should have table students", async () => {
    const exists = await hasTable(client, "students");
    expect(exists).toBe(true);
  });

  it("should have table assignments", async () => {
    const exists = await hasTable(client, "assignments");
    expect(exists).toBe(true);
  });

  it("should have table study_sessions", async () => {
    const exists = await hasTable(client, "study_sessions");
    expect(exists).toBe(true);
  });

  it("should add a required status column with a pending default", async () => {
    const result = await client.execute(
      "SELECT is_nullable, column_default FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'study_sessions' AND column_name = 'status';",
    );

    expect(result.rows).toHaveLength(1);
    expect(result.rows[0].is_nullable).toBe("NO");
    expect(String(result.rows[0].column_default)).toContain("pending");
  });

  it("should make the study session subject required", async () => {
    const result = await client.execute(
      "SELECT is_nullable FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'study_sessions' AND column_name = 'subject';",
    );

    expect(result.rows).toHaveLength(1);
    expect(result.rows[0].is_nullable).toBe("NO");
  });

  it("should have table courses", async () => {
    const exists = await hasTable(client, "courses");
    expect(exists).toBe(true);
  });

  it("should store due dates as timestamps and reference courses by ID", async () => {
    const columns = await client.$client.query(
      `SELECT column_name, data_type
       FROM information_schema.columns
       WHERE table_name = 'assignments'
         AND column_name IN ('course_id', 'due_at')`,
    );

    expect(columns.rows).toContainEqual({
      column_name: "course_id",
      data_type: "uuid",
    });
    expect(columns.rows).toContainEqual({
      column_name: "due_at",
      data_type: "timestamp without time zone",
    });

    const foreignKeys = await client.$client.query(
      `SELECT referenced_table.table_name AS foreign_table_name,
              referenced_column.column_name AS foreign_column_name
       FROM information_schema.key_column_usage AS constraint_column
       JOIN information_schema.constraint_column_usage AS referenced_column
         ON referenced_column.constraint_name = constraint_column.constraint_name
       JOIN information_schema.tables AS referenced_table
         ON referenced_table.table_name = referenced_column.table_name
       WHERE constraint_column.table_name = 'assignments'
         AND constraint_column.column_name = 'course_id'`,
    );

    expect(foreignKeys.rows).toContainEqual({
      foreign_table_name: "courses",
      foreign_column_name: "id",
    });
  });

  it("upgrades an existing date-only assignment schema without losing its due date", async () => {
    const legacyClient = await databaseClient();

    try {
      const [student] = await legacyClient
        .insert(students)
        .values({ clerkId: "legacy-assignment-migration", timezone: "UTC" })
        .returning({ id: students.id });
      const [course] = await legacyClient
        .insert(courses)
        .values({ studentId: student.id, name: "Legacy course" })
        .returning({ id: courses.id });
      const [assignment] = await legacyClient
        .insert(assignments)
        .values({
          studentId: student.id,
          title: "Legacy assignment",
          description: "Preserve its due date",
          courseId: course.id,
          dueAt: new Date("2026-12-10T00:00:00.000Z"),
          status: "pending",
        })
        .returning({ id: assignments.id });

      await legacyClient.$client.query(
        'ALTER TABLE "assignments" RENAME COLUMN "due_at" TO "due_date"',
      );
      await legacyClient.$client.query(
        'ALTER TABLE "assignments" ALTER COLUMN "due_date" SET DATA TYPE date USING "due_date"::date',
      );

      for (const migrationName of [
        "20261202061914_right_shooting_star",
        "20261204094903_assignment_due_at_compat",
      ]) {
        const migrationPath = path.join(
          process.cwd(),
          "drizzle",
          migrationName,
          "migration.sql",
        );
        const statements = readFileSync(migrationPath, "utf8")
          .split("--> statement-breakpoint")
          .map((statement) => statement.trim())
          .filter(Boolean);

        for (const statement of statements) {
          await legacyClient.$client.query(statement);
        }
      }

      const dueDateResult = await legacyClient.$client.query(
        `SELECT data_type
         FROM information_schema.columns
         WHERE table_schema = 'public'
           AND table_name = 'assignments'
           AND column_name = 'due_at'`,
      );
      const [migratedAssignment] = await legacyClient
        .select()
        .from(assignments)
        .where(
          and(
            eq(assignments.id, assignment.id),
            eq(assignments.studentId, student.id),
          ),
        );

      if (!migratedAssignment) {
        throw new Error("The legacy assignment migration lost its due date.");
      }

      expect(dueDateResult.rows).toContainEqual({
        data_type: "timestamp without time zone",
      });
      expect(migratedAssignment.dueAt.toISOString()).toBe(
        "2026-12-10T00:00:00.000Z",
      );
    } finally {
      await legacyClient.$client.close();
    }
  }, 15000);
});
