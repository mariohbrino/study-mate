import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useDebouncedCallback } from "use-debounce";

import {
  FilterBar,
  FilterField,
  FilterInput,
  FilterSelect,
} from "@/components/ui/FilterControls";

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
    <FilterBar className="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
      <FilterField label="Search">
        <FilterInput
          type="search"
          placeholder="Title or subject"
          defaultValue={params.get("search") ?? ""}
          onChange={(event) => search(event.target.value)}
        />
      </FilterField>
      <FilterField label="Assignment">
        <FilterSelect
          value={params.get("assignmentId") ?? ""}
          onChange={(event) => update("assignmentId", event.target.value)}
        >
          <option value="">All assignments</option>
          {assignments.map((assignment) => (
            <option key={assignment.id} value={assignment.id}>
              {assignment.title}
            </option>
          ))}
        </FilterSelect>
      </FilterField>
      <FilterField label="Status">
        <FilterSelect
          value={params.get("status") ?? ""}
          onChange={(event) => update("status", event.target.value)}
        >
          <option value="">All statuses</option>
          <option value="pending">Pending</option>
          <option value="in_progress">In progress</option>
          <option value="completed">Completed</option>
        </FilterSelect>
      </FilterField>
      <FilterField label="Scheduled date">
        <FilterInput
          type="date"
          value={params.get("date") ?? ""}
          onChange={(event) => update("date", event.target.value)}
        />
      </FilterField>
    </FilterBar>
  );
};
