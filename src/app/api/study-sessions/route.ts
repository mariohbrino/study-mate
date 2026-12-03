import { type NextRequest, NextResponse } from "next/server";

import { getAuthStudent } from "@/domains/student.domain";
import { createStudySessionModel } from "@/models/study-session.model";
import { studySessionQuerySchema } from "@/schemas/study-session.schema";
import { database } from "@/services/database.service";

export async function GET(request: NextRequest): Promise<Response> {
  try {
    const authenticatedStudent = await getAuthStudent();
    if (!authenticatedStudent) {
      return Response.json({ error: "Unauthorized." }, { status: 401 });
    }

    const validated = studySessionQuerySchema.safeParse(
      Object.fromEntries(new URL(request.url).searchParams),
    );
    if (!validated.success) {
      return NextResponse.json(
        {
          error: "Invalid request parameters.",
          errors: validated.error.issues,
        },
        { status: 400 },
      );
    }

    const { page, limit, query } = validated.data;
    const studySessionModel = createStudySessionModel(database());
    const studySessions = await studySessionModel.get(
      authenticatedStudent.id,
      page,
      limit,
      query,
      authenticatedStudent.timezone,
    );

    return Response.json(studySessions);
  } catch (error) {
    console.error("An error occurred while retrieving study sessions:", error);
    return Response.json(
      { error: "Unable to retrieve study sessions." },
      { status: 500 },
    );
  }
}
