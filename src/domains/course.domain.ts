import { createCourseModel } from "@/models/course.model";
import { database } from "@/services/database.service";

export const isDuplicateCourse = async (name: string, studentId: string) => {
  const courseModel = createCourseModel(database());
  const course = await courseModel.findByName(name, studentId);
  return !course;
};
