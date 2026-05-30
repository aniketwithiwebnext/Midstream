import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Bot, User, Phone, ArrowUpRight, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ChatMessage {
  role: "user" | "model";
  text: string;
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "model",
      text: "Hello! Welcome to Midstream Pipeline. I'm your Virtual Assistant. How can I help you regarding our pipeline construction, integrity management, or utility consulting services in Florida today?",
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to the bottom of the chat list
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || isLoading) return;

    const userText = message.trim();
    setMessage("");
    
    // Append user message instantly
    const updatedMessages = [...messages, { role: "user", text: userText } as ChatMessage];
    setMessages(updatedMessages);
    setIsLoading(true);

    try {
      // Map history for API mapping (filter initial bubble to save tokens if desired, or send full)
      const historyPayload = messages.map(m => ({
        role: m.role,
        text: m.text
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userText,
          history: historyPayload
        }),
      });

      if (!res.ok) {
        throw new Error("Failed response from server");
      }

      const data = await res.json();
      setMessages(prev => [...prev, { role: "model", text: data.reply }]);
    } catch (error) {
      console.error("Chatbot response error:", error);
      setMessages(prev => [
        ...prev,
        {
          role: "model",
          text: "I apologize, but I am experiencing temporary issues holding a connection. Please feel free to call our Bradenton FL engineering team directly at (303) 916-5910 or email us at funsho.oshunleti@gmail.com.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const suggestTopic = (topicText: string) => {
    setMessage(topicText);
  };

  return (
    <div className="fixed bottom-6 left-6 md:left-auto md:right-24 z-50">
      
      {/* Floating Chat Trigger Circle */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            whileHover={{ scale: 1.05 }}
            onClick={() => setIsOpen(true)}
            className="flex items-center space-x-2 px-5 py-4 rounded-full bg-gradient-to-r from-brand-blue-600 to-accent-cyan text-white shadow-[0_4px_24px_rgba(6,182,212,0.4)] hover:shadow-[0_4px_30px_rgba(6,182,212,0.6)] cursor-pointer group border border-white/10"
            id="chatbot-trigger"
            aria-label="Open virtual advisor"
          >
            <MessageSquare size={20} className="animate-pulse" />
            <span className="text-xs font-semibold uppercase tracking-wider font-display">Ask AI Advisor</span>
            <span className="absolute -top-1 -right-1 h-3 w-3 bg-emerald-500 rounded-full border-2 border-primary-dark"></span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Main Chat Window Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={{ type: "spring", duration: 0.4 }}
            className="glass-panel w-[320px] sm:w-[380px] h-[450px] sm:h-[500px] max-h-[calc(100vh-150px)] rounded-2.5xl shadow-2xl flex flex-col overflow-hidden border border-white/10 relative"
            id="chatbot-window"
          >
            {/* Header Ambient Glow background */}
            <div className="absolute top-0 left-1/4 h-24 w-1/2 bg-brand-blue-500/15 ambient-glow"></div>
            
            {/* Chatbot Window Header */}
            <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between sticky top-0 bg-primary-dark/90 backdrop-blur-md z-10">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-gradient-to-tr from-brand-blue-500 to-accent-cyan rounded-xl text-white">
                  <Bot size={18} />
                </div>
                <div>
                  <h3 className="text-sm font-bold font-display text-white">Midstream AI</h3>
                  <div className="flex items-center space-x-1">
                    <span className="h-1.5 w-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
                    <span className="text-[10px] text-slate-400">Virtual Assistant • Online</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                aria-label="Close chat"
              >
                <X size={18} />
              </button>
            </div>

            {/* Chat Message Scrollable Container Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${
                    msg.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`flex items-start space-x-2 max-w-[85%] ${
                      msg.role === "user" ? "flex-row-reverse space-x-reverse" : "flex-row"
                    }`}
                  >
                    {/* Role Icon Circle */}
                    <div
                      className={`p-1.5 rounded-lg text-xs shrink-0 ${
                        msg.role === "user"
                          ? "bg-slate-700 text-white"
                          : "bg-brand-blue-900/55 text-accent-cyan border border-brand-blue-500/20"
                      }`}
                    >
                      {msg.role === "user" ? <User size={13} /> : <Bot size={13} />}
                    </div>

                    {/* Chat Bubble Markup */}
                    <div
                      className={`px-4 py-3 rounded-2xl text-xs sm:text-sm leading-relaxed whitespace-pre-line ${
                        msg.role === "user"
                          ? "bg-gradient-to-r from-brand-blue-600 to-brand-blue-500 text-white rounded-tr-none shadow-md"
                          : "bg-slate-800/80 text-slate-100 rounded-tl-none border border-slate-700/50"
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                </div>
              ))}

              {/* Bot Typing Simulator Indicator */}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="flex items-start space-x-2 max-w-[85%]">
                    <div className="p-1.5 rounded-lg text-xs bg-brand-blue-900/55 text-accent-cyan border border-brand-blue-500/20 shrink-0">
                      <Bot size={13} />
                    </div>
                    <div className="px-4 py-3 rounded-2xl rounded-tl-none bg-slate-800/80 border border-slate-700/50 flex space-x-1 items-center h-8">
                      <span className="h-1.5 w-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                      <span className="h-1.5 w-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                      <span className="h-1.5 w-1.5 bg-slate-400 rounded-full animate-bounce"></span>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Helper Suggestion Pills */}
            <div className="px-4 py-2 bg-slate-900/40 border-t border-white/5 flex gap-1.5 overflow-x-auto scrollbar-none shrink-0 scroll-smooth">
              <button
                type="button"
                onClick={() => suggestTopic("What services do you offer in Florida?")}
                className="text-[10px] whitespace-nowrap px-2.5 py-1.5 rounded-full bg-slate-800 hover:bg-brand-blue-900 hover:text-accent-cyan transition-colors text-slate-300 border border-slate-700/40 select-none cursor-pointer"
              >
                Our Services
              </button>
              <button
                type="button"
                onClick={() => suggestTopic("What is your Safety record?")}
                className="text-[10px] whitespace-nowrap px-2.5 py-1.5 rounded-full bg-slate-800 hover:bg-brand-blue-900 hover:text-accent-cyan transition-colors text-slate-300 border border-slate-700/40 select-none cursor-pointer"
              >
                Safety & Compliance
              </button>
              <button
                type="button"
                onClick={() => suggestTopic("How do I request a quote?")}
                className="text-[10px] whitespace-nowrap px-2.5 py-1.5 rounded-full bg-slate-800 hover:bg-brand-blue-900 hover:text-accent-cyan transition-colors text-slate-300 border border-slate-700/40 select-none cursor-pointer"
              >
                Request Quote
              </button>
            </div>

            {/* Input Form Submission Section */}
            <form
              onSubmit={handleSendMessage}
              className="p-4 border-t border-white/10 bg-primary-dark/95 flex items-center space-x-2 shrink-0"
            >
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type your question..."
                className="flex-1 text-xs sm:text-sm bg-slate-850 border border-white/10 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-brand-blue-500/60 placeholder-slate-400 transition-colors"
                disabled={isLoading}
              />
              <button
                type="submit"
                disabled={!message.trim() || isLoading}
                className={`p-3 rounded-xl bg-gradient-to-r from-brand-blue-500 to-accent-cyan text-white shadow-md hover:opacity-90 transition-all cursor-pointer ${
                  (!message.trim() || isLoading) ? "opacity-40 cursor-not-allowed" : "hover:-translate-y-0.5"
                }`}
                aria-label="Send message"
              >
                <Send size={14} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
