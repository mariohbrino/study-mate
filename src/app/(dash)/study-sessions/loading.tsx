export default function StudySessionsLoading() {
  return (
    <main
      aria-label="Loading study sessions"
      className="bg-muted my-6 w-[min(100%-3rem,var(--container-5xl))] grow self-center rounded-2xl p-6 md:my-8"
    >
      <div className="bg-muted-foreground/20 mb-6 h-8 w-56 animate-pulse rounded" />
      <div className="bg-muted-foreground/20 mb-4 h-10 w-full animate-pulse rounded" />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, index) => (
          <div
            key={index}
            className="bg-muted-foreground/20 h-48 animate-pulse rounded-lg"
          />
        ))}
      </div>
    </main>
  );
}
