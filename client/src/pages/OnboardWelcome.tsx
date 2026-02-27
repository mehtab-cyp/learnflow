import { motion } from "framer-motion";
import { Link } from "wouter";
import { BrainCircuit, Target, Zap } from "lucide-react";

export default function OnboardWelcome() {
  const cards = [
    {
      icon: BrainCircuit,
      title: "Curation Engine",
      desc: "Distilling global insights into actionable, bite-sized learning paths.",
      color: "from-white/[0.05] to-transparent",
      iconColor: "text-primary"
    },
    {
      icon: Target,
      title: "Contextual Feed",
      desc: "Experience an interface that evolves with your intellectual curiosity.",
      color: "from-white/[0.05] to-transparent",
      iconColor: "text-secondary"
    },
    {
      icon: Zap,
      title: "Deep Dialogue",
      desc: "Engage with content through our integrated AI for immediate clarity.",
      color: "from-white/[0.05] to-transparent",
      iconColor: "text-accent"
    }
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col px-8 py-16 relative overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute top-[-10%] right-[-10%] w-[400px] h-[400px] bg-primary/10 rounded-full blur-[100px] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "circOut" }}
        className="flex-1 flex flex-col relative z-10 max-w-md mx-auto w-full"
      >
        <div className="mt-12 mb-16 text-center">
          <h1 className="text-5xl font-display font-black text-white mb-6 leading-[1.1] tracking-tight">
            Elevate your <br/>
            <span className="text-gradient">Daily Flux</span>
          </h1>
          <p className="text-muted-foreground text-lg font-medium leading-relaxed max-w-[280px] mx-auto">
            Precision learning for the modern intellectual.
          </p>
        </div>

        <div className="space-y-4 flex-1">
          {cards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i, duration: 0.6 }}
              className={`p-6 rounded-[2rem] bg-gradient-to-br ${card.color} border border-white/[0.08] flex gap-5 items-center backdrop-blur-sm group hover:border-white/20 transition-colors`}
            >
              <div className="bg-surface2 p-4 rounded-2xl border border-white/5 shadow-inner">
                <card.icon className={`w-5 h-5 ${card.iconColor}`} />
              </div>
              <div className="flex-1">
                <h3 className="font-display font-bold text-white text-base mb-0.5 tracking-tight">{card.title}</h3>
                <p className="text-muted-foreground/80 text-[13px] leading-snug">{card.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 space-y-4">
          <Link href="/onboard-topics" className="block w-full py-5 rounded-[2rem] bg-white text-black font-extrabold text-center shadow-2xl hover:bg-white/90 transition-all hover:scale-[1.01] active:scale-[0.99] tracking-tight">
            Initialize Journey
          </Link>
          <a href="/api/login" className="block w-full py-4 text-muted-foreground font-semibold text-center hover:text-white transition-colors text-sm">
            Access Existing Terminal
          </a>
        </div>
      </motion.div>
    </div>
  );
}
