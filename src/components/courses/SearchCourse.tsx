"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useDebouncedCallback } from "use-debounce";

import {
  FilterBar,
  FilterField,
  FilterInput,
} from "@/components/ui/FilterControls";

export function SearchCourse() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  const handleSearch = useDebouncedCallback((term: string) => {
    const params = new URLSearchParams(searchParams);
    params.set("page", "1");

    if (term) {
      params.set("name", term);
    } else {
      params.delete("name");
      params.delete("page");
      params.delete("limit");
    }

    replace(`${pathname}?${params.toString()}`);
  }, 300);

  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <FilterBar className="grid-cols-1">
        <FilterField label="Search">
          <FilterInput
            type="search"
            placeholder="Course name"
            defaultValue={searchParams.get("name")?.toString()}
            onChange={(e) => handleSearch(e.target.value)}
          />
        </FilterField>
      </FilterBar>
    </form>
  );
}
