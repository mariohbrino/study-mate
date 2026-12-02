import { vi } from "vitest";

import { authStudentId } from "@tests/utils/student.util";

// for testing authenticated routes without requiring a real student session
vi.mock("@/domains/student.domain", () => ({
  getAuthStudent: vi.fn().mockResolvedValue({
    id: authStudentId,
  }),
}));
