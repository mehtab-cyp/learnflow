import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, Sparkles, Loader2 } from "lucide-react";
import { useChatMessage } from "@/hooks/use-chat";

interface AiAssistantSheetProps {
  isOpen: boolean;
  onClose: () => void;
  contentId: number;
  contentTitle: string;
}

export function AiAssistantSheet({ isOpen, onClose, contentId, contentTitle }: AiAssistantSheetProps) {
  const [message, setMessage] = useState("");
  const [chatHistory, setChatHistory] = useState<{role: 'user' | 'ai', text: string}[]>([]);
  const chatMutation = useChatMessage();

  // Reset history when opened for a different article
  useEffect(() => {
    if (isOpen) {
      setChatHistory([
        { role: 'ai', text: `Hi! I'm your learning assistant. What would you like to explore about "${contentTitle}"?` }
      ]);
    }
  }, [isOpen, contentTitle]);

  const handleSend = () => {
    if (!message.trim()) return;
    
    const userMsg = message;
    setChatHistory(prev => [...prev, { role: 'user', text: userMsg }]);
    setMessage("");

    chatMutation.mutate({ contentId, message: userMsg }, {
      onSuccess: (data) => {
        setChatHistory(prev => [...prev, { role: 'ai', text: data.reply }]);
      },
      onError: () => {
        setChatHistory(prev => [...prev, { role: 'ai', text: "Sorry, I had trouble processing that. Please try again." }]);
      }
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
          />
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed bottom-0 left-0 right-0 h-[85vh] bg-surface1 border-t border-white/10 rounded-t-3xl z-[101] flex flex-col shadow-2xl shadow-primary/10 max-w-2xl mx-auto"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-secondary to-primary flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-white">AI Assistant</h3>
                  <p className="text-xs text-muted-foreground line-clamp-1">{contentTitle}</p>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="w-10 h-10 rounded-full bg-surface2 flex items-center justify-center text-muted-foreground hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat History */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {chatHistory.map((msg, i) => (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  key={i} 
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[85%] p-4 rounded-2xl ${
                    msg.role === 'user' 
                      ? 'bg-primary text-primary-foreground rounded-tr-sm' 
                      : 'bg-surface2 text-white rounded-tl-sm border border-white/5'
                  }`}>
                    <p className="text-sm leading-relaxed">{msg.text}</p>
                  </div>
                </motion.div>
              ))}
              {chatMutation.isPending && (
                <div className="flex justify-start">
                  <div className="bg-surface2 p-4 rounded-2xl rounded-tl-sm border border-white/5">
                    <Loader2 className="w-5 h-5 text-primary animate-spin" />
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="p-4 border-t border-white/5 bg-background/50">
              <div className="relative flex items-center max-w-2xl mx-auto">
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask a question..."
                  className="w-full bg-surface2 border border-white/10 rounded-full pl-6 pr-14 py-4 text-sm text-white placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all"
                />
                <button 
                  onClick={handleSend}
                  disabled={!message.trim() || chatMutation.isPending}
                  className="absolute right-2 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center disabled:opacity-50 disabled:bg-surface2 disabled:text-muted-foreground transition-all"
                >
                  <Send className="w-4 h-4 ml-0.5" />
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
