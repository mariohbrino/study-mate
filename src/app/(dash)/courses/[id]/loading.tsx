export default function Loading() {
  return (
    <main className="bg-muted my-6 w-[min(100%-3rem,var(--container-5xl))] grow self-center rounded-2xl p-6 md:my-8">
      <h1 className="text-2xl font-bold">Course Details</h1>
      <div className="mt-12">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    </main>
  );
}
