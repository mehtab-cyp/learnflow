import { useQuery } from "@tanstack/react-query";
import { api } from "@shared/routes";

export function useFeed() {
  return useQuery({
    queryKey: [api.feed.list.path],
    queryFn: async () => {
      const res = await fetch(api.feed.list.path, { credentials: "include" });
      if (res.status === 401) throw new Error("Unauthorized");
      if (!res.ok) throw new Error("Failed to fetch feed");
      return api.feed.list.responses[200].parse(await res.json());
    },
  });
}
