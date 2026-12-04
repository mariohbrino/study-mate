import { DEFAULT_PAGINATION_LIMIT } from "@/utils/pagination.util";

export default function AssignmentsLoading() {
  return (
    <main className="bg-muted my-6 w-[min(100%-3rem,var(--container-5xl))] grow self-center rounded-2xl p-6 md:my-8">
      <h1 className="text-2xl font-bold">Assignments</h1>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: DEFAULT_PAGINATION_LIMIT }, (_, index) => (
          <div
            key={index}
            className="bg-card border-border h-48 animate-pulse rounded-lg border"
          />
        ))}
      </div>
    </main>
  );
}
