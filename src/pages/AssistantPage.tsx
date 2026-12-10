import React, { useState } from 'react';
import { Bot, MessageSquareText, Send, Sparkles, User } from 'lucide-react';
import { useSwarm } from '../context/SwarmContext';
import { answerOperatorQuery } from '../engine/assistantEngine';

interface ChatMsg {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

const QUICK_PROMPTS = [
  'Which area needs immediate assistance?',
  'Which warehouse has enough water?',
  'Which vehicle is available?',
  'What happens if a road is blocked?',
  'How should supplies be distributed?',
  'Generate an emergency response summary.',
];

export const AssistantPage: React.FC = () => {
  const { state } = useSwarm();
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      id: 'init-1',
      sender: 'assistant',
      text: 'JEEVANSETU AI Emergency Assistant online. Ask any operational question about priorities, warehouse water stock, available fleet, blocked-road detours, or summary reports — all answers are grounded strictly in live application state.',
      timestamp: new Date().toLocaleTimeString(),
    },
  ]);

  const submitQuery = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMsg: ChatMsg = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: trimmed,
      timestamp: new Date().toLocaleTimeString(),
    };
    const replyText = answerOperatorQuery(trimmed, state);
    const botMsg: ChatMsg = {
      id: `a-${Date.now() + 1}`,
      sender: 'assistant',
      text: replyText,
      timestamp: new Date().toLocaleTimeString(),
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  return (
    <div className="space-y-5 animate-fade-in max-w-5xl mx-auto">
      <div>
        <h1 className="font-display text-2xl font-bold text-white flex items-center gap-2">
          <MessageSquareText className="w-6 h-6 text-sky-400" />
          AI Emergency Assistant
        </h1>
        <p className="text-xs sm:text-sm text-slate-400">
          Grounded operator co-pilot querying live warehouse stock, priority scores, fleet readiness, and simulated road network routes.
        </p>
      </div>

      {/* Quick Prompt Chips */}
      <div className="flex flex-wrap gap-2">
        {QUICK_PROMPTS.map((prompt) => (
          <button
            key={prompt}
            onClick={() => submitQuery(prompt)}
            className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-sky-500/30 text-xs text-sky-300 flex items-center gap-1.5 transition cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-sky-400" />
            {prompt}
          </button>
        ))}
      </div>

      {/* Chat Panel */}
      <div className="rounded-2xl bg-[#0B1324] border border-slate-800 flex flex-col h-[520px]">
        <div className="flex-1 p-5 overflow-y-auto space-y-4">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex gap-3 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {m.sender === 'assistant' && (
                <div className="w-8 h-8 rounded-xl bg-sky-500/20 border border-sky-500/30 flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4 text-sky-400" />
                </div>
              )}

              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 text-xs sm:text-sm whitespace-pre-line leading-relaxed ${
                  m.sender === 'user'
                    ? 'bg-sky-600 text-white'
                    : 'bg-slate-900/90 border border-slate-800 text-slate-200'
                }`}
              >
                {m.text.split('**').map((part, i) =>
                  i % 2 === 1 ? (
                    <strong key={i} className="font-semibold text-white">
                      {part}
                    </strong>
                  ) : (
                    <span key={i}>{part}</span>
                  )
                )}
                <div className="text-[10px] opacity-55 mt-1.5 font-mono-tech">{m.timestamp}</div>
              </div>

              {m.sender === 'user' && (
                <div className="w-8 h-8 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0">
                  <User className="w-4 h-4 text-slate-300" />
                </div>
              )}
            </div>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            submitQuery(input);
          }}
          className="p-4 border-t border-slate-800 flex gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about priorities, water reserves, vehicles, blocked roads, or operational summary..."
            className="flex-1 px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white focus:outline-none focus:border-sky-500"
          />
          <button
            type="submit"
            className="px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-sm font-semibold flex items-center gap-2 cursor-pointer"
          >
            <Send className="w-4 h-4" />
            Ask
          </button>
        </form>
      </div>
    </div>
  );
};
