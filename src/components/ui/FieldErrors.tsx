export const FieldErrors = ({
  id,
  errors,
}: {
  id: string;
  errors?: string[];
}) => {
  if (!errors?.length) return null;

  return (
    <ul
      id={id}
      aria-live="polite"
      aria-atomic="true"
      className="text-destructive flex flex-col gap-1 text-sm"
    >
      {errors.map((error) => (
        <li key={error}>{error}</li>
      ))}
    </ul>
  );
};
