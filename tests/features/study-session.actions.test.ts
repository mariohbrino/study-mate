import { revalidatePath } from "next/cache";
import {
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";

import {
  removeStudySession,
  storeStudySession,
  updateStudySession,
} from "@/actions/study-session.actions";
import { getAuthStudent } from "@/domains/student.domain";
import { createAssignmentModel } from "@/models/assignment.model";
import { createCourseModel } from "@/models/course.model";
import { createStudentModel } from "@/models/student.model";
import { createStudySessionModel } from "@/models/study-session.model";
import { database } from "@/services/database.service";
import type { Database } from "@/types/database.type";
import { authStudentId } from "@tests/utils/student.util";

vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));
vi.mock("next/navigation", () => ({
  redirect: vi.fn((path: string) => {
    throw new Error(`NEXT_REDIRECT:${path}`);
  }),
}));
vi.mock("@/domains/student.domain", () => ({
  getAuthStudent: vi.fn(),
}));

describe("study session server actions", () => {
  let client: Database;
  let studentModel: ReturnType<typeof createStudentModel>;
  let courseModel: ReturnType<typeof createCourseModel>;
  let sessionModel: ReturnType<typeof createStudySessionModel>;

  beforeAll(() => {
    client = database();
    studentModel = createStudentModel(client);
    courseModel = createCourseModel(client);
    sessionModel = createStudySessionModel(client);
  });

  beforeEach(async () => {
    await client.$client.query("BEGIN");
    const student = await studentModel.store({
      id: authStudentId,
      clerkId: `study-session-action-${crypto.randomUUID()}`,
      timezone: "UTC",
    });
    vi.mocked(getAuthStudent).mockResolvedValue(student);
  });

  afterEach(async () => {
    await client.$client.query("ROLLBACK");
    vi.clearAllMocks();
  });

  const validForm = (overrides: Record<string, string> = {}) => {
    const formData = new FormData();
    formData.set("title", "Action-created session");
    formData.set("subject", "History");
    formData.set("status", "pending");
    formData.set("scheduledAt", "2026-12-01T10:00");
    formData.set("durationMinutes", "45");
    for (const [key, value] of Object.entries(overrides))
      formData.set(key, value);
    return formData;
  };

  const createAssignment = async (studentId: string) => {
    const course = await courseModel.store(studentId, {
      name: `Course ${crypto.randomUUID()}`,
    });
    return createAssignmentModel(client).store(studentId, {
      title: `Assignment ${crypto.randomUUID()}`,
      description: "Description",
      courseId: course.id,
      status: "pending",
      dueAt: new Date("2026-12-05T10:00:00.000Z"),
    });
  };

  it("creates a study session, revalidates and redirects", async () => {
    await expect(storeStudySession({}, validForm())).rejects.toThrow(
      "NEXT_REDIRECT:/study-sessions",
    );
    const result = await sessionModel.get(authStudentId);
    expect(result.data).toHaveLength(1);
    expect(result.data[0].title).toBe("Action-created session");
    expect(revalidatePath).toHaveBeenCalledWith("/study-sessions");
  });

  it("returns field validation errors for invalid form data", async () => {
    const result = await storeStudySession({}, new FormData());
    expect(result.message).toBe("Please fix the errors below and try again.");
    expect(result.errors?.title).toEqual(["Title is required."]);
    expect(result.errors?.subject).toEqual(["Subject is required."]);
    expect(result.values?.title).toBe("");
  });

  it("updates a study session and redirects", async () => {
    const original = await sessionModel.store(authStudentId, {
      title: "Before update",
      subject: "History",
      status: "pending",
      scheduledAt: new Date("2026-12-01T10:00:00.000Z"),
      durationMinutes: "30",
    });

    await expect(
      updateStudySession(
        {},
        original.id,
        validForm({
          title: "After update",
          subject: "Geography",
          status: "completed",
          durationMinutes: "90",
        }),
      ),
    ).rejects.toThrow("NEXT_REDIRECT:/study-sessions");

    const updated = await sessionModel.findById(original.id, authStudentId);
    expect(updated?.title).toBe("After update");
    expect(updated?.subject).toBe("Geography");
    expect(updated?.status).toBe("completed");
    expect(updated?.durationMinutes).toBe("90");
  });

  it("removes an owned study session and redirects", async () => {
    const session = await sessionModel.store(authStudentId, {
      title: "To remove",
      subject: "History",
      status: "pending",
      scheduledAt: new Date("2026-12-01T10:00:00.000Z"),
      durationMinutes: "30",
    });

    await expect(removeStudySession({}, session.id)).rejects.toThrow(
      "NEXT_REDIRECT:/study-sessions",
    );
    expect(await sessionModel.findById(session.id, authStudentId)).toBeNull();
  });

  it("links an assignment owned by the authenticated student", async () => {
    const assignment = await createAssignment(authStudentId);
    await expect(
      storeStudySession({}, validForm({ assignmentId: assignment.id })),
    ).rejects.toThrow("NEXT_REDIRECT:/study-sessions");
    const sessions = await sessionModel.get(authStudentId);
    expect(sessions.data[0].assignmentId).toBe(assignment.id);
  });

  it("rejects another student's assignment", async () => {
    const otherStudent = await studentModel.store({
      clerkId: `study-session-other-${crypto.randomUUID()}`,
      timezone: "UTC",
    });
    const foreignAssignment = await createAssignment(otherStudent.id);
    const result = await storeStudySession(
      {},
      validForm({ assignmentId: foreignAssignment.id }),
    );
    expect(result.errors?.assignmentId).toEqual([
      "Please select one of your own assignments.",
    ]);
    expect(result.message).toBe("The selected assignment is not available.");
  });

  it("rejects another student's assignment on update", async () => {
    const original = await sessionModel.store(authStudentId, {
      title: "Owned session",
      subject: "History",
      status: "pending",
      scheduledAt: new Date("2026-12-01T10:00:00.000Z"),
      durationMinutes: "30",
    });
    const otherStudent = await studentModel.store({
      clerkId: `study-session-other-update-${crypto.randomUUID()}`,
      timezone: "UTC",
    });
    const foreignAssignment = await createAssignment(otherStudent.id);

    const result = await updateStudySession(
      {},
      original.id,
      validForm({ assignmentId: foreignAssignment.id }),
    );
    expect(result.errors?.assignmentId).toEqual([
      "Please select one of your own assignments.",
    ]);
  });

  it("rejects create, update, and delete when unauthenticated", async () => {
    const session = await sessionModel.store(authStudentId, {
      title: "Unauthenticated access check",
      subject: "History",
      status: "pending",
      scheduledAt: new Date("2026-12-01T10:00:00.000Z"),
      durationMinutes: "30",
    });
    vi.mocked(getAuthStudent).mockResolvedValue(null);

    const createResult = await storeStudySession({}, validForm());
    const updateResult = await updateStudySession(
      {},
      session.id,
      validForm({ title: "Unauthorized update" }),
    );
    const removeResult = await removeStudySession({}, session.id);

    expect(createResult.message).toBe("Unauthorized.");
    expect(updateResult.message).toBe("Unauthorized.");
    expect(removeResult.message).toBe("Unauthorized.");
    expect(
      (await sessionModel.findById(session.id, authStudentId))?.title,
    ).toBe("Unauthenticated access check");
  });

  it("does not allow a student to update or delete another student's session", async () => {
    const otherStudent = await studentModel.store({
      clerkId: `study-session-owner-${crypto.randomUUID()}`,
      timezone: "UTC",
    });
    const foreignSession = await sessionModel.store(otherStudent.id, {
      title: "Another student's session",
      subject: "History",
      status: "pending",
      scheduledAt: new Date("2026-12-01T10:00:00.000Z"),
      durationMinutes: "30",
    });

    const updateResult = await updateStudySession(
      {},
      foreignSession.id,
      validForm({ title: "Attempted takeover" }),
    );
    const removeResult = await removeStudySession({}, foreignSession.id);

    expect(updateResult.message).toBe("Study session not found.");
    expect(removeResult.message).toBe("Study session not found.");
    expect(
      (await sessionModel.findById(foreignSession.id, otherStudent.id))?.title,
    ).toBe("Another student's session");
  });

  it("rejects invalid identifiers for update and remove", async () => {
    const updateResult = await updateStudySession({}, "invalid", validForm());
    const removeResult = await removeStudySession({}, "invalid");
    expect(updateResult.message).toBe("Invalid study session ID.");
    expect(removeResult.message).toBe("Invalid study session ID.");
  });
});
