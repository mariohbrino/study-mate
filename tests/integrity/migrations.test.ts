import { beforeAll, describe, expect, it } from "vitest";

import { databaseClient } from "@tests/utils/database.util";
import { hasTable } from "@tests/utils/has-table.util";

describe("database migrations integrity tests", () => {
  let client: Awaited<ReturnType<typeof databaseClient>>;

  beforeAll(async () => {
    client = await databaseClient();
  }, 30_000);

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
});
