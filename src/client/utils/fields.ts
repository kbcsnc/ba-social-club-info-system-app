type FieldValue = { display_value: string; value: string } | string | null;

export function display(field: FieldValue): string {
  if (!field) return "";
  if (typeof field === "string") return field;
  return field.display_value || field.value || "";
}

export function value(field: FieldValue): string {
  if (!field) return "";
  if (typeof field === "string") return field;
  return field.value || "";
}
