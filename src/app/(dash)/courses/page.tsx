import { auth } from "@clerk/nextjs/server";
import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import { Suspense } from "react";

import CourseContent from "@/components/courses/CourseContent";
import ErrorCard from "@/components/ErrorCard";
import Pagination from "@/components/Pagination";
import { courseQuerySchema } from "@/schemas/course.schema";
import type { Course, CourseQuery } from "@/types/course.type";
import { PaginationResponse } from "@/types/pagination.type";
import { getBaseUrl } from "@/utils/base-url.util";
import { PAGINATION_LIMITS } from "@/utils/pagination.util";

export const metadata: Metadata = {
  title: "Courses",
};

type SearchParams = Promise<{
  page?: string;
  limit?: string;
  name?: string;
}>;

type PaginationParams = CourseQuery;

const MAIN_CLASSES =
  "bg-muted my-6 w-[min(100%-3rem,var(--container-5xl))] grow self-center rounded-2xl flex flex-col gap-4 p-6 md:my-8";

interface PageProps {
  searchParams: SearchParams;
}

type CoursesResult =
  | { ok: true; courses: PaginationResponse<Course> }
  | { ok: false; status: number; message: string };

const toQueryString = ({ query, ...pagination }: PaginationParams) => {
  return new URLSearchParams(
    Object.entries({ ...pagination, ...query }).map(([key, value]) => [
      key,
      String(value),
    ]),
  ).toString();
};

const getCourses = async (params: PaginationParams): Promise<CoursesResult> => {
  const endpointWithParams = new URL(`${await getBaseUrl()}/api/courses`);
  endpointWithParams.search = toQueryString(params);

  try {
    const response = await fetch(endpointWithParams.toString(), {
      headers: { cookie: (await headers()).get("cookie") ?? "" },
    });
    if (!response.ok) {
      const body = await response.json().catch(() => null);
      return {
        ok: false,
        status: response.status,
        message: body?.error ?? "Unable to load courses.",
      };
    }
    return { ok: true, courses: await response.json() };
  } catch (error) {
    console.error("Failed to fetch courses:", error);
    return { ok: false, status: 500, message: "Unable to load courses." };
  }
};

export default async function CoursesPage({ searchParams }: PageProps) {
  await auth.protect();

  const validated = courseQuerySchema.safeParse(await searchParams);
  if (!validated.success) {
    return (
      <main className={MAIN_CLASSES}>
        <h1 className="text-2xl font-bold">Courses</h1>
        <ErrorCard
          title="Invalid request parameters"
          description="Please fix the following and try again:"
          messages={validated.error.issues.map((issue) => issue.message)}
          action={{ href: "/courses", label: "Reset filters" }}
        />
      </main>
    );
  }

  const viewMode = validated.data.query.view;

  const result = await getCourses(validated.data);
  if (!result.ok) {
    return (
      <main className={MAIN_CLASSES}>
        <h1 className="text-2xl font-bold">Courses</h1>
        <ErrorCard
          title="Unable to load courses"
          description={result.message}
          action={{
            href: `/courses?${toQueryString(validated.data)}`,
            label: "Try again",
          }}
        />
      </main>
    );
  }
  const { courses } = result;
  if (validated.data.page > 1 && courses.data.length === 0) {
    return (
      <main className={MAIN_CLASSES}>
        <h1 className="text-2xl font-bold">Courses</h1>
        <ErrorCard
          title="Page not found"
          description={`Page ${validated.data.page} does not exist.`}
          action={{ href: "/courses", label: "Back to courses" }}
        />
      </main>
    );
  }
  return (
    <Suspense fallback={null}>
      <main className={MAIN_CLASSES}>
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Courses</h1>
          <Link
            className="bg-foreground text-background hover:bg-foreground/85 focus-visible:ring-ring inline-flex h-9 items-center rounded-full px-4 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none"
            href="/courses/new"
          >
            Create
          </Link>
        </div>
        <div className="flex flex-col gap-4">
          <CourseContent courses={courses.data} viewMode={viewMode} />
          <Pagination
            perPage={PAGINATION_LIMITS}
            previousPage={courses.previousPage}
            nextPage={courses.nextPage}
            totalItems={courses.data.length}
            totalRecords={courses.total}
          />
        </div>
      </main>
    </Suspense>
  );
}
