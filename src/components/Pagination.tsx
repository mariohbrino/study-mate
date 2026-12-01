"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { DEFAULT_PAGINATION_LIMIT } from "@/utils/pagination.util";

type PaginateProps = {
  perPage: number[];
  previousPage: number | null;
  nextPage: number | null;
  totalItems: number;
  totalRecords: number;
};

const controlClasses =
  "border-border inline-flex items-center gap-1 rounded-md border px-3 py-1.5 text-sm font-medium";

const PaginationLink = ({
  value,
  href,
  children,
}: {
  value: number | null;
  href: string;
  children: React.ReactNode;
}) => {
  return value !== null ? (
    <Link
      href={href}
      className={`${controlClasses} bg-card text-foreground hover:bg-accent hover:text-accent-foreground focus-visible:ring-ring transition-colors focus-visible:ring-2 focus-visible:outline-none`}
    >
      {children}
    </Link>
  ) : (
    <span
      aria-disabled="true"
      className={`${controlClasses} bg-muted text-muted-foreground cursor-not-allowed opacity-60`}
    >
      {children}
    </span>
  );
};

export default function Pagination({
  perPage,
  previousPage,
  nextPage,
  totalItems,
  totalRecords,
}: PaginateProps) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const getPageHref = (page: number | null) => {
    if (page === null) return "#";
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", page.toString());
    return `${pathname}?${params.toString()}`;
  };

  const handlePerPageChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("limit", event.target.value);
    params.set("page", "1");
    router.push(`${pathname}?${params.toString()}`);
  };

  const currentPage = previousPage !== null ? previousPage + 1 : 1;

  return (
    <div className="bg-card border-border flex w-full flex-col items-center justify-between gap-4 rounded-lg border p-4 shadow-sm md:flex-row">
      <p className="text-muted-foreground text-sm">
        Showing{" "}
        <span className="text-foreground font-medium">{totalItems}</span> of{" "}
        <span className="text-foreground font-medium">{totalRecords}</span>{" "}
        records
      </p>
      <div className="flex flex-col items-center gap-4 sm:flex-row">
        <div className="flex items-center gap-2">
          <label htmlFor="perPage" className="text-muted-foreground text-sm">
            Items per page
          </label>
          <select
            id="perPage"
            className="bg-card border-input text-foreground focus-visible:ring-ring hover:bg-accent hover:text-accent-foreground cursor-pointer rounded-md border px-2 py-1.5 text-sm transition-colors focus-visible:ring-2 focus-visible:outline-none"
            value={searchParams.get("limit") ?? DEFAULT_PAGINATION_LIMIT}
            onChange={handlePerPageChange}
          >
            {perPage.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </div>
        <nav aria-label="Table Pagination">
          <ul className="flex items-center gap-2">
            <li>
              <PaginationLink
                value={previousPage}
                href={getPageHref(previousPage)}
              >
                <ChevronLeft aria-hidden="true" className="size-4" />
                Previous
              </PaginationLink>
            </li>
            <li
              aria-current="page"
              className="bg-accent text-accent-foreground border-border rounded-md border px-3 py-1.5 text-sm font-semibold"
            >
              {currentPage}
            </li>
            <li>
              <PaginationLink value={nextPage} href={getPageHref(nextPage)}>
                Next
                <ChevronRight aria-hidden="true" className="size-4" />
              </PaginationLink>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
}
