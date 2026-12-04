import { CONTROL_CLASS } from "@/components/ui/control-styles";
import { FieldErrors } from "@/components/ui/FieldErrors";
import type { FormState } from "@/types/form-state.type";

export const Field = ({
  state,
  placeholder,
  field,
  title,
  type,
}: {
  state: FormState<string>;
  placeholder?: string;
  field: keyof NonNullable<FormState<string>["errors"]>;
  title?: string;
  type?: string;
}) => {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={field} className="text-sm font-medium">
        {title}
      </label>
      <input
        id={field}
        name={field}
        placeholder={placeholder ?? "My awesome project"}
        type={type ?? "text"}
        defaultValue={state.values?.[field]}
        aria-describedby={`${field}-errors`}
        className={CONTROL_CLASS}
      />
      <FieldErrors id={`${field}-errors`} errors={state.errors?.[field]} />
    </div>
  );
};
