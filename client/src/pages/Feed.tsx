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
                className="w-full h-full object-cover scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent z-10" />
              <div className="absolute inset-0 bg-black/40 z-5" />
            </div>

            {/* Content overlay */}
            <div className="relative z-20 w-full max-w-xl mx-auto px-4">
              <div className="flex items-center gap-3 mb-6">
                <div className="px-4 py-1.5 bg-white/10 backdrop-blur-2xl rounded-full border border-white/10">
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/90 flex items-center gap-2">
                    {item.type.toLowerCase() === 'video' ? <Play className="w-2.5 h-2.5 fill-current" /> : <FileText className="w-2.5 h-2.5" />}
                    {item.type}
                  </span>
                </div>
                {item.isPremium && (
                  <div className="px-4 py-1.5 bg-primary/20 backdrop-blur-2xl rounded-full border border-primary/20">
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">
                      Elite
                    </span>
                  </div>
                )}
              </div>

              <h2 className="text-4xl sm:text-5xl font-display font-black text-white mb-4 leading-[1.05] tracking-tight">
                {item.title}
              </h2>
              
              <p className="text-white/60 text-base sm:text-lg mb-8 line-clamp-2 font-medium leading-relaxed max-w-[90%]">
                {item.summary}
              </p>

              <div className="flex items-center gap-4">
                <button className="flex-1 py-5 bg-white text-black font-black rounded-[2rem] shadow-2xl hover:scale-[1.02] active:scale-[0.98] transition-all text-sm uppercase tracking-widest">
                  Explore Depth
                </button>

                <div className="flex gap-2">
                  <button 
                    onClick={() => saveMutation.mutate({ contentId: item.id, saved: !item.saved })}
                    className="w-16 h-16 bg-white/5 backdrop-blur-3xl rounded-[2rem] border border-white/10 flex items-center justify-center text-white hover:bg-white/10 transition-all"
                  >
                    {item.saved ? (
                      <BookmarkCheck className="w-6 h-6 text-primary" />
                    ) : (
                      <Bookmark className="w-6 h-6" />
                    )}
                  </button>

                  <button 
                    onClick={() => setActiveSheet({ id: item.id, title: item.title })}
                    className="w-16 h-16 bg-primary text-white rounded-[2rem] flex items-center justify-center shadow-2xl shadow-primary/20 hover:scale-[1.05] transition-all"
                  >
                    <Sparkles className="w-6 h-6" />
                  </button>
                </div>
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
