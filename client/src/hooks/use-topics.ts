import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@shared/routes";

export function useTopics() {
  return useQuery({
    queryKey: [api.topics.list.path],
    queryFn: async () => {
      const res = await fetch(api.topics.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch topics");
      return api.topics.list.responses[200].parse(await res.json());
    },
  });
}

export function useUserTopics() {
  return useQuery({
    queryKey: [api.topics.userTopics.path],
    queryFn: async () => {
      const res = await fetch(api.topics.userTopics.path, { credentials: "include" });
      if (res.status === 401) throw new Error("Unauthorized");
      if (!res.ok) throw new Error("Failed to fetch user topics");
      return api.topics.userTopics.responses[200].parse(await res.json());
    },
  });
}

export function useSaveUserTopics() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (topicIds: number[]) => {
      const payload = api.topics.saveUserTopics.input.parse({ topicIds });
      const res = await fetch(api.topics.saveUserTopics.path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to save topics");
      return api.topics.saveUserTopics.responses[200].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.topics.userTopics.path] });
    },
  });
}
