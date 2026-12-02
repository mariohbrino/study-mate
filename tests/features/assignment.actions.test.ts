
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
  removeAssignment,
  storeAssignment,
  updateAssignment,
} from "@/actions/assignment.actions";
import { getAuthStudent } from "@/domains/student.domain";
import { createAssignmentModel } from "@/models/assignment.model";
import { createCourseModel } from "@/models/course.model";
import { createStudentModel } from "@/models/student.model";
import { database } from "@/services/database.service";
import type { Database } from "@/types/database.type";
import { authStudentId } from "@tests/utils/student.util";

vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));

vi.mock("@/domains/student.domain", () => ({
  getAuthStudent: vi.fn(),
}));

describe("Assignment Server Actions", () => {
  let client: Database;
  let studentModel: ReturnType<typeof createStudentModel>;
  let courseModel: ReturnType<typeof createCourseModel>;
  let assignmentModel: ReturnType<typeof createAssignmentModel>;

  beforeAll(() => {
    client = database();
    studentModel = createStudentModel(client);
    courseModel = createCourseModel(client);
    assignmentModel = createAssignmentModel(client);
  });

  beforeEach(async () => {
    await client.$client.query("BEGIN");
    vi.clearAllMocks();
  });

  afterEach(async () => {
    await client.$client.query("ROLLBACK");
  });

  const createAssignment = async () => {
    const student = await studentModel.store({
      id: authStudentId,
      clerkId: "clerk-assignment-test",
      timezone: "UTC",
    });

    const course = await courseModel.store(student.id, {
      name: "WDD430",
    });

    vi.mocked(getAuthStudent).mockResolvedValue(student);

    const assignment = await assignmentModel.store(student.id, {
      title: "Complete WDD430 project",
      description: "Finish the assignment API",
      courseId: course.id,
      dueAt: new Date("2026-12-01T12:00:00.000Z"),
      status: "pending",
    });

    return { student, course, assignment };
  };

  const createFormData = (values: Record<string, string>) => {
    const formData = new FormData();

    Object.entries(values).forEach(([key, value]) => {
      formData.set(key, value);
    });

    return formData;
  };

  const validFormData = (courseId: string) =>
    createFormData({
      title: "New WDD430 assignment",
      description: "Finish the assignment API",
      courseId,
      dueAt: "2026-12-01T12:00:00.000Z",
      status: "pending",
    });

  describe("storeAssignment", () => {
    it("creates an assignment for the authenticated student", async () => {
      const { student, course } = await createAssignment();

      const result = await storeAssignment(validFormData(course.id));

      expect(result.success).toBe(true);

      const storedAssignments = await assignmentModel.get(student.id);

      expect(storedAssignments).toHaveLength(2);
      expect(storedAssignments[1]).toEqual(
        expect.objectContaining({
          title: "New WDD430 assignment",
          courseId: course.id,
        }),
      );
    });

    it("does not create an assignment when unauthenticated", async () => {
      vi.mocked(getAuthStudent).mockResolvedValue(null);

      const result = await storeAssignment(
        validFormData("00000000-0000-4000-8000-000000000003"),
      );

      expect(result.success).toBe(false);
    });

    it("rejects invalid assignment information", async () => {
      await createAssignment();

      const result = await storeAssignment(
        createFormData({ title: "", description: "", courseId: "" }),
      );

      expect(result.success).toBe(false);
    });

    it("does not expose the student ID in its result", async () => {
      const { course } = await createAssignment();

      const result = await storeAssignment(validFormData(course.id));

      expect(result.success).toBe(true);

      if (result.success) {
        expect(result.data).not.toHaveProperty("studentId");
      }
    });
  });

  describe("updateAssignment", () => {
    it("updates an assignment belonging to the authenticated student", async () => {
      const { student, assignment } = await createAssignment();
      const formData = createFormData({
        title: "Updated assignment",
      });

      const result = await updateAssignment(assignment.id, formData);

      expect(result.success).toBe(true);

      const updated = await assignmentModel.findById(
        assignment.id,
        student.id,
      );

      expect(updated?.title).toBe("Updated assignment");
    });

    it("rejects an invalid assignment ID", async () => {
      await createAssignment();

      const result = await updateAssignment(
        "invalid-id",
        createFormData({ title: "Updated assignment" }),
      );

      expect(result.success).toBe(false);
    });

    it("rejects an empty update", async () => {
      await createAssignment();

      const result = await updateAssignment(
        authStudentId,
        new FormData(),
      );

      expect(result.success).toBe(false);
    });

    it("returns not found when the assignment is not owned by the student", async () => {
      await createAssignment();

      const result = await updateAssignment(
        "00000000-0000-4000-8000-000000000099",
        createFormData({ title: "Updated assignment" }),
      );

      expect(result.success).toBe(false);
    });
  });

  describe("removeAssignment", () => {
    it("removes an assignment belonging to the authenticated student", async () => {
      const { student, assignment } = await createAssignment();

      const result = await removeAssignment(assignment.id);

      expect(result.success).toBe(true);
      expect(
        await assignmentModel.findById(assignment.id, student.id),
      ).toBeNull();
      expect(revalidatePath).toHaveBeenCalled();
    });

    it("rejects an invalid assignment ID", async () => {
      const result = await removeAssignment("invalid-id");

      expect(result.success).toBe(false);
    });

    it("returns not found when the assignment is not owned by the student", async () => {
      await createAssignment();

      const result = await removeAssignment(
        "00000000-0000-4000-8000-000000000099",
      );

      expect(result.success).toBe(false);
    });

    it("does not remove an assignment when unauthenticated", async () => {
      vi.mocked(getAuthStudent).mockResolvedValue(null);

      const result = await removeAssignment(
        "00000000-0000-4000-8000-000000000002",
      );

      expect(result.success).toBe(false);
    });
  });
});
