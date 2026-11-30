import { getAuthStudent } from "@/domains/student.domain";
import { createCourseModel } from "@/models/course.model";
import { database } from "@/services/database.service";

export async function GET(): Promise<Response> {
  try {
    const authStudent = await getAuthStudent();
    if (!authStudent) {
      return Response.json({ error: "Unauthorized." }, { status: 401 });
    }

    const courseModel = createCourseModel(database());
    const courses = await courseModel.get(authStudent.id);
    return Response.json({ data: courses });
  } catch (error) {
    console.error("Unable to retrieve course records.", error);
    return Response.json(
      { error: "Unable to retrieve course records." },
      { status: 500 },
    );
  }
}
