import { useState } from "react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { ArrowRight, Check } from "lucide-react";
import { useTopics, useSaveUserTopics } from "@/hooks/use-topics";

export default function OnboardTopics() {
  const [, setLocation] = useLocation();
  const { data: topics, isLoading } = useTopics();
  const saveMutation = useSaveUserTopics();
  const [selected, setSelected] = useState<number[]>([]);

  const toggleTopic = (id: number) => {
    setSelected(prev => 
      prev.includes(id) ? prev.filter(t => t !== id) : [...prev, id]
    );
  };

  const handleContinue = () => {
    if (selected.length < 3) return;
    saveMutation.mutate(selected, {
      onSuccess: () => setLocation("/onboard-prefs"),
      onError: () => {
        // If not logged in, redirect to login
        window.location.href = "/api/login";
      }
    });
  };

  return (
    <div className="min-h-screen bg-background flex flex-col px-6 py-12 relative">
      <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-primary/10 to-transparent pointer-events-none" />

      <div className="relative z-10 flex-1 flex flex-col">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-display font-bold text-white mb-2">What interests you?</h1>
          <p className="text-muted-foreground mb-8">
            Select at least 3 topics to personalize your feed.
          </p>
        </motion.div>

        {isLoading ? (
          <div className="flex-1 flex items-center justify-center">
            <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
            className="flex-1 overflow-y-auto hide-scrollbar grid grid-cols-2 gap-3 pb-24 content-start"
          >
            {topics?.map((topic) => {
              const isSelected = selected.includes(topic.id);
              return (
                <button
                  key={topic.id}
                  onClick={() => toggleTopic(topic.id)}
                  className={`
                    relative p-4 rounded-3xl text-left transition-all duration-300 overflow-hidden
                    ${isSelected 
                      ? 'bg-gradient-to-br from-primary to-primary/80 shadow-lg shadow-primary/20 scale-[0.98]' 
                      : 'bg-surface1 border border-white/5 hover:border-primary/30'
                    }
                  `}
                >
                  <span className="text-2xl block mb-2">{topic.emoji}</span>
                  <span className={`font-semibold ${isSelected ? 'text-primary-foreground' : 'text-white'}`}>
                    {topic.name}
                  </span>
                  
                  {isSelected && (
                    <motion.div 
                      initial={{ scale: 0 }} animate={{ scale: 1 }}
                      className="absolute top-3 right-3 w-6 h-6 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm"
                    >
                      <Check className="w-4 h-4 text-primary-foreground" />
                    </motion.div>
                  )}
                </button>
              );
            })}
          </motion.div>
        )}

        <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-background via-background to-transparent z-20">
          <button
            onClick={handleContinue}
            disabled={selected.length < 3 || saveMutation.isPending}
            className="w-full py-4 rounded-2xl bg-white text-background font-bold flex items-center justify-center gap-2 disabled:opacity-50 disabled:bg-surface2 disabled:text-muted-foreground transition-all shadow-xl shadow-white/10"
          >
            {saveMutation.isPending ? "Saving..." : `Continue (${selected.length}/3)`}
            {!saveMutation.isPending && <ArrowRight className="w-5 h-5" />}
          </button>
        </div>
      </div>
    </div>
  );
}
