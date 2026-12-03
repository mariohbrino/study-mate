import { afterEach, beforeAll, beforeEach, describe, expect, it } from "vitest";

import { createStudentModel } from "@/models/student.model";
import { createStudySessionModel } from "@/models/study-session.model";
import { database } from "@/services/database.service";
import type { Database } from "@/types/database.type";

describe("study session model", () => {
  const missingId = "00000000-0000-0000-0000-000000000000";
  let client: Database;
  let studySessionModel: ReturnType<typeof createStudySessionModel>;
  let studentModel: ReturnType<typeof createStudentModel>;

  const createStudent = async (clerkId: string, timezone = "UTC") =>
    studentModel.store({ clerkId, timezone });

  const createStudySession = async (
    studentId: string,
    title = "Study session",
    overrides: {
      subject?: string;
      status?: "pending" | "in_progress" | "completed";
      assignmentId?: string;
      scheduledAt?: Date;
    } = {},
  ) =>
    studySessionModel.store(studentId, {
      title,
      subject: overrides.subject ?? "Computer Science",
      status: overrides.status ?? "pending",
      ...(overrides.assignmentId
        ? { assignmentId: overrides.assignmentId }
        : {}),
      scheduledAt:
        overrides.scheduledAt ?? new Date("2026-12-01T10:00:00.000Z"),
      durationMinutes: "60",
    });

  beforeAll(() => {
    client = database();
    studySessionModel = createStudySessionModel(client);
    studentModel = createStudentModel(client);
  });

  beforeEach(async () => {
    await client.$client.query("BEGIN");
  });

  afterEach(async () => {
    await client.$client.query("ROLLBACK");
  });

  it("returns an empty page when a student has no study sessions", async () => {
    const student = await createStudent("study-session-empty");
    const result = await studySessionModel.get(student.id);
    expect(result.data).toEqual([]);
    expect(result.total).toBe(0);
    expect(result.totalPages).toBe(0);
  });

  it("lists only the study sessions for the requested student", async () => {
    const student = await createStudent("study-session-list");
    const otherStudent = await createStudent("study-session-other-list");
    await createStudySession(student.id, "Session one");
    await createStudySession(student.id, "Session two");
    await createStudySession(otherStudent.id, "Other session");

    const result = await studySessionModel.get(student.id);
    expect(result.data).toHaveLength(2);
    expect(
      result.data.every((session) => session.studentId === student.id),
    ).toBe(true);
    expect(result.total).toBe(2);
  });

  it("filters sessions by title or subject and status", async () => {
    const student = await createStudent("study-session-search");
    await createStudySession(student.id, "Algorithms review", {
      subject: "Computer Science",
      status: "in_progress",
    });
    await createStudySession(student.id, "History notes", {
      subject: "World History",
      status: "completed",
    });

    const result = await studySessionModel.get(student.id, 1, 10, {
      search: "computer",
      status: "in_progress",
    });

    expect(result.data).toHaveLength(1);
    expect(result.data[0].title).toBe("Algorithms review");
  });

  it("paginates study sessions and reports the total", async () => {
    const student = await createStudent("study-session-pagination");
    for (let index = 1; index <= 6; index += 1) {
      await createStudySession(student.id, `Session ${index}`);
    }

    const firstPage = await studySessionModel.get(student.id, 1, 5);
    const secondPage = await studySessionModel.get(student.id, 2, 5);

    expect(firstPage.data).toHaveLength(5);
    expect(firstPage.total).toBe(6);
    expect(firstPage.nextPage).toBe(2);
    expect(secondPage.data).toHaveLength(1);
    expect(secondPage.previousPage).toBe(1);
    expect(secondPage.nextPage).toBeNull();
  });

  it("keeps the total when the requested page is out of range", async () => {
    const student = await createStudent("study-session-out-of-range");
    for (let index = 1; index <= 6; index += 1) {
      await createStudySession(student.id, `Session ${index}`);
    }

    const result = await studySessionModel.get(student.id, 3, 5);

    expect(result.data).toHaveLength(0);
    expect(result.total).toBe(6);
    expect(result.totalPages).toBe(2);
    expect(result.previousPage).toBe(2);
    expect(result.nextPage).toBeNull();
  });

  it("filters dates using the student timezone", async () => {
    const student = await createStudent(
      "study-session-timezone",
      "America/Asuncion",
    );
    await createStudySession(student.id, "Late previous day", {
      scheduledAt: new Date("2026-12-01T02:30:00.000Z"),
    });
    await createStudySession(student.id, "Early selected day", {
      scheduledAt: new Date("2026-12-01T03:30:00.000Z"),
    });

    const previousDay = await studySessionModel.get(
      student.id,
      1,
      10,
      { date: "2026-11-30" },
      student.timezone,
    );
    const selectedDay = await studySessionModel.get(
      student.id,
      1,
      10,
      { date: "2026-12-01" },
      student.timezone,
    );

    expect(previousDay.data.map(({ title }) => title)).toEqual([
      "Late previous day",
    ]);
    expect(selectedDay.data.map(({ title }) => title)).toEqual([
      "Early selected day",
    ]);
  });

  it("creates a study session for a student", async () => {
    const student = await createStudent("study-session-create");
    const session = await createStudySession(student.id);

    expect(session).toEqual(
      expect.objectContaining({
        studentId: student.id,
        title: "Study session",
        subject: "Computer Science",
        status: "pending",
        durationMinutes: "60",
      }),
    );
    expect(session.id).toBeDefined();
  });

  it("finds a study session by ID for its student", async () => {
    const student = await createStudent("study-session-find");
    const session = await createStudySession(student.id);
    expect(await studySessionModel.findById(session.id, student.id)).toEqual(
      session,
    );
  });

  it("does not return a study session to a different student", async () => {
    const student = await createStudent("study-session-owner");
    const otherStudent = await createStudent("study-session-non-owner");
    const session = await createStudySession(student.id);
    expect(
      await studySessionModel.findById(session.id, otherStudent.id),
    ).toBeNull();
  });

  it("updates a study session", async () => {
    const student = await createStudent("study-session-update");
    const session = await createStudySession(student.id);
    const updated = await studySessionModel.update(session.id, student.id, {
      title: "Updated session",
      durationMinutes: "90",
      status: "completed",
    });

    expect(updated?.title).toBe("Updated session");
    expect(updated?.durationMinutes).toBe("90");
    expect(updated?.status).toBe("completed");
  });

  it("does not update a session belonging to another student", async () => {
    const student = await createStudent("study-session-update-owner");
    const otherStudent = await createStudent("study-session-update-other");
    const session = await createStudySession(student.id);
    expect(
      await studySessionModel.update(session.id, otherStudent.id, {
        title: "Nope",
      }),
    ).toBeNull();
    expect(
      (await studySessionModel.findById(session.id, student.id))?.title,
    ).toBe("Study session");
  });

  it("deletes a study session", async () => {
    const student = await createStudent("study-session-delete");
    const session = await createStudySession(student.id);
    expect(await studySessionModel.remove(session.id, student.id)).toEqual(
      session,
    );
    expect(await studySessionModel.findById(session.id, student.id)).toBeNull();
  });

  it("does not delete a session belonging to another student", async () => {
    const student = await createStudent("study-session-delete-owner");
    const otherStudent = await createStudent("study-session-delete-other");
    const session = await createStudySession(student.id);
    expect(
      await studySessionModel.remove(session.id, otherStudent.id),
    ).toBeNull();
    expect(
      await studySessionModel.findById(session.id, student.id),
    ).not.toBeNull();
  });

  it("returns null for a session that does not exist", async () => {
    expect(await studySessionModel.findById(missingId, missingId)).toBeNull();
    expect(
      await studySessionModel.update(missingId, missingId, {
        title: "Missing",
      }),
    ).toBeNull();
    expect(await studySessionModel.remove(missingId, missingId)).toBeNull();
  });
});
