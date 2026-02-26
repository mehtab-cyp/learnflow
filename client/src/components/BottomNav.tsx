import { Link, useLocation } from "wouter";
import { Home, Compass, Bookmark, User, LayoutGrid } from "lucide-react";
import { motion } from "framer-motion";

export function BottomNav() {
  const [location] = useLocation();

  const navItems = [
    { path: "/feed", icon: Home, label: "Home" },
    { path: "/explore", icon: Compass, label: "Explore" },
    { path: "/onboard-topics", icon: LayoutGrid, label: "Topics" },
    { path: "/library", icon: Bookmark, label: "Library" },
    { path: "/profile", icon: User, label: "Profile" },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-6 pt-4 bg-gradient-to-t from-background via-background/95 to-transparent pointer-events-none">
      <nav className="glass-panel mx-auto max-w-md rounded-2xl p-2 flex justify-between items-center pointer-events-auto shadow-2xl shadow-black/50">
        {navItems.map((item) => {
          const isActive = location === item.path;
          const Icon = item.icon;
          
          return (
            <Link key={item.path} href={item.path} className="relative flex-1 py-3 flex flex-col items-center justify-center gap-1 group outline-none">
              <div className="relative z-10">
                <Icon className={`w-6 h-6 transition-all duration-300 ${isActive ? "text-primary scale-110" : "text-muted-foreground group-hover:text-white"}`} />
              </div>
              
              {isActive && (
                <motion.div
                  layoutId="bottom-nav-indicator"
                  className="absolute inset-0 bg-primary/10 rounded-xl z-0"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
