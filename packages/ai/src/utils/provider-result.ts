export type ProviderResult<TData> = {
  data: TData;
  metadata?: Record<string, unknown>;
};
