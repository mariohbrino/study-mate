import { FilterBar } from "@/components/ui/FilterControls";

export const FilterBarSkeleton = ({
  fields,
  hasSubmit = false,
  className,
}: {
  fields: number;
  hasSubmit?: boolean;
  className?: string;
}) => (
  <FilterBar className={className}>
    {Array.from({ length: fields }, (_, index) => (
      <div key={index} className="flex flex-col gap-1">
        <div className="bg-muted-foreground/20 my-0.5 h-4 w-16 animate-pulse rounded" />
        <div className="bg-muted-foreground/20 h-10.5 w-full animate-pulse rounded-md" />
      </div>
    ))}
    {hasSubmit && (
      <div className="flex items-end">
        <div className="bg-muted-foreground/20 h-10.5 w-32 animate-pulse rounded-full" />
      </div>
    )}
  </FilterBar>
);
