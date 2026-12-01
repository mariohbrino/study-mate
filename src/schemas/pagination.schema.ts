import { z } from "zod";

import {
  DEFAULT_PAGE,
  DEFAULT_PAGINATION_LIMIT,
  PAGINATION_LIMITS,
} from "@/utils/pagination.util";

export const paginationSchema = <T extends z.ZodRawShape>(filters: T) => {
  const paginationShape = z.object({
    page: z.coerce
      .number({ error: "Pagination page must be a valid number" })
      .int({ error: "Pagination page must be an integer" })
      .min(1, { error: "Pagination page minimum is 1" })
      .default(DEFAULT_PAGE),
    query: z.object(filters),
    limit: z.coerce
      .number({ error: "Invalid limit parameter" })
      .refine((value) => PAGINATION_LIMITS.some((limit) => limit === value), {
        message: `Limit must be one of the following values: ${PAGINATION_LIMITS.join(", ")}`,
      })
      .default(DEFAULT_PAGINATION_LIMIT),
  });

  // Filters arrive flat in the URL (?page=1&name=foo); expose them nested under `query`.
  return z.preprocess(
    (input) =>
      typeof input === "object" && input !== null
        ? { ...input, query: input }
        : input,
    paginationShape,
  );
};
