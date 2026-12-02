import { auth } from "@clerk/nextjs/server";
import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { z } from "zod";

import { EditCourseForm } from "@/components/courses/EditCourse";
import { Course } from "@/types/course.type";
import { getBaseUrl } from "@/utils/base-url.util";

export const metadata: Metadata = {
  title: "Edit Course",
};

type RouteParams = {
  params: Promise<{ id: string }>;
};

const idSchema = z.object({
  id: z.uuid(),
});

const getCourse = async (id: string) => {
  const endpointUrl: string = `${await getBaseUrl()}/api/courses/${id}`;
  const endpointWithParams = new URL(endpointUrl);

  try {
    const response = await fetch(endpointWithParams.toString(), {
      headers: { cookie: (await headers()).get("cookie") ?? "" },
    });
    if (response.status === 404) {
      return null;
    }
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }
    const { data } = (await response.json()) as { data: Course };
    return data;
  } catch (error) {
    console.error("Failed to fetch course:", error);
  }
  return null;
};

export default async function CourseEditPage({ params }: RouteParams) {
  await auth.protect();
  const validated = await idSchema.safeParseAsync(await params);

  if (!validated.success) {
    notFound();
  }

  const { id } = validated.data;
  const course = await getCourse(id);

  if (!course) {
    notFound();
  }

  return (
    <main className="bg-muted my-6 w-[min(100%-3rem,var(--container-5xl))] grow self-center rounded-2xl p-6 md:my-8">
      <div className="flex flex-col gap-6">
        <div className="mt-4 flex flex-col gap-1">
          <p className="text-muted-foreground text-sm font-medium tracking-wide uppercase">
            Course Details
          </p>
          <h1 className="text-foreground text-2xl font-bold">Edit Course</h1>
        </div>
        <EditCourseForm course={course} />
      </div>
    </main>
  );
}
