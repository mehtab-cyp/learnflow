import { useTopics } from "@/hooks/use-topics";
import { BottomNav } from "@/components/BottomNav";
import { Search, TrendingUp } from "lucide-react";

export default function Explore() {
  const { data: topics, isLoading } = useTopics();

  return (
    <div className="min-h-screen bg-background pb-28 pt-12 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-display font-bold text-white mb-6">Explore</h1>
        
        {/* Search Bar */}
        <div className="relative mb-10">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input 
            type="text" 
            placeholder="Search topics, skills, courses..."
            className="w-full bg-surface1 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all"
          />
        </div>

        <div className="mb-8">
          <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-accent" /> Trending Topics
          </h2>
          
          {isLoading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {[1, 2, 3, 4, 5, 6].map(i => <div key={i} className="h-20 bg-surface1 rounded-2xl animate-pulse" />)}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {topics?.map(topic => (
                <div key={topic.id} className="bg-surface1 border border-white/5 rounded-2xl p-4 hover:border-primary/30 hover:bg-surface2 transition-all cursor-pointer group">
                  <span className="text-2xl block mb-1 group-hover:scale-110 transition-transform origin-left">{topic.emoji}</span>
                  <span className="font-semibold text-white text-sm">{topic.name}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Feature Promo */}
        <div className="rounded-3xl bg-gradient-to-r from-secondary/20 to-primary/20 border border-white/10 p-6 relative overflow-hidden">
          <div className="absolute right-[-20px] top-[-20px] w-40 h-40 bg-secondary/30 rounded-full blur-[40px]" />
          <div className="relative z-10">
            <span className="px-3 py-1 bg-white/10 rounded-full text-xs font-bold text-white uppercase tracking-wider mb-3 inline-block">New</span>
            <h3 className="text-xl font-display font-bold text-white mb-2">Masterclass Series</h3>
            <p className="text-muted-foreground text-sm mb-4 max-w-[80%]">Deep dive into advanced architectures with industry leaders.</p>
            <button className="px-5 py-2.5 bg-white text-background font-bold rounded-xl text-sm hover:scale-105 transition-transform">
              Explore Series
            </button>
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
