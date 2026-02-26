import { useLibrary, useToggleSave } from "@/hooks/use-library";
import { BottomNav } from "@/components/BottomNav";
import { BookmarkMinus, FileText, Play } from "lucide-react";
import { motion } from "framer-motion";

export default function Library() {
  const { data: library, isLoading } = useLibrary();
  const saveMutation = useToggleSave();

  return (
    <div className="min-h-screen bg-background pb-28 pt-12 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-display font-bold text-white mb-2">Your Library</h1>
        <p className="text-muted-foreground mb-8">Saved articles and videos to revisit later.</p>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-32 bg-surface1 rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : library?.length === 0 ? (
          <div className="py-20 flex flex-col items-center justify-center text-center">
            <div className="w-20 h-20 bg-surface1 rounded-full flex items-center justify-center mb-4">
              <BookmarkMinus className="w-10 h-10 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Nothing saved yet</h3>
            <p className="text-muted-foreground">When you find something interesting, save it to read later.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {library?.map((item, i) => (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                key={item.id} 
                className="bg-surface1 border border-white/5 rounded-2xl p-4 flex gap-4 hover:bg-surface2 transition-colors group cursor-pointer"
              >
                <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0 relative">
                  <img src={item.imageUrl || ""} alt={item.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center group-hover:bg-black/40 transition-colors">
                    {item.type.toLowerCase() === 'video' ? <Play className="w-6 h-6 text-white drop-shadow-md" /> : <FileText className="w-6 h-6 text-white drop-shadow-md" />}
                  </div>
                </div>
                <div className="flex-1 flex flex-col py-1">
                  <h3 className="font-bold text-white line-clamp-2 text-sm mb-1">{item.title}</h3>
                  <p className="text-xs text-muted-foreground line-clamp-1 mb-auto">{item.source}</p>
                  
                  <div className="flex justify-between items-center mt-2">
                    <span className="text-xs font-semibold text-primary">{item.type}</span>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        saveMutation.mutate({ contentId: item.id, saved: false });
                      }}
                      className="p-2 -mr-2 text-muted-foreground hover:text-accent transition-colors"
                    >
                      <BookmarkMinus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
