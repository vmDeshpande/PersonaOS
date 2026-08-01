import { useQuery } from "@tanstack/react-query";

export function usePlaceholderQuery(queryKey: string) {
  return useQuery({
    queryKey: [queryKey],
    queryFn: async () => {
      // TODO: Replace with typed API calls.
      return null;
    },
    enabled: false
  });
}
