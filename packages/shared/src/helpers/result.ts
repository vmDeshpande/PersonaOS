export type Result<TData, TError = Error> =
  | { ok: true; data: TData }
  | { ok: false; error: TError };
