import { useState } from "react";
import { useFeed } from "@/hooks/use-feed";
import { useToggleSave } from "@/hooks/use-library";
import { BottomNav } from "@/components/BottomNav";
import { AiAssistantSheet } from "@/components/AiAssistantSheet";
import { Bookmark, BookmarkCheck, Play, FileText, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export default function Feed() {
  const { data: feed, isLoading, error } = useFeed();
  const saveMutation = useToggleSave();
  
  const [activeSheet, setActiveSheet] = useState<{id: number, title: string} | null>(null);

  if (error) {
    if (error.message === "Unauthorized") window.location.href = "/api/login";
    return <div className="text-white p-8">Error loading feed.</div>;
  }

  return (
    <div className="h-screen w-full bg-background overflow-y-auto snap-y snap-mandatory hide-scrollbar pb-24">
      {isLoading ? (
        <div className="h-full flex items-center justify-center">
          <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        feed?.map((item) => (
          <div key={item.id} className="h-screen w-full snap-start relative flex flex-col justify-end p-4 pb-28">
            {/* Background Image with Gradient Wash */}
            <div className="absolute inset-0 z-0">
              <img 
                src={item.imageUrl || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000"} 
                alt={item.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background z-10" />
            </div>

            {/* Content overlay */}
            <div className="relative z-20 w-full max-w-lg mx-auto">
              <div className="flex gap-2 mb-4">
                <span className="px-3 py-1 bg-surface1/80 backdrop-blur-md rounded-full text-xs font-bold text-white uppercase tracking-wider border border-white/10 flex items-center gap-1">
                  {item.type.toLowerCase() === 'video' ? <Play className="w-3 h-3 text-secondary" /> : <FileText className="w-3 h-3 text-primary" />}
                  {item.type}
                </span>
                {item.isPremium && (
                  <span className="px-3 py-1 bg-gradient-to-r from-accent to-accent/80 rounded-full text-xs font-bold text-white uppercase tracking-wider">
                    Premium
                  </span>
                )}
              </div>

              <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-3 leading-tight drop-shadow-lg">
                {item.title}
              </h2>
              
              <p className="text-muted-foreground text-sm sm:text-base mb-6 line-clamp-3 leading-relaxed drop-shadow-md">
                {item.summary}
              </p>

              <div className="flex items-center gap-3">
                <button className="flex-1 py-4 bg-white text-background font-bold rounded-2xl shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-transform">
                  {item.type.toLowerCase() === 'video' ? 'Watch Now' : 'Read Article'}
                </button>

                <button 
                  onClick={() => saveMutation.mutate({ contentId: item.id, saved: !item.saved })}
                  className="w-14 h-14 bg-surface1/80 backdrop-blur-md rounded-2xl border border-white/10 flex items-center justify-center text-white hover:bg-surface2 transition-colors"
                >
                  {item.saved ? (
                    <BookmarkCheck className="w-6 h-6 text-primary" />
                  ) : (
                    <Bookmark className="w-6 h-6" />
                  )}
                </button>

                <button 
                  onClick={() => setActiveSheet({ id: item.id, title: item.title })}
                  className="w-14 h-14 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center text-white shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-shadow relative overflow-hidden group"
                >
                  <Sparkles className="w-6 h-6 relative z-10" />
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        ))
      )}

      {/* AI Assistant Bottom Sheet */}
      <AiAssistantSheet 
        isOpen={!!activeSheet} 
        onClose={() => setActiveSheet(null)}
        contentId={activeSheet?.id || 0}
        contentTitle={activeSheet?.title || ""}
      />

      <BottomNav />
    </div>
  );
}
