import { useAuth } from "@/hooks/use-auth";
import { BottomNav } from "@/components/BottomNav";
import { LogOut, Settings, Award, Flame } from "lucide-react";

export default function Profile() {
  const { data: user } = useAuth();

  const handleLogout = () => {
    window.location.href = "/api/logout";
  };

  return (
    <div className="min-h-screen bg-background pb-28 pt-12 px-4 sm:px-6 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="max-w-md mx-auto relative z-10">
        <h1 className="text-3xl font-display font-bold text-white mb-8">Profile</h1>

        <div className="bg-surface1 border border-white/5 rounded-3xl p-6 mb-6 flex items-center gap-5">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-secondary p-1">
            <div className="w-full h-full rounded-full bg-surface2 overflow-hidden flex items-center justify-center text-2xl font-bold text-white">
              {user?.email?.[0].toUpperCase() || "U"}
            </div>
          </div>
          <div>
            <h2 className="text-xl font-bold text-white mb-1">{user?.firstName ? `${user.firstName} ${user.lastName}` : 'Learner'}</h2>
            <p className="text-muted-foreground text-sm">{user?.email || 'Logged in'}</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-surface1 border border-white/5 rounded-2xl p-4 flex flex-col">
            <div className="flex items-center gap-2 text-accent mb-2">
              <Flame className="w-5 h-5" />
              <span className="font-bold text-sm">Streak</span>
            </div>
            <span className="text-3xl font-display font-bold text-white">12 <span className="text-base font-sans text-muted-foreground">days</span></span>
          </div>
          <div className="bg-surface1 border border-white/5 rounded-2xl p-4 flex flex-col">
            <div className="flex items-center gap-2 text-primary mb-2">
              <Award className="w-5 h-5" />
              <span className="font-bold text-sm">Completed</span>
            </div>
            <span className="text-3xl font-display font-bold text-white">48 <span className="text-base font-sans text-muted-foreground">topics</span></span>
          </div>
        </div>

        {/* Menu */}
        <div className="space-y-3">
          <button className="w-full bg-surface1 border border-white/5 rounded-2xl p-4 flex items-center justify-between hover:bg-surface2 transition-colors">
            <div className="flex items-center gap-3 text-white">
              <Settings className="w-5 h-5 text-muted-foreground" />
              <span className="font-semibold text-sm">Settings & Preferences</span>
            </div>
          </button>
          
          <button 
            onClick={handleLogout}
            className="w-full bg-surface1 border border-white/5 rounded-2xl p-4 flex items-center justify-between hover:bg-red-500/10 hover:border-red-500/20 hover:text-red-400 transition-colors text-white"
          >
            <div className="flex items-center gap-3">
              <LogOut className="w-5 h-5 opacity-70" />
              <span className="font-semibold text-sm">Log out</span>
            </div>
          </button>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
