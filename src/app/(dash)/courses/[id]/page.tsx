import { auth } from "@clerk/nextjs/server";
import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { z } from "zod";

import { RemoveCourse } from "@/components/courses/RemoveCourse";
import { EditButton } from "@/components/ui/EditButton";
import { Course } from "@/types/course.type";
import { getBaseUrl } from "@/utils/base-url.util";
import { formatDate } from "@/utils/data-format.util";

export const metadata: Metadata = {
  title: "Course Details",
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

export default async function CoursesPage({ params }: RouteParams) {
  await auth.protect();
  const { id } = await params;

  const parsedId = await idSchema.safeParseAsync({ id });
  if (!parsedId.success) {
    notFound();
  }
  const course = await getCourse(parsedId.data.id);
  if (!course) {
    notFound();
  }
  const details: { label: string; value: string; dateTime?: string }[] = [
    { label: "Name", value: course.name },
    {
      label: "Created",
      value: formatDate(course.createdAt),
      dateTime: new Date(course.createdAt).toISOString(),
    },
    {
      label: "Last updated",
      value: formatDate(course.updatedAt),
      dateTime: new Date(course.updatedAt).toISOString(),
    },
  ];

  return (
    <Suspense fallback={null}>
      <main className="bg-muted my-6 w-[min(100%-3rem,var(--container-5xl))] grow self-center rounded-2xl p-6 md:my-8">
        <header className="mt-4 flex flex-col gap-1 md:flex-row md:items-center md:justify-between">
          <div className="">
            <p className="text-muted-foreground text-sm font-medium tracking-wide uppercase">
              Course Details
            </p>
            <h1 className="text-3xl font-bold wrap-break-word">
              {course.name}
            </h1>
          </div>
          <div className="flex flex-row items-center">
            <EditButton
              link={`/courses/${course.id}/edit`}
              label="Edit course"
            />
            <RemoveCourse id={course.id} />
          </div>
        </header>
        <section
          aria-label="Course information"
          className="bg-card border-border mt-8 rounded-lg border p-6 shadow-sm"
        >
          <dl className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {details.map(({ label, value, dateTime }) => (
              <div className="flex flex-col gap-1" key={label}>
                <dt className="text-muted-foreground text-sm font-medium">
                  {label}
                </dt>
                <dd className="text-base wrap-break-word">
                  {dateTime ? <time dateTime={dateTime}>{value}</time> : value}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </main>
    </Suspense>
  );
}
