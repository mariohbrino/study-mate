import { auth } from "@clerk/nextjs/server";

import { CreateCourseForm } from "@/components/courses/CreateCourse";

export default async function NewCoursePage() {
  await auth.protect();

  return (
    <main className="bg-muted my-6 flex w-[min(100%-3rem,var(--container-5xl))] grow flex-col gap-4 self-center rounded-2xl p-6 md:my-8">
      <h1 className="text-2xl font-bold">Create Course</h1>
      <CreateCourseForm />
    </main>
  );
}
