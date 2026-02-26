import { motion } from "framer-motion";
import { Link } from "wouter";
import { BrainCircuit, Target, Zap } from "lucide-react";

export default function OnboardWelcome() {
  const cards = [
    {
      icon: BrainCircuit,
      title: "Bite-sized Learning",
      desc: "Master complex topics through short, engaging daily content.",
      color: "from-primary/20 to-primary/5",
      iconColor: "text-primary"
    },
    {
      icon: Target,
      title: "Personalized Feed",
      desc: "An algorithm tailored to your exact interests and goals.",
      color: "from-secondary/20 to-secondary/5",
      iconColor: "text-secondary"
    },
    {
      icon: Zap,
      title: "AI Powered",
      desc: "Chat with our AI tutor instantly to clarify any concept.",
      color: "from-accent/20 to-accent/5",
      iconColor: "text-accent"
    }
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col px-6 py-12 relative overflow-hidden">
      {/* Decorative Blob */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[120px] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex-1 flex flex-col relative z-10"
      >
        <div className="mt-8 mb-12">
          <h1 className="text-4xl font-display font-bold text-white mb-4">
            Welcome to <br/>
            <span className="text-gradient">LearnFlow</span>
          </h1>
          <p className="text-muted-foreground text-lg">
            Your journey to continuous learning starts right here.
          </p>
        </div>

        <div className="space-y-4 flex-1">
          {cards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + (i * 0.1) }}
              className={`p-6 rounded-3xl bg-gradient-to-br ${card.color} border border-white/5 flex gap-4 items-start backdrop-blur-md`}
            >
              <div className="bg-surface1 p-3 rounded-2xl shadow-lg shadow-black/20">
                <card.icon className={`w-6 h-6 ${card.iconColor}`} />
              </div>
              <div>
                <h3 className="font-display font-bold text-white text-lg mb-1">{card.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{card.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 space-y-4">
          <Link href="/onboard-topics" className="block w-full py-4 rounded-2xl bg-primary text-primary-foreground font-bold text-center shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all hover:scale-[1.02] active:scale-[0.98]">
            Get Started
          </Link>
          <a href="/api/login" className="block w-full py-4 rounded-2xl bg-surface1 text-white font-semibold text-center border border-white/5 hover:bg-surface2 transition-all">
            I already have an account
          </a>
        </div>
      </motion.div>
    </div>
  );
}
