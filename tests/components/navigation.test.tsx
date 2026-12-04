import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { usePathname } from "next/navigation";
import type { ComponentProps, ReactNode } from "react";
import { compile } from "tailwindcss";
import { beforeEach, describe, expect, it, vi } from "vitest";

import Navigation from "@/components/Navigation";

const { authentication } = vi.hoisted(() => ({
  authentication: {
    isLoaded: true,
    isSignedIn: true,
    isUserButtonMounted: true,
  },
}));

vi.mock("next/navigation", () => ({
  usePathname: vi.fn(),
}));

// jsdom cannot navigate, so keep the link's onClick but block the default navigation.
vi.mock("next/link", () => ({
  default: ({
    href,
    onClick,
    children,
    ...props
  }: ComponentProps<"a"> & { href: string }) => (
    <a
      href={href}
      {...props}
      onClick={(event) => {
        onClick?.(event);
        event.preventDefault();
      }}
    >
      {children}
    </a>
  ),
}));

vi.mock("@clerk/nextjs", () => ({
  Show: ({
    when,
    children,
  }: {
    when: "signed-in" | "signed-out";
    children: ReactNode;
  }) =>
    authentication.isLoaded &&
    authentication.isSignedIn === (when === "signed-in") ? (
      <>{children}</>
    ) : null,
  useAuth: () => authentication,
  SignInButton: ({ children }: { children: ReactNode }) => <>{children}</>,
  SignUpButton: ({ children }: { children: ReactNode }) => <>{children}</>,
  UserButton: () =>
    authentication.isUserButtonMounted ? (
      <button aria-label="Open user menu" />
    ) : null,
}));

async function applyTailwindUtilities(
  element: Element,
): Promise<HTMLStyleElement> {
  // jsdom needs generated utilities to check fixed dimensions.
  const compiler = await compile(
    "@theme { --spacing: 0.25rem; } @tailwind utilities;",
  );
  const style = document.createElement("style");
  style.textContent = compiler.build(Array.from(element.classList));
  document.head.append(style);
  return style;
}

describe("navigation component", () => {
  beforeEach(() => {
    vi.mocked(usePathname).mockReturnValue("/");
    authentication.isLoaded = true;
    authentication.isSignedIn = true;
    authentication.isUserButtonMounted = true;
  });

  it("keeps space for the user menu while authentication and the avatar load", async () => {
    authentication.isLoaded = false;
    authentication.isSignedIn = false;
    authentication.isUserButtonMounted = false;

    const { rerender } = render(<Navigation initialSignedIn />);
    const themeButton = screen.getByRole("button", {
      name: /Switch to (light|dark) mode/,
    });
    const menuButton = screen.getByRole("button", {
      name: "Open navigation menu",
    });
    const userMenuSlot = themeButton.nextElementSibling;

    expect(userMenuSlot).not.toBeNull();
    expect(userMenuSlot).not.toBe(menuButton);
    if (!userMenuSlot) throw new Error("Missing user menu slot");
    expect(userMenuSlot.nextElementSibling).toBe(menuButton);

    const style = await applyTailwindUtilities(userMenuSlot);
    try {
      const loadingWidth = getComputedStyle(userMenuSlot).width;
      expect(loadingWidth).not.toMatch(/^(auto)?$/);

      authentication.isLoaded = true;
      authentication.isSignedIn = true;
      rerender(<Navigation initialSignedIn />);

      expect(themeButton.nextElementSibling).toBe(userMenuSlot);
      expect(userMenuSlot.nextElementSibling).toBe(menuButton);
      expect(getComputedStyle(userMenuSlot).width).toBe(loadingWidth);

      authentication.isUserButtonMounted = true;
      rerender(<Navigation initialSignedIn />);

      expect(
        screen.getByRole("button", { name: "Open user menu" }).parentElement,
      ).toBe(userMenuSlot);
      expect(getComputedStyle(userMenuSlot).width).toBe(loadingWidth);
    } finally {
      style.remove();
    }
  });

  it("keeps the mobile menu button the same width when opened", async () => {
    const user = userEvent.setup();
    render(<Navigation initialSignedIn />);
    const menuButton = screen.getByRole("button", {
      name: "Open navigation menu",
    });
    const style = await applyTailwindUtilities(menuButton);

    try {
      const closedWidth = getComputedStyle(menuButton).width;
      expect(closedWidth).not.toMatch(/^(auto)?$/);

      await user.click(menuButton);

      expect(menuButton).toHaveAttribute("aria-expanded", "true");
      expect(getComputedStyle(menuButton).width).toBe(closedWidth);
    } finally {
      style.remove();
    }
  });

  it("shows sign-in controls instead of the user menu when signed out", () => {
    authentication.isSignedIn = false;
    render(<Navigation initialSignedIn={false} />);

    expect(screen.getByRole("link", { name: "Sign In" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Sign Up" })).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Open user menu" }),
    ).not.toBeInTheDocument();
  });

  it("shows sign-in controls, not an avatar placeholder, for guests before authentication loads", () => {
    authentication.isLoaded = false;
    authentication.isSignedIn = false;
    const { container } = render(<Navigation initialSignedIn={false} />);

    expect(screen.getByRole("link", { name: "Sign In" })).toBeInTheDocument();
    expect(container.querySelector(".animate-pulse")).toBeNull();
  });

  it("displays all navigation links", () => {
    render(<Navigation initialSignedIn />);

    const navigation = screen.getByRole("navigation", {
      name: "Main navigation",
    });
    expect(navigation).toBeInTheDocument();
    expect(
      within(navigation).getByRole("link", { name: "Study Sessions" }),
    ).toHaveAttribute("href", "/study-sessions");
  });

  it("closes the mobile menu when clicking the Study Mate logo", async () => {
    const user = userEvent.setup();

    render(<Navigation initialSignedIn />);

    await user.click(
      screen.getByRole("button", { name: "Open navigation menu" }),
    );

    await user.click(screen.getByRole("link", { name: "Study Mate" }));

    expect(
      screen.queryByRole("navigation", { name: "Mobile navigation" }),
    ).not.toBeInTheDocument();
  });

  it("marks the current page as active", () => {
    vi.mocked(usePathname).mockReturnValue("/assignments");

    render(<Navigation initialSignedIn />);

    expect(screen.getByRole("link", { name: "Assignments" })).toHaveAttribute(
      "aria-current",
      "page",
    );
  });

  it("opens the mobile navigation menu", async () => {
    const user = userEvent.setup();

    render(<Navigation initialSignedIn />);

    await user.click(
      screen.getByRole("button", { name: "Open navigation menu" }),
    );

    expect(
      screen.getByRole("navigation", { name: "Mobile navigation" }),
    ).toBeInTheDocument();
  });

  it("closes the mobile menu after selecting a link", async () => {
    const user = userEvent.setup();

    render(<Navigation initialSignedIn />);

    await user.click(
      screen.getByRole("button", { name: "Open navigation menu" }),
    );

    const mobileNavigation = screen.getByRole("navigation", {
      name: "Mobile navigation",
    });

    await user.click(
      within(mobileNavigation).getByRole("link", { name: "Assignments" }),
    );

    expect(
      screen.queryByRole("navigation", { name: "Mobile navigation" }),
    ).not.toBeInTheDocument();
  });
});
