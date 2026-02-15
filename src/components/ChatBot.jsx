import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';
import { useApp } from '../context/AppContext';

const botResponses = {
  programs: "We offer three programs:\n\n1. **1:1 Executive Coaching** ($1,499) — 12 personalized sessions over 30 days\n2. **Cohort Program** ($699) — 15 group sessions with 10 peers\n3. **Trial Session** ($49) — Single 60-min discovery call\n\nWhich one interests you?",
  pricing: "Our pricing:\n- Trial Session: $49 (single session)\n- Cohort Program: $699 (30 days)\n- 1:1 Coaching: $1,499 (30 days)\n\nAll programs include post-completion support!",
  trial: "Great choice! Our trial session is a 60-minute 1:1 call where we assess your goals and give you actionable advice. It's only $49. Visit the 'Book a Session' page to pick a slot!",
  schedule: "Our sessions are flexible! We offer morning, afternoon, and evening slots. Visit the 'Book a Session' page to see all available times and pick what works best for you.",
  background: "Not at all! This program is specifically designed for IT professionals who come from non-technical backgrounds. We focus on engineering thinking and problem-solving, not coding.",
  cohort: "Our cohort program groups 10 like-minded professionals together for 30 days. You'll have 15 live sessions covering enterprise scenarios, architectural discussions, and leadership skills. It's an incredible networking opportunity too!",
  default: "Thanks for your message! Here are some things I can help with:\n\n- **Programs** — Learn about our coaching options\n- **Pricing** — Get pricing details\n- **Trial** — Book a trial session\n- **Schedule** — Check available times\n\nOr type your specific question and our team will get back to you!",
};

function getBotResponse(message) {
  const lower = message.toLowerCase();
  if (lower.includes('program') || lower.includes('course') || lower.includes('offer'))
    return botResponses.programs;
  if (lower.includes('price') || lower.includes('cost') || lower.includes('fee') || lower.includes('how much'))
    return botResponses.pricing;
  if (lower.includes('trial') || lower.includes('try') || lower.includes('demo'))
    return botResponses.trial;
  if (lower.includes('schedule') || lower.includes('time') || lower.includes('when') || lower.includes('slot'))
    return botResponses.schedule;
  if (lower.includes('code') || lower.includes('coding') || lower.includes('technical') || lower.includes('background'))
    return botResponses.background;
  if (lower.includes('cohort') || lower.includes('group'))
    return botResponses.cohort;
  return botResponses.default;
}

export default function ChatBot() {
  const { chatOpen, setChatOpen, chatMessages, addChatMessage } = useApp();
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const messagesEnd = useRef(null);

  useEffect(() => {
    messagesEnd.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, typing]);

  const handleSend = () => {
    if (!input.trim()) return;
    addChatMessage({ from: 'user', text: input.trim() });
    const userMsg = input.trim();
    setInput('');
    setTyping(true);
    setTimeout(() => {
      addChatMessage({ from: 'bot', text: getBotResponse(userMsg) });
      setTyping(false);
    }, 800);
  };

  const quickActions = [
    { label: 'Programs', msg: 'Tell me about your programs' },
    { label: 'Pricing', msg: 'What are the prices?' },
    { label: 'Trial', msg: 'I want to book a trial' },
  ];

  return (
    <>
      {/* Chat Toggle Button */}
      <button
        onClick={() => setChatOpen(!chatOpen)}
        className={`fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full shadow-xl flex items-center justify-center transition-all hover:scale-110 ${
          chatOpen
            ? 'bg-gray-600 hover:bg-gray-700'
            : 'bg-accent hover:bg-accent-dark'
        }`}
      >
        {chatOpen ? (
          <X className="w-6 h-6 text-white" />
        ) : (
          <MessageCircle className="w-6 h-6 text-white" />
        )}
      </button>

      {/* Chat Window */}
      {chatOpen && (
        <div className="fixed bottom-24 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-96 max-h-[70vh] bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-primary to-primary-light p-4 text-white">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <Bot className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-sm">Ujjiva Assistant</h3>
                <p className="text-xs text-blue-100">We typically reply instantly</p>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-[250px] max-h-[400px]">
            {chatMessages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2 ${msg.from === 'user' ? 'flex-row-reverse' : ''}`}
              >
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                    msg.from === 'user' ? 'bg-accent' : 'bg-primary'
                  }`}
                >
                  {msg.from === 'user' ? (
                    <User className="w-4 h-4 text-white" />
                  ) : (
                    <Bot className="w-4 h-4 text-white" />
                  )}
                </div>
                <div
                  className={`max-w-[75%] px-3 py-2 rounded-2xl text-sm leading-relaxed whitespace-pre-line ${
                    msg.from === 'user'
                      ? 'bg-accent text-white rounded-tr-sm'
                      : 'bg-gray-100 text-gray-800 rounded-tl-sm'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex gap-2">
                <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div className="bg-gray-100 px-4 py-2 rounded-2xl rounded-tl-sm">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEnd} />
          </div>

          {/* Quick Actions */}
          {chatMessages.length <= 2 && (
            <div className="px-4 pb-2 flex gap-2 flex-wrap">
              {quickActions.map((action) => (
                <button
                  key={action.label}
                  onClick={() => {
                    addChatMessage({ from: 'user', text: action.msg });
                    setTyping(true);
                    setTimeout(() => {
                      addChatMessage({ from: 'bot', text: getBotResponse(action.msg) });
                      setTyping(false);
                    }, 800);
                  }}
                  className="px-3 py-1.5 bg-primary/10 text-primary text-xs font-medium rounded-full hover:bg-primary/20 transition-colors"
                >
                  {action.label}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <div className="border-t border-gray-100 p-3">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type a message..."
                className="flex-1 px-4 py-2 bg-gray-50 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 border border-gray-200"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim()}
                className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center hover:bg-primary-light transition-colors disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
