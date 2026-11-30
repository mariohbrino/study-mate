import type { Course } from "@/types/course.type";
import type { Student } from "@/types/student.type";

type StudentInfoPayload = {
  data: Omit<Student, "id" | "createdAt" | "updatedAt">;
  courses: Pick<Course, "name">[];
};

export const studentsData: StudentInfoPayload[] = [
  {
    data: {
      clerkId: "clerk-id-test-data-1",
      timezone: "UTC",
    },
    courses: [
      { name: "Test Course 1" },
      { name: "Test Course 2" },
      { name: "Test Course 3" },
    ],
  },
  {
    data: {
      clerkId: "clerk-id-test-data-2",
      timezone: "UTC",
    },
    courses: [
      { name: "Test Course 4" },
      { name: "Test Course 5" },
      { name: "Test Course 6" },
    ],
  },
];
