
import { getAuthStudent } from "@/domains/student.domain";
import { createAssignmentModel } from "@/models/assignment.model";
import { database } from "@/services/database.service";

export async function GET(): Promise<Response> {
  try {
    const authenticatedStudent = await getAuthStudent();

    if (!authenticatedStudent) {
      return Response.json({ error: "Unauthorized." }, { status: 401 });
    }

    const assignmentModel = createAssignmentModel(database());

    const assignments = await assignmentModel.getSafe(
      authenticatedStudent.id,
    );

    return Response.json({ data: assignments });
  } catch (error) {
    console.error("Unable to retrieve assignments.", error);

    return Response.json(
      { error: "Unable to retrieve assignments." },
      { status: 500 },
    );
  }
}
