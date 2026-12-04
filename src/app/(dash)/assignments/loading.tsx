import { DEFAULT_PAGINATION_LIMIT } from "@/utils/pagination.util";

export default function AssignmentsLoading() {
  return (
    <main
      aria-busy="true"
      className="bg-muted my-6 flex w-[min(100%-3rem,var(--container-5xl))] grow flex-col gap-4 self-center rounded-2xl p-6 md:my-8"
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-muted-foreground text-sm font-medium tracking-wide uppercase">
            Stay on top of your work
          </p>
          <h1 className="text-2xl font-bold">Assignments</h1>
        </div>
        <div className="bg-card border-border h-10 w-40 animate-pulse rounded-md border" />
      </div>
      <div className="flex flex-col gap-4">
        <div className="bg-card border-border grid gap-3 rounded-lg border p-4 shadow-sm sm:grid-cols-2 lg:grid-cols-5">
          {Array.from({ length: 4 }, (_, index) => (
            <div key={index} className="flex flex-col gap-1">
              <div className="bg-muted-foreground/20 h-4 w-16 animate-pulse rounded" />
              <div className="bg-muted-foreground/20 h-10 w-full animate-pulse rounded-md" />
            </div>
          ))}
          <div className="flex items-end">
            <div className="bg-muted-foreground/20 h-9 w-32 animate-pulse rounded-full" />
          </div>
        </div>
        <div className="flex justify-end">
          <div className="bg-card border-border h-10 w-24 animate-pulse rounded-lg border" />
        </div>
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: DEFAULT_PAGINATION_LIMIT }, (_, index) => (
            <li
              key={index}
              className="bg-card border-border flex h-full flex-col overflow-hidden rounded-lg border shadow-sm"
            >
              <section className="flex grow flex-col gap-2 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="bg-muted-foreground/20 h-6 w-2/3 animate-pulse rounded" />
                  <div className="bg-muted-foreground/20 h-6 w-16 animate-pulse rounded-full" />
                </div>
                <div className="bg-muted-foreground/20 h-4 w-full animate-pulse rounded" />
                <div className="bg-muted-foreground/20 h-4 w-1/3 animate-pulse rounded" />
                <div className="bg-muted-foreground/20 h-4 w-1/2 animate-pulse rounded" />
              </section>
              <footer className="border-border bg-muted/30 flex items-center justify-between border-t px-4 py-3">
                <div className="bg-muted-foreground/20 h-4 w-32 animate-pulse rounded" />
                <div className="bg-muted-foreground/20 h-6 w-14 animate-pulse rounded" />
              </footer>
            </li>
          ))}
        </ul>
      </div>
      <span className="sr-only">Loading assignments...</span>
    </main>
  );
}
