import { describe, expect, it } from "vitest";

import {
  studySessionFormSchema,
  studySessionListParamsSchema,
  studySessionQuerySchema,
  studySessionSearchParamsSchema,
  studySessionUpdateFormSchema,
} from "@/schemas/study-session.schema";

const validSession = {
  title: "Review database concepts",
  subject: "Computer Science",
  status: "pending",
  scheduledAt: "2026-12-01T10:00:00.000Z",
  durationMinutes: "60",
};

describe("study session schemas", () => {
  it("accepts valid study session form data and allowed statuses", () => {
    expect(studySessionFormSchema.safeParse(validSession).success).toBe(true);
    for (const status of ["pending", "in_progress", "completed"]) {
      expect(
        studySessionFormSchema.safeParse({ ...validSession, status }).success,
      ).toBe(true);
    }
    expect(
      studySessionFormSchema.safeParse({ ...validSession, status: "invalid" })
        .success,
    ).toBe(false);
  });

  it("rejects an empty title or subject", () => {
    expect(
      studySessionFormSchema.safeParse({ ...validSession, title: " " }).success,
    ).toBe(false);
    expect(
      studySessionFormSchema.safeParse({ ...validSession, subject: " " })
        .success,
    ).toBe(false);
  });

  it("rejects a missing or invalid scheduled date", () => {
    expect(
      studySessionFormSchema.safeParse({ ...validSession, scheduledAt: "" })
        .success,
    ).toBe(false);
    expect(
      studySessionFormSchema.safeParse({
        ...validSession,
        scheduledAt: "not-a-date",
      }).success,
    ).toBe(false);
  });

  it("rejects a non-positive or non-numeric duration", () => {
    expect(
      studySessionFormSchema.safeParse({
        ...validSession,
        durationMinutes: "0",
      }).success,
    ).toBe(false);
    expect(
      studySessionFormSchema.safeParse({
        ...validSession,
        durationMinutes: "one hour",
      }).success,
    ).toBe(false);
  });

  it("accepts an optional linked assignment", () => {
    expect(
      studySessionFormSchema.safeParse({
        ...validSession,
        assignmentId: "00000000-0000-4000-8000-000000000002",
      }).success,
    ).toBe(true);
  });

  it("accepts valid list and item search parameters", () => {
    expect(
      studySessionListParamsSchema.safeParse({
        studentId: "00000000-0000-4000-8000-000000000001",
      }).success,
    ).toBe(true);
    expect(
      studySessionSearchParamsSchema.safeParse({
        id: "00000000-0000-4000-8000-000000000003",
      }).success,
    ).toBe(true);
  });

  it("validates list filters and pagination", () => {
    expect(
      studySessionQuerySchema.safeParse({
        page: "2",
        limit: "10",
        search: "database",
        status: "completed",
        date: "2026-12-01",
      }).success,
    ).toBe(true);
    expect(studySessionQuerySchema.safeParse({ page: "0" }).success).toBe(
      false,
    );
    expect(
      studySessionQuerySchema.safeParse({ status: "unknown" }).success,
    ).toBe(false);
  });

  it("requires at least one valid field for updates", () => {
    expect(studySessionUpdateFormSchema.safeParse({}).success).toBe(false);
    expect(
      studySessionUpdateFormSchema.safeParse({ title: "Updated title" })
        .success,
    ).toBe(true);
  });
});
