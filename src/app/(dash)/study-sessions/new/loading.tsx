export default function Loading() {
  return (
    <main className="bg-muted my-6 w-[min(100%-3rem,var(--container-5xl))] grow self-center rounded-2xl p-6 md:my-8">
      <div className="flex flex-col gap-6">
        <div className="mt-4 flex flex-col gap-1">
          <p className="text-muted-foreground text-sm font-medium tracking-wide uppercase">
            Plan your time
          </p>
          <h1 className="text-foreground text-2xl font-bold">
            Study Session Details
          </h1>
        </div>
        <div className="mt-12">
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    </main>
  );
}
