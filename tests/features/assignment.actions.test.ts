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
    await studentModel.store({
      id: authStudentId,
      clerkId: `assignment-action-${crypto.randomUUID()}`,
      timezone: "UTC",
    });
  });

  afterEach(async () => {
    await client.$client.query("ROLLBACK");
  });

  const createCourse = (studentId: string, name = "Test course") =>
    courseModel.store(studentId, {
      name: `${name} ${crypto.randomUUID()}`,
    });

  const assignmentFormData = (courseId: string, title = "Assignment title") => {
    const formData = new FormData();
    formData.set("title", title);
    formData.set("description", "Assignment description");
    formData.set("status", "pending");
    formData.set("courseId", courseId);
    formData.set("dueDate", "2026-12-10");
    return formData;
  };

  it("creates an assignment for a course owned by the student", async () => {
    const course = await createCourse(authStudentId);

    await expect(
      storeAssignment({}, assignmentFormData(course.id)),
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
      assignmentFormData(foreignCourse.id),
    );

    expect(result.errors?.courseId).toEqual([
      "Select a course that belongs to your account.",
    ]);
    expect(await assignmentModel.get(authStudentId)).toHaveLength(0);
  });

  it("preserves submitted values and returns field errors", async () => {
    const result = await storeAssignment({}, new FormData());

    expect(result.values).toEqual({
      title: "",
      description: "",
      status: "",
      courseId: "",
      dueDate: "",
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
      dueDate: "2026-12-10",
    });
    const updateData = assignmentFormData(
      updatedCourse.id,
      "Updated assignment",
    );
    updateData.set("description", "Updated description");
    updateData.set("status", "completed");
    updateData.set("dueDate", "2026-12-15");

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
        dueDate: "2026-12-15",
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
      assignmentFormData(otherCourse.id, "Updated assignment"),
    );
    expect(wrongCourseUpdate.errors?.courseId).toEqual([
      "Select a course that belongs to your account.",
    ]);

    const foreignAssignment = await assignmentModel.store(otherStudent.id, {
      title: "Foreign assignment",
      description: "Foreign description",
      status: "pending",
      courseId: otherCourse.id,
      dueDate: "2026-12-10",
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

  it("returns Unauthorized for unauthenticated action calls", async () => {
    vi.mocked(getAuthStudent).mockResolvedValueOnce(null);
    expect(await storeAssignment({}, new FormData())).toEqual({
      message: "Unauthorized.",
    });

    vi.mocked(getAuthStudent).mockResolvedValueOnce(null);
    expect(await updateAssignment({}, "invalid", new FormData())).toEqual({
      message: "Unauthorized.",
    });

    vi.mocked(getAuthStudent).mockResolvedValueOnce(null);
    expect(await removeAssignment("invalid")).toEqual({
      message: "Unauthorized.",
    });
  });
});
