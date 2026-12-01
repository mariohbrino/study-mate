import { type NextRequest, NextResponse } from "next/server";

import { getAuthStudent } from "@/domains/student.domain";
import { createCourseModel } from "@/models/course.model";
import { paginationSchema } from "@/schemas/pagination.schema";
import { database } from "@/services/database.service";

export async function GET(request: NextRequest): Promise<Response> {
  try {
    const authStudent = await getAuthStudent();
    if (!authStudent) {
      return Response.json({ error: "Unauthorized." }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const validated = paginationSchema.safeParse(
      Object.fromEntries(searchParams),
    );
    if (!validated.success) {
      return NextResponse.json(
        { error: "Invalid request parameters", errors: validated.error.issues },
        { status: 400 },
      );
    }

    const courseModel = createCourseModel(database());
    const courses = await courseModel.get(
      authStudent.id,
      validated.data.page,
      validated.data.limit,
      validated.data.query,
    );
    return Response.json(courses);
  } catch (error) {
    console.error("Unable to retrieve course records.", error);
    return Response.json(
      { error: "Unable to retrieve course records." },
      { status: 500 },
    );
  }
}
