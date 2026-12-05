import { fireEvent, render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import AssignmentContent from "@/components/assignments/AssignmentContent";

const { push, searchParams } = vi.hoisted(() => ({
  push: vi.fn(),
  searchParams: new URLSearchParams("page=2&limit=5&q=essay"),
}));

vi.mock("next/navigation", () => ({
  usePathname: vi.fn(() => "/assignments"),
  useRouter: vi.fn(() => ({ push })),
  useSearchParams: vi.fn(() => searchParams),
}));

const renderContent = () => {
  const list: ReactNode = <p>Card assignments</p>;
  const table: ReactNode = <p>Table assignments</p>;
  return render(
    <AssignmentContent
      list={list}
      table={table}
      courses={[]}
      viewMode="list"
      filters={{ q: "essay" }}
    />,
  );
};

describe("AssignmentContent", () => {
  beforeEach(() => {
    push.mockClear();
  });

  it("uses card view by default", () => {
    renderContent();

    expect(screen.getByText("Card assignments")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Card view" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });

  it("preserves pagination and filters when switching layout", () => {
    renderContent();

    fireEvent.click(screen.getByRole("button", { name: "Table view" }));

    expect(push).toHaveBeenCalledWith(
      "/assignments?page=2&limit=5&q=essay&view=table",
      { scroll: false },
    );
  });
});
