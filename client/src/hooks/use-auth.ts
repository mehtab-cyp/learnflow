import { useQuery } from "@tanstack/react-query";
import { api } from "@shared/routes";

export function useAuth() {
  return useQuery({
    queryKey: [api.me.get.path],
    queryFn: async () => {
      const res = await fetch(api.me.get.path, { credentials: "include" });
      if (res.status === 401) return null;
      if (!res.ok) throw new Error("Failed to fetch user");
      return api.me.get.responses[200].parse(await res.json());
    },
    retry: false,
  });
}
