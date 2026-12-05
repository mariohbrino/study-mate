import { describe, expect, it } from "vitest";

import { formatCalendarDate } from "@/utils/data-format.util";

describe("formatCalendarDate", () => {
  it("formats a calendar date in UTC without shifting the day", () => {
    expect(formatCalendarDate("2026-12-10")).toBe(
      "Thursday, December 10, 2026",
    );
  });

  it("returns an empty string for invalid dates", () => {
    expect(formatCalendarDate("not-a-date")).toBe("");
  });
});
