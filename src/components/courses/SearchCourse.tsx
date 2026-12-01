"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useDebouncedCallback } from "use-debounce";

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
    <form className="flex w-full flex-col">
      <input
        className="bg-background border-border rounded-md border p-2"
        type="search"
        placeholder="Search courses..."
        defaultValue={searchParams.get("name")?.toString()}
        onChange={(e) => handleSearch(e.target.value)}
      />
    </form>
  );
}
