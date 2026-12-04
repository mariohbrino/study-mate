import { beforeAll, describe, expect, it } from "vitest";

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
});
