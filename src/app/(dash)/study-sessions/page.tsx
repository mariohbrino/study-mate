import { auth } from "@clerk/nextjs/server";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import ErrorCard from "@/components/ErrorCard";
import Pagination from "@/components/Pagination";
import StudySessionContent from "@/components/study-sessions/StudySessionContent";
import { PrimaryLink } from "@/components/ui/FormButtons";
import { getAuthStudent } from "@/domains/student.domain";
import { createAssignmentModel } from "@/models/assignment.model";
import { createStudySessionModel } from "@/models/study-session.model";
import { studySessionQuerySchema } from "@/schemas/study-session.schema";
import { database } from "@/services/database.service";
import { PAGINATION_LIMITS } from "@/utils/pagination.util";

export const metadata: Metadata = { title: "Study Sessions" };
type Props = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};
const MAIN =
  "bg-muted my-6 w-[min(100%-3rem,var(--container-5xl))] grow self-center rounded-2xl flex flex-col gap-4 p-6 md:my-8";

export default async function StudySessionsPage({ searchParams }: Props) {
  await auth.protect();
  const params = await searchParams;
  const flatParams = Object.fromEntries(
    Object.entries(params).map(([key, value]) => [
      key,
      Array.isArray(value) ? value[0] : value,
    ]),
  );
  const validated = studySessionQuerySchema.safeParse(flatParams);
  if (!validated.success) {
    return (
      <main className={MAIN}>
        <h1 className="text-2xl font-bold">Study Sessions</h1>
        <ErrorCard
          title="Invalid request parameters"
          description="Please reset the filters and try again."
          messages={validated.error.issues.map((issue) => issue.message)}
          action={{ href: "/study-sessions", label: "Reset filters" }}
        />
      </main>
    );
  }

  const viewMode = validated.data.query.view;

  const student = await getAuthStudent();
  if (!student) notFound();
  const db = database();
  const { page, limit, query } = validated.data;
  const [result, assignments] = await Promise.all([
    createStudySessionModel(db).get(
      student.id,
      page,
      limit,
      query,
      student.timezone,
    ),
    createAssignmentModel(db).getSafe(student.id),
  ]);

  if (page > 1 && result.data.length === 0) {
    return (
      <main className={MAIN}>
        <h1 className="text-2xl font-bold">Study Sessions</h1>
        <ErrorCard
          title="Page not found"
          description={`Page ${page} does not exist.`}
          action={{ href: "/study-sessions", label: "Back to study sessions" }}
        />
      </main>
    );
  }

  return (
    <Suspense fallback={null}>
      <main className={MAIN}>
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-muted-foreground text-sm font-medium tracking-wide uppercase">
              Study Sessions Overview
            </p>
            <h1 className="text-2xl font-bold">Study Sessions</h1>
          </div>
          <PrimaryLink href="/study-sessions/new">Create</PrimaryLink>
        </div>
        <StudySessionContent
          sessions={result.data}
          viewMode={viewMode}
          assignments={assignments.map(({ id, title }) => ({ id, title }))}
        />
        <Pagination
          perPage={PAGINATION_LIMITS}
          previousPage={result.previousPage}
          nextPage={result.nextPage}
          totalItems={result.data.length}
          totalRecords={result.total}
        />
      </main>
    </Suspense>
  );
}
