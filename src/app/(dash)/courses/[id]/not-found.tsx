import Link from "next/link";

export default function NotFound() {
  return (
    <main className="bg-muted my-6 w-[min(100%-3rem,var(--container-5xl))] grow self-center rounded-2xl p-6 md:my-8">
      <div className="bg-card group focus-visible:ring-primary border-border hover:border-primary/60 mx-auto flex h-full w-full max-w-xl flex-col gap-3 rounded-lg border p-4 text-center shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus-visible:ring-2 focus-visible:outline-none">
        <h1 className="text-foreground text-2xl font-bold">Course Not Found</h1>
        <p className="text-foreground mt-3">
          The course you are looking for does not exist.
        </p>
        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/courses"
            className="border-border text-foreground hover:bg-foreground hover:text-background rounded-md border px-4 py-2 font-semibold transition"
          >
            Back to Courses
          </Link>
        </div>
      </div>
    </main>
  );
}
