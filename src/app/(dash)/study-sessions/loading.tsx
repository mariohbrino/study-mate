import { DEFAULT_PAGINATION_LIMIT } from "@/utils/pagination.util";

export default function StudySessionsLoading() {
  return (
    <main
      aria-busy="true"
      className="bg-muted my-6 flex w-[min(100%-3rem,var(--container-5xl))] grow flex-col gap-4 self-center rounded-2xl p-6 md:my-8"
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-muted-foreground text-sm font-medium tracking-wide uppercase">
            Study Sessions Overview
          </p>
          <h1 className="text-2xl font-bold">Study Sessions</h1>
        </div>
        <div className="bg-card border-border h-10 w-20 animate-pulse rounded-md border" />
      </div>
      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }, (_, index) => (
            <div
              key={index}
              className="bg-card border-border h-10 w-full animate-pulse rounded-md border"
            />
          ))}
        </div>
        <div className="flex justify-end">
          <div className="bg-card border-border h-10 w-24 animate-pulse rounded-lg border" />
        </div>
        <ul className="grid min-h-80 grid-cols-1 content-start gap-4 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: DEFAULT_PAGINATION_LIMIT }, (_, index) => (
            <li
              key={index}
              className="bg-card border-border flex h-full flex-col overflow-hidden rounded-lg border shadow-sm"
            >
              <section className="flex grow flex-col gap-2 p-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="bg-muted-foreground/20 h-6 w-2/3 animate-pulse rounded" />
                  <div className="bg-muted-foreground/20 h-6 w-16 animate-pulse rounded-full" />
                </div>
                <div className="bg-muted-foreground/20 h-4 w-1/3 animate-pulse rounded" />
                <div className="mt-2 grid grid-cols-2 gap-3">
                  <div className="bg-muted-foreground/20 h-9 w-24 animate-pulse rounded" />
                  <div className="bg-muted-foreground/20 h-9 w-16 animate-pulse justify-self-end rounded" />
                </div>
              </section>
              <footer className="border-border bg-muted/30 flex items-center justify-between border-t px-4 py-3">
                <div className="bg-muted-foreground/20 h-4 w-28 animate-pulse rounded" />
                <div className="bg-muted-foreground/20 h-6 w-14 animate-pulse rounded" />
              </footer>
            </li>
          ))}
        </ul>
      </div>
      <span className="sr-only">Loading study sessions...</span>
    </main>
  );
}
