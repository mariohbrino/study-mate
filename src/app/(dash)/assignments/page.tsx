import { auth } from "@clerk/nextjs/server";
import type { Metadata } from "next";
import Link from "next/link";

import AssignmentContent from "@/components/assignments/AssignmentContent";
import AssignmentList from "@/components/assignments/AssignmentList";
import AssignmentTable from "@/components/assignments/AssignmentTable";
import ErrorCard from "@/components/ErrorCard";
import Pagination from "@/components/Pagination";
import { getAuthStudent } from "@/domains/student.domain";
import { createAssignmentModel } from "@/models/assignment.model";
import { createCourseModel } from "@/models/course.model";
import { assignmentQuerySchema } from "@/schemas/assignment.schema";
import { database } from "@/services/database.service";
import { DEFAULT_PAGE, PAGINATION_LIMITS } from "@/utils/pagination.util";

export const metadata: Metadata = {
  title: "Assignments",
};

type SearchParams = Promise<{
  page?: string | string[];
  limit?: string | string[];
  q?: string | string[];
  courseId?: string | string[];
  status?: string | string[];
  dueDate?: string | string[];
  view?: string | string[];
}>;

const MAIN_CLASSES =
  "bg-muted my-6 w-[min(100%-3rem,var(--container-5xl))] grow self-center rounded-2xl flex flex-col gap-4 p-6 md:my-8";

export default async function AssignmentsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  await auth.protect();
  const authStudent = await getAuthStudent();
  if (!authStudent) {
    throw new Error("Unable to load the authenticated student.");
  }

  const validated = assignmentQuerySchema.safeParse(await searchParams);
  if (!validated.success) {
    return (
      <main className={MAIN_CLASSES}>
        <h1 className="text-2xl font-bold">Assignments</h1>
        <ErrorCard
          title="Invalid request parameters"
          description="Please fix the following and try again:"
          messages={validated.error.issues.map((issue) => issue.message)}
          action={{ href: "/assignments", label: "Reset filters" }}
        />
      </main>
    );
  }

  const { page, limit, query } = validated.data;
  const [allAssignments, courses] = await Promise.all([
    createAssignmentModel(database()).get(authStudent.id),
    createCourseModel(database()).findByStudentId(authStudent.id),
  ]);
  const courseNames = new Map(
    courses.map((course) => [course.id, course.name]),
  );
  const normalizedSearch = query.q.toLocaleLowerCase();
  const filteredAssignments = allAssignments
    .filter((assignment) => {
      if (
        normalizedSearch &&
        !assignment.title.toLocaleLowerCase().includes(normalizedSearch) &&
        !assignment.description.toLocaleLowerCase().includes(normalizedSearch)
      ) {
        return false;
      }
      if (query.courseId && assignment.courseId !== query.courseId) {
        return false;
      }
      if (query.status && assignment.status !== query.status) {
        return false;
      }
      if (
        query.dueDate &&
        assignment.dueAt.toISOString().slice(0, 10) !== query.dueDate
      ) {
        return false;
      }
      return true;
    })
    .sort(
      (first, second) =>
        first.dueAt.getTime() - second.dueAt.getTime() ||
        first.title.localeCompare(second.title),
    );
  const total = filteredAssignments.length;
  const totalPages = Math.ceil(total / limit);

  if (page > 1 && page > totalPages) {
    return (
      <main className={MAIN_CLASSES}>
        <h1 className="text-2xl font-bold">Assignments</h1>
        <ErrorCard
          title="Page not found"
          description={`Page ${page} does not exist.`}
          action={{ href: "/assignments", label: "Back to assignments" }}
        />
      </main>
    );
  }

  const pageAssignments = filteredAssignments
    .slice((page - 1) * limit, page * limit)
    .map((assignment) => ({
      ...assignment,
      courseName: courseNames.get(assignment.courseId) ?? "Course unavailable",
    }));

  return (
    <main className={MAIN_CLASSES}>
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-muted-foreground text-sm font-medium tracking-wide uppercase">
            Stay on top of your work
          </p>
          <h1 className="text-2xl font-bold">Assignments</h1>
        </div>
        <Link
          className="bg-foreground text-background hover:bg-foreground/85 focus-visible:ring-ring inline-flex h-9 items-center rounded-full px-4 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none"
          href="/assignments/new"
        >
          Create assignment
        </Link>
      </div>
      <AssignmentContent
        list={<AssignmentList assignments={pageAssignments} />}
        table={<AssignmentTable assignments={pageAssignments} />}
        courses={courses}
        viewMode={query.view}
        filters={{
          q: query.q,
          courseId: query.courseId,
          status: query.status,
          dueDate: query.dueDate,
        }}
      />
      <Pagination
        perPage={PAGINATION_LIMITS}
        previousPage={page > DEFAULT_PAGE ? page - 1 : null}
        nextPage={page * limit < total ? page + 1 : null}
        totalItems={pageAssignments.length}
        totalRecords={total}
      />
    </main>
  );
}
