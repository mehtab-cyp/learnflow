import { useEffect } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { useAuth } from "@/hooks/use-auth";
import { Sparkles } from "lucide-react";

export default function Splash() {
  const [, setLocation] = useLocation();
  const { data: user, isLoading } = useAuth();

  useEffect(() => {
    if (isLoading) return;

    const timer = setTimeout(() => {
      if (user) {
        // Assume onboarded if they have an account for this prototype
        setLocation("/feed");
      } else {
        setLocation("/onboard-welcome");
      }
    }, 2500);

    return () => clearTimeout(timer);
  }, [user, isLoading, setLocation]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/20 rounded-full blur-[100px]" />
      
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 flex flex-col items-center"
      >
        <div className="w-24 h-24 mb-6 rounded-3xl bg-gradient-to-br from-primary via-secondary to-accent p-0.5 shadow-2xl shadow-primary/20">
          <div className="w-full h-full bg-background rounded-[22px] flex items-center justify-center">
            <Sparkles className="w-10 h-10 text-primary" />
          </div>
        </div>
        
        <h1 className="text-4xl font-display font-bold text-white tracking-tight mb-2">
          Learn<span className="text-primary">Flow</span>
        </h1>
        <p className="text-muted-foreground font-medium tracking-wide uppercase text-sm">
          Master any topic.
        </p>

        <div className="mt-12 w-48 h-1.5 bg-surface1 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 2, ease: "easeInOut" }}
            className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
          />
        </div>
      </motion.div>
    </div>
  );
}
