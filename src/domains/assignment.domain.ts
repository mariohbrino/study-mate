import { createAssignmentModel } from "@/models/assignment.model";
import { database } from "@/services/database.service";

export const isDuplicateAssignment = async (
  title: string,
  studentId: string,
  excludeId?: string,
) => {
  const assignmentModel = createAssignmentModel(database());
  const assignment = await assignmentModel.findByTitle(
    title,
    studentId,
    excludeId,
  );
  return !assignment;
};
