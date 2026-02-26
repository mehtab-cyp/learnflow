import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@shared/routes";

export function useLibrary() {
  return useQuery({
    queryKey: [api.library.list.path],
    queryFn: async () => {
      const res = await fetch(api.library.list.path, { credentials: "include" });
      if (res.status === 401) throw new Error("Unauthorized");
      if (!res.ok) throw new Error("Failed to fetch library");
      return api.library.list.responses[200].parse(await res.json());
    },
  });
}

export function useToggleSave() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ contentId, saved }: { contentId: number; saved: boolean }) => {
      const payload = api.library.toggleSave.input.parse({ contentId, saved });
      const res = await fetch(api.library.toggleSave.path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to toggle save");
      return api.library.toggleSave.responses[200].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.library.list.path] });
      queryClient.invalidateQueries({ queryKey: [api.feed.list.path] });
    },
  });
}
