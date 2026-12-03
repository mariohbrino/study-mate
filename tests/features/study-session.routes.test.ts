import { NextRequest } from "next/server";
import { afterEach, beforeAll, beforeEach, describe, expect, it } from "vitest";

import { GET as getStudySessions } from "@/app/api/study-sessions/route";
import { createStudentModel } from "@/models/student.model";
import { createStudySessionModel } from "@/models/study-session.model";
import { database } from "@/services/database.service";
import type { Database } from "@/types/database.type";
import { authStudentId } from "@tests/utils/student.util";

describe("study session API routes", () => {
  let client: Database;
  let studentModel: ReturnType<typeof createStudentModel>;

  beforeAll(() => {
    client = database();
  });

  beforeEach(async () => {
    await client.$client.query("BEGIN");
    studentModel = createStudentModel(client);
  });

  afterEach(async () => {
    await client.$client.query("ROLLBACK");
  });

  const createStudySession = async (withStudySession = true) => {
    const student = await studentModel.store({
      id: authStudentId,
      clerkId: `study-session-route-${crypto.randomUUID()}`,
      timezone: "UTC",
    });

    const studySession = withStudySession
      ? await createStudySessionModel(client).store(student.id, {
          title: "Study session",
          subject: "Computer Science",
          status: "pending",
          scheduledAt: new Date("2026-12-01T10:00:00.000Z"),
          durationMinutes: "60",
        })
      : undefined;

    return { student, studySession };
  };

  it("returns an empty page when there are no study sessions", async () => {
    await createStudySession(false);
    const response = await getStudySessions(
      new NextRequest("http://localhost/api/study-sessions"),
    );
    expect(response.status).toBe(200);

    const result = (await response.json()) as {
      data: unknown[];
      total: number;
    };
    expect(result.data).toHaveLength(0);
    expect(result.total).toBe(0);
  });

  it("lists only the authenticated student's study sessions", async () => {
    const { studySession, student } = await createStudySession();
    const response = await getStudySessions(
      new NextRequest("http://localhost/api/study-sessions"),
    );
    expect(response.status).toBe(200);

    const result = (await response.json()) as {
      data: Array<{ id: string; studentId: string }>;
      total: number;
    };
    expect(result.data).toHaveLength(1);
    expect(result.data[0].id).toBe(studySession!.id);
    expect(result.data[0].studentId).toBe(student.id);
    expect(result.total).toBe(1);
  });

  it("supports pagination and filters from query parameters", async () => {
    const { student } = await createStudySession();
    await createStudySessionModel(client).store(student.id, {
      title: "Another session",
      subject: "History",
      status: "completed",
      scheduledAt: new Date("2026-12-02T10:00:00.000Z"),
      durationMinutes: "30",
    });

    const response = await getStudySessions(
      new NextRequest(
        "http://localhost/api/study-sessions?page=1&limit=5&status=completed",
      ),
    );
    expect(response.status).toBe(200);
    const result = (await response.json()) as {
      data: Array<{ status: string }>;
      total: number;
    };
    expect(result.data).toHaveLength(1);
    expect(result.data[0].status).toBe("completed");
    expect(result.total).toBe(1);
  });

  it("rejects invalid pagination parameters", async () => {
    await createStudySession(false);
    const response = await getStudySessions(
      new NextRequest("http://localhost/api/study-sessions?page=0"),
    );
    expect(response.status).toBe(400);
  });
});
