import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import AssignmentForm from "@/components/assignments/AssignmentForm";
import type { Course } from "@/types/course.type";

const { storeAssignment } = vi.hoisted(() => ({
  storeAssignment: vi.fn(),
}));

vi.mock("@/actions/assignment.action", () => ({
  storeAssignment,
  updateAssignment: vi.fn(),
}));

const course: Course = {
  id: "00000000-0000-4000-8000-000000000001",
  studentId: "00000000-0000-4000-8000-000000000002",
  name: "Biology",
  createdAt: new Date("2026-01-01T00:00:00.000Z"),
  updatedAt: new Date("2026-01-01T00:00:00.000Z"),
};

describe("AssignmentForm", () => {
  beforeEach(() => {
    storeAssignment.mockReset();
  });

  it("keeps submitted values visible when validation fails", async () => {
    storeAssignment.mockResolvedValue({
      message: "Please fix the errors below and try again.",
      values: {
        title: "Read chapter 4",
        description: "Prepare notes",
        status: "pending",
        courseId: course.id,
        dueDate: "2026-12-10",
      },
      errors: { title: ["An assignment with this title already exists."] },
    });

    const user = userEvent.setup();
    const { container } = render(<AssignmentForm courses={[course]} />);
    const title = screen.getByRole("textbox", { name: "Title" });
    await user.type(title, "Read chapter 4");
    const form = container.querySelector("form");
    if (!form) {
      throw new Error("Assignment form was not rendered.");
    }
    fireEvent.submit(form);

    expect(
      await screen.findByText("An assignment with this title already exists."),
    ).toBeInTheDocument();
    await waitFor(() => {
      expect(title).toHaveValue("Read chapter 4");
    });
  });
});
