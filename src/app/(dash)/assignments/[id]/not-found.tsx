import Link from "next/link";

export default function AssignmentNotFound() {
  return (
    <main className="bg-muted my-6 w-[min(100%-3rem,var(--container-5xl))] grow self-center rounded-2xl p-6 md:my-8">
      <h1 className="text-2xl font-bold">Assignment not found</h1>
      <p className="text-muted-foreground mt-2">
        The assignment may have been removed or you may not have access to it.
      </p>
      <Link
        className="text-foreground mt-4 inline-flex font-medium hover:underline"
        href="/assignments"
      >
        Back to assignments
      </Link>
    </main>
  );
}
