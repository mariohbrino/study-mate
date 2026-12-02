export type FormState<T extends string> = {
  values?: Partial<Record<T, string>>;
  message?: string;
  errors?: Partial<Record<T, string[]>>;
};
