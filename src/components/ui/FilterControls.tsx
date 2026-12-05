import type { ComponentProps, ReactNode } from "react";

import { CONTROL_CLASS } from "@/components/ui/control-styles";

export const FilterBar = ({
  children,
  className = "",
  ...props
}: ComponentProps<"div">) => (
  <div
    className={`bg-card border-border grid gap-3 rounded-lg border p-4 shadow-sm ${className}`}
    {...props}
  >
    {children}
  </div>
);

export const FilterField = ({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) => (
  <label className="flex flex-col gap-1 text-sm font-medium">
    {label}
    {children}
  </label>
);

export const FilterInput = ({
  className = "",
  ...props
}: ComponentProps<"input">) => (
  <input className={`${CONTROL_CLASS} ${className}`} {...props} />
);

export const FilterSelect = ({
  className = "",
  ...props
}: ComponentProps<"select">) => (
  <select className={`${CONTROL_CLASS} ${className}`} {...props} />
);
