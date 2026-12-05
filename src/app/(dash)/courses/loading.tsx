import { FilterBarSkeleton } from "@/components/ui/FilterBarSkeleton";
import { DEFAULT_PAGINATION_LIMIT } from "@/utils/pagination.util";

export default function Loading() {
  return (
    <main
      aria-busy="true"
      className="bg-muted my-6 flex w-[min(100%-3rem,var(--container-5xl))] grow flex-col gap-4 self-center rounded-2xl p-6 md:my-8"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-muted-foreground text-sm font-medium tracking-wide uppercase">
            Courses Overview
          </p>
          <h1 className="text-2xl font-bold">Courses</h1>
        </div>
        <div className="bg-card border-border h-10 w-20 animate-pulse rounded-md border" />
      </div>
      <FilterBarSkeleton fields={1} className="grid-cols-1" />
      <div className="flex justify-end">
        <div className="bg-card border-border h-10 w-24 animate-pulse rounded-lg border" />
      </div>
      <div className="min-h-80">
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: DEFAULT_PAGINATION_LIMIT }, (_, index) => (
            <li
              key={index}
              className="bg-card border-border flex h-full flex-col overflow-hidden rounded-lg border shadow-sm"
            >
              <section className="flex grow flex-col gap-2 p-4">
                <div className="bg-muted-foreground/20 h-6 w-3/4 animate-pulse rounded" />
                <div className="bg-muted-foreground/20 h-4 w-1/2 animate-pulse rounded" />
              </section>
              <footer className="border-border bg-muted/30 flex items-center justify-between border-t px-4 py-3">
                <div className="bg-muted-foreground/20 h-4 w-24 animate-pulse rounded" />
                <div className="bg-muted-foreground/20 h-6 w-14 animate-pulse rounded" />
              </footer>
            </li>
          ))}
        </ul>
      </div>
      <span className="sr-only">Loading courses...</span>
    </main>
  );
}
