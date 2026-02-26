import { useState } from "react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { Check, Clock, Zap } from "lucide-react";
import { useUpdatePreferences } from "@/hooks/use-preferences";
import * as Slider from "@radix-ui/react-slider";

export default function OnboardPrefs() {
  const [, setLocation] = useLocation();
  const updateMutation = useUpdatePreferences();
  const [goal, setGoal] = useState([15]);

  const handleFinish = () => {
    updateMutation.mutate(
      { dailyGoalMins: goal[0], onboardingCompleted: true, theme: 'dark' },
      {
        onSuccess: () => setLocation("/feed"),
        onError: () => window.location.href = "/api/login"
      }
    );
  };

  return (
    <div className="min-h-screen bg-background flex flex-col px-6 py-12 relative">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-accent/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 flex-1 flex flex-col justify-between">
        <div>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-3xl font-display font-bold text-white mb-2">Set your daily goal</h1>
            <p className="text-muted-foreground mb-12">
              Consistency is key. How much time can you commit to learning each day?
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }}
            className="bg-surface1 border border-white/5 rounded-3xl p-8 items-center flex flex-col shadow-2xl"
          >
            <div className="w-20 h-20 bg-gradient-to-br from-accent to-secondary rounded-full flex items-center justify-center mb-6 shadow-lg shadow-accent/20">
              <Clock className="w-10 h-10 text-white" />
            </div>
            
            <h2 className="text-5xl font-display font-bold text-white mb-2">
              {goal[0]}<span className="text-2xl text-muted-foreground ml-1">min</span>
            </h2>
            <p className="text-sm text-accent font-semibold flex items-center gap-1 mb-10">
              <Zap className="w-4 h-4" /> Perfect for a steady pace
            </p>

            <Slider.Root
              className="relative flex items-center select-none touch-none w-full h-5"
              value={goal}
              onValueChange={setGoal}
              max={60}
              min={5}
              step={5}
            >
              <Slider.Track className="bg-surface2 relative grow rounded-full h-2">
                <Slider.Range className="absolute bg-gradient-to-r from-accent to-secondary rounded-full h-full" />
              </Slider.Track>
              <Slider.Thumb
                className="block w-7 h-7 bg-white shadow-[0_2px_10px_rgba(0,0,0,0.5)] rounded-[10px] hover:bg-gray-50 focus:outline-none focus:ring-4 focus:ring-accent/30 transition-all cursor-grab active:cursor-grabbing"
                aria-label="Daily goal"
              />
            </Slider.Root>
            
            <div className="flex justify-between w-full mt-4 text-xs text-muted-foreground font-medium">
              <span>5m</span>
              <span>60m</span>
            </div>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
          <button
            onClick={handleFinish}
            disabled={updateMutation.isPending}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-primary to-secondary text-white font-bold flex items-center justify-center gap-2 shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all hover:-translate-y-1 active:translate-y-0 disabled:opacity-50"
          >
            {updateMutation.isPending ? "Setting up..." : "Complete Setup"}
            {!updateMutation.isPending && <Check className="w-5 h-5" />}
          </button>
        </motion.div>
      </div>
    </div>
  );
}
