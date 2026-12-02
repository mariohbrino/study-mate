
import { getAuthStudent } from "@/domains/student.domain";
import { createAssignmentModel } from "@/models/assignment.model";
import { database } from "@/services/database.service";
import { getValidatedAssignmentParams } from "@/utils/assignment.util";

type AssignmentRouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(
  _request: Request,
  context: AssignmentRouteContext,
): Promise<Response> {
  try {
    const authenticatedStudent = await getAuthStudent();

    if (!authenticatedStudent) {
      return Response.json({ error: "Unauthorized." }, { status: 401 });
    }

    const validation = await getValidatedAssignmentParams(context.params);

    if (!validation.success) {
      return Response.json(
        { error: "A valid assignment ID is required." },
        { status: 400 },
      );
    }

    const assignmentModel = createAssignmentModel(database());

    const assignment = await assignmentModel.findByIdSafe(
      validation.data.id,
      authenticatedStudent.id,
    );

    if (!assignment) {
      return Response.json({ error: "Assignment not found." }, { status: 404 });
    }

    return Response.json({ data: assignment });
  } catch (error) {
    console.error("Unable to retrieve the assignment.", error);

    return Response.json(
      { error: "Unable to retrieve the assignment." },
      { status: 500 },
    );
  }
}
