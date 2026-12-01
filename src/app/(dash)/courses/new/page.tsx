import { auth } from "@clerk/nextjs/server";
import type { Metadata } from "next";

import { CreateCourseForm } from "@/components/courses/CreateCourse";

export const metadata: Metadata = {
  title: "Create Course",
};

export default async function NewCoursePage() {
  await auth.protect();

  return (
    <main className="bg-muted my-6 w-[min(100%-3rem,var(--container-5xl))] grow self-center rounded-2xl p-6 md:my-8">
      <div className="flex flex-col gap-6">
        <div className="mt-4 flex flex-col gap-1">
          <p className="text-muted-foreground text-sm font-medium tracking-wide uppercase">
            Create a new course
          </p>
          <h1 className="text-foreground text-2xl font-bold">Create Course</h1>
        </div>
        <CreateCourseForm />
      </div>
    </main>
  );
}
