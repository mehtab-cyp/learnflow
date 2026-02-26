import { useMutation } from "@tanstack/react-query";
import { api } from "@shared/routes";

export function useChatMessage() {
  return useMutation({
    mutationFn: async ({ contentId, message }: { contentId: number; message: string }) => {
      const payload = api.chat.message.input.parse({ contentId, message });
      const res = await fetch(api.chat.message.path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to send message");
      return api.chat.message.responses[200].parse(await res.json());
    },
  });
}
