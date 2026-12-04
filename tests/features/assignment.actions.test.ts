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
} from "@/actions/assignment.action";
import {
  removeAssignment as removeAssignmentResult,
  storeAssignment as storeAssignmentResult,
  updateAssignment as updateAssignmentResult,
} from "@/actions/assignment.actions";
import { getAuthStudent } from "@/domains/student.domain";
import { createAssignmentModel } from "@/models/assignment.model";
import { createCourseModel } from "@/models/course.model";
import { createStudentModel } from "@/models/student.model";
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

describe("assignment server actions", () => {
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
    const student = await studentModel.store({
      id: authStudentId,
      clerkId: `assignment-action-${crypto.randomUUID()}`,
      timezone: "UTC",
    });
    vi.mocked(getAuthStudent).mockResolvedValue(student);
  });

  afterEach(async () => {
    await client.$client.query("ROLLBACK");
    vi.clearAllMocks();
  });

  const createCourse = (studentId: string, name = "Test course") =>
    courseModel.store(studentId, {
      name: `${name} ${crypto.randomUUID()}`,
    });

  const createFormData = (values: Record<string, string>) => {
    const formData = new FormData();
    for (const [key, value] of Object.entries(values)) {
      formData.set(key, value);
    }
    return formData;
  };

  const formValues = (courseId: string, title = "Assignment title") => ({
    title,
    description: "Assignment description",
    status: "pending",
    courseId,
    dueAt: "2026-12-10",
  });

  it("creates an assignment for an owned course and redirects", async () => {
    const course = await createCourse(authStudentId);

    await expect(
      storeAssignment({}, createFormData(formValues(course.id))),
    ).rejects.toThrow("NEXT_REDIRECT:/assignments");

    const [assignment] = await assignmentModel.get(authStudentId);
    expect(assignment.title).toBe("Assignment title");
    expect(assignment.courseId).toBe(course.id);
    expect(revalidatePath).toHaveBeenCalledWith("/assignments");
  });

  it("rejects a course owned by another student", async () => {
    const otherStudent = await studentModel.store({
      clerkId: `assignment-other-${crypto.randomUUID()}`,
      timezone: "UTC",
    });
    const foreignCourse = await createCourse(otherStudent.id);

    const result = await storeAssignment(
      {},
      createFormData(formValues(foreignCourse.id)),
    );

    expect(result.errors?.courseId).toEqual([
      "Select a course that belongs to your account.",
    ]);
    expect(await assignmentModel.get(authStudentId)).toHaveLength(0);
  });

  it("preserves values and returns field errors for invalid form data", async () => {
    const result = await storeAssignment({}, new FormData());

    expect(result.values).toEqual({
      title: "",
      description: "",
      status: "",
      courseId: "",
      dueAt: "",
    });
    expect(result.errors?.title).toEqual(["Title is required."]);
    expect(result.errors?.description).toEqual(["Description is required."]);
  });

  it("updates and deletes only an assignment owned by the student", async () => {
    const course = await createCourse(authStudentId);
    const updatedCourse = await createCourse(authStudentId, "Updated course");
    const assignment = await assignmentModel.store(authStudentId, {
      title: "Existing assignment",
      description: "Existing description",
      status: "pending",
      courseId: course.id,
      dueAt: new Date("2026-12-10T00:00:00.000Z"),
    });
    const updateData = createFormData(
      formValues(updatedCourse.id, "Updated assignment"),
    );
    updateData.set("description", "Updated description");
    updateData.set("status", "completed");
    updateData.set("dueAt", "2026-12-15");

    await expect(
      updateAssignment({}, assignment.id, updateData),
    ).rejects.toThrow("NEXT_REDIRECT:/assignments");
    const updated = await assignmentModel.findById(
      assignment.id,
      authStudentId,
    );
    expect(updated).toEqual(
      expect.objectContaining({
        title: "Updated assignment",
        description: "Updated description",
        status: "completed",
        courseId: updatedCourse.id,
        dueAt: new Date("2026-12-15T00:00:00.000Z"),
      }),
    );

    const otherStudent = await studentModel.store({
      clerkId: `assignment-other-${crypto.randomUUID()}`,
      timezone: "UTC",
    });
    const otherCourse = await createCourse(otherStudent.id);
    const wrongCourseUpdate = await updateAssignment(
      {},
      assignment.id,
      createFormData(formValues(otherCourse.id, "Updated assignment")),
    );
    expect(wrongCourseUpdate.errors?.courseId).toEqual([
      "Select a course that belongs to your account.",
    ]);

    const foreignAssignment = await assignmentModel.store(otherStudent.id, {
      title: "Foreign assignment",
      description: "Foreign description",
      status: "pending",
      courseId: otherCourse.id,
      dueAt: new Date("2026-12-10T00:00:00.000Z"),
    });

    expect(await removeAssignment(foreignAssignment.id)).toEqual({
      message: "Assignment not found.",
    });
    expect(
      await assignmentModel.findById(foreignAssignment.id, otherStudent.id),
    ).toEqual(foreignAssignment);

    await expect(removeAssignment(assignment.id)).rejects.toThrow(
      "NEXT_REDIRECT:/assignments",
    );
    expect(
      await assignmentModel.findById(assignment.id, authStudentId),
    ).toBeNull();
  });

  it("returns Unauthorized for unauthenticated calls to both action contracts", async () => {
    const emptyForm = new FormData();
    vi.mocked(getAuthStudent).mockResolvedValue(null);

    expect(await storeAssignment({}, emptyForm)).toEqual({
      message: "Unauthorized.",
    });
    expect(await updateAssignment({}, "invalid", emptyForm)).toEqual({
      message: "Unauthorized.",
    });
    expect(await removeAssignment("invalid")).toEqual({
      message: "Unauthorized.",
    });

    expect(await storeAssignmentResult(emptyForm)).toEqual({
      success: false,
      error: "Unauthorized.",
    });
    expect(await updateAssignmentResult("invalid", emptyForm)).toEqual({
      success: false,
      error: "Unauthorized.",
    });
    expect(await removeAssignmentResult("invalid")).toEqual({
      success: false,
      error: "Unauthorized.",
    });
  });

  it("keeps the result-action contract and omits the student ID", async () => {
    const course = await createCourse(authStudentId);

    const created = await storeAssignmentResult(
      createFormData(formValues(course.id)),
    );
    expect(created.success).toBe(true);

    if (!created.success) {
      throw new Error(created.error);
    }
    expect(created.data).not.toHaveProperty("studentId");

    const updated = await updateAssignmentResult(
      created.data.id,
      createFormData({ title: "Updated through result action" }),
    );
    expect(updated.success).toBe(true);

    const removed = await removeAssignmentResult(created.data.id);
    expect(removed.success).toBe(true);
  });
});
