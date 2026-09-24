import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, X, Sparkles, User, Terminal, Loader2 } from 'lucide-react';
import { aiAssistantKnowledge, personalData } from '../data/portfolioData';

export default function AIChatBot({ isOpen, onClose }) {
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: `Hello! I am Om's AI Virtual Assistant. Ask me anything about Om's B.Tech CSE background, AI projects, skills, or internship availability!`,
      time: 'Just now'
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  const suggestedPrompts = [
    "What are Om's core skills?",
    "Tell me about Om's AI projects",
    "Is Om available for internships?",
    "How does the Spline 3D Hero work?"
  ];

  useEffect(() => {
    if (isOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  if (!isOpen) return null;

  const handleSend = (textToSend) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    const userMsg = {
      sender: 'user',
      text: query,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setIsTyping(true);

    // Simulate AI response matching keywords
    setTimeout(() => {
      const lowerQuery = query.toLowerCase();
      let matchedResponse = null;

      for (const item of aiAssistantKnowledge) {
        if (item.keywords.some(k => lowerQuery.includes(k))) {
          matchedResponse = item.response;
          break;
        }
      }

      if (!matchedResponse) {
        matchedResponse = `Om Gupta is a B.Tech Computer Science student at S.R.M. Institute of Science & Technology, Chennai (CGPA: 9.02) and Founder Scholarship recipient. He specializes in C++, Java, Python, React, Flutter, and Node.js. Feel free to contact him at ${personalData.email}!`;
      }

      setMessages(prev => [
        ...prev,
        {
          sender: 'bot',
          text: matchedResponse,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
      setIsTyping(false);
    }, 700);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xl animate-in fade-in duration-200">
      <div className="glass-panel max-w-lg w-full rounded-3xl p-6 relative border border-white/20 shadow-2xl flex flex-col h-[580px]">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-apple-accent via-apple-purple to-apple-cyan p-[1px]">
              <div className="w-full h-full bg-[#0a0a0e] rounded-[15px] flex items-center justify-center">
                <Bot className="w-5 h-5 text-apple-accent" />
              </div>
            </div>
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <span>Om AI Replica</span>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              </h3>
              <p className="text-[11px] font-mono text-apple-muted">
                Interactive Assistant • B.Tech CSE Knowledge Base
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/5 text-apple-muted hover:text-white hover:bg-white/15 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto py-4 space-y-4 pr-2">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex items-start gap-2.5 ${
                msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'
              }`}
            >
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs shrink-0 ${
                msg.sender === 'user' ? 'bg-apple-accent text-white' : 'bg-white/10 text-apple-purple'
              }`}>
                {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              <div className={`max-w-[80%] p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-apple-accent text-white rounded-tr-none'
                  : 'bg-white/10 text-apple-text border border-white/10 rounded-tl-none'
              }`}>
                <p>{msg.text}</p>
                <span className="block text-[10px] text-white/50 mt-1 text-right font-mono">
                  {msg.time}
                </span>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex items-center gap-2 text-xs font-mono text-apple-muted pl-2">
              <Loader2 className="w-3.5 h-3.5 animate-spin text-apple-accent" />
              <span>Om AI is generating response...</span>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Suggested Quick Prompts */}
        <div className="py-2 border-t border-white/10">
          <p className="text-[10px] font-mono text-apple-muted mb-2">Suggested Prompts:</p>
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {suggestedPrompts.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(prompt)}
                className="px-3 py-1 rounded-full text-[11px] font-mono bg-white/5 hover:bg-white/15 border border-white/10 text-apple-subtext hover:text-white whitespace-nowrap transition-colors"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>

        {/* Input Bar */}
        <form
          onSubmit={(e) => { e.preventDefault(); handleSend(); }}
          className="flex items-center gap-2 pt-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask anything about Om..."
            className="flex-1 px-4 py-2.5 rounded-full bg-white/5 border border-white/15 text-xs sm:text-sm text-white placeholder-apple-muted focus:outline-none focus:border-apple-accent font-sans"
          />
          <button
            type="submit"
            disabled={!input.trim()}
            className="p-2.5 rounded-full apple-button-primary disabled:opacity-50 transition-opacity"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

      </div>
    </div>
  );
}
