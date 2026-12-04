import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useDebouncedCallback } from "use-debounce";

export const StudySessionFilter = ({
  assignments,
}: {
  assignments: { id: string; title: string }[];
}) => {
  const params = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    next.set("page", "1");
    router.push(`${pathname}?${next.toString()}`, { scroll: false });
  };
  const search = useDebouncedCallback(
    (value: string) => update("search", value),
    300,
  );
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      <input
        type="search"
        aria-label="Search study sessions"
        placeholder="Search title or subject..."
        defaultValue={params.get("search") ?? ""}
        onChange={(event) => search(event.target.value)}
        className="bg-background border-border rounded-md border p-2"
      />
      <select
        aria-label="Filter by assignment"
        value={params.get("assignmentId") ?? ""}
        onChange={(event) => update("assignmentId", event.target.value)}
        className="bg-background border-border rounded-md border p-2"
      >
        <option value="">All assignments</option>
        {assignments.map((assignment) => (
          <option key={assignment.id} value={assignment.id}>
            {assignment.title}
          </option>
        ))}
      </select>
      <select
        aria-label="Filter by status"
        value={params.get("status") ?? ""}
        onChange={(event) => update("status", event.target.value)}
        className="bg-background border-border rounded-md border p-2"
      >
        <option value="">All statuses</option>
        <option value="pending">Pending</option>
        <option value="in_progress">In progress</option>
        <option value="completed">Completed</option>
      </select>
      <input
        type="date"
        aria-label="Filter by scheduled date"
        value={params.get("date") ?? ""}
        onChange={(event) => update("date", event.target.value)}
        className="bg-background border-border rounded-md border p-2"
      />
    </div>
  );
};
