export type NavigateFn = (
  viewName: string,
  recordId?: string | null,
  opts?: { title?: string; query?: string }
) => void;
