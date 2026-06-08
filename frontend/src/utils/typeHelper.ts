/**
 * Utility type that makes specified fields of a type nullable, while keeping the rest of the fields unchanged.
 */
export type FieldsNullable<T, K extends keyof T = keyof T> = Omit<T, K> & {
  [P in K]: T[P] | null;
};
