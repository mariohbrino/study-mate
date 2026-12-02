import { assignmentSearchParamsSchema } from "@/schemas/assignments.schema";

export const getValidatedAssignmentParams = async (
  params: Promise<{ id: string }>,
) => {
  const { id } = await params;

  return assignmentSearchParamsSchema.safeParse({ id });
};
