import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { useAppData } from '../context/AppDataContext';
import {
  X,
  Send,
  MessageCircle,
  MapPin,
  Clock,
  Sparkles,
  ShieldCheck,
  User
} from 'lucide-react';

export default function ChatModal({ booking, onClose }) {
  const { currentUser } = useAuth();
  const { messages, sendMessage } = useAppData();
  const [inputText, setInputText] = useState('');
  const chatBottomRef = useRef(null);

  // Filter messages for this booking
  const bookingMessages = messages.filter((m) => m.bookingId === booking.id);

  // Scroll to bottom when messages update
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [bookingMessages]);

  const handleSend = (textToSend = null) => {
    const text = textToSend || inputText;
    if (!text || !text.trim()) return;

    sendMessage(
      booking.id,
      currentUser.id,
      currentUser.name,
      currentUser.role,
      text
    );

    if (!textToSend) {
      setInputText('');
    }
  };

  // Quick suggestion chips
  const quickSuggestions = [
    'Where is the exact meeting point?',
    'Please ensure strictly vegetarian meal stops.',
    'Could we start 30 minutes earlier?',
    'What should we wear for temple darshan?'
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden flex flex-col h-[600px] animate-fade-in">
        {/* Chat Header */}
        <div className="bg-slate-900 text-white p-4 flex items-center justify-between border-b border-slate-800 shrink-0">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-teal-600 flex items-center justify-center text-white font-bold shadow-md">
              <MessageCircle className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="font-semibold text-sm">
                  {currentUser.role === 'guide' ? booking.touristName : booking.guideName}
                </h3>
                <span className="text-[10px] bg-teal-900 text-teal-300 px-1.5 py-0.2 rounded font-mono">
                  {booking.destinationName}
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                Booking ID: {booking.id} &bull; Status: <span className="text-teal-400">{booking.status}</span>
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Message Thread */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50">
          <div className="text-center my-2">
            <span className="text-[10px] bg-slate-200/80 text-slate-600 px-2.5 py-1 rounded-full font-medium">
              Trip Chat &bull; Coordinate meeting points, food, & timings
            </span>
          </div>

          {bookingMessages.map((msg) => {
            const isMe = msg.senderId === currentUser.id;
            const isSystem = msg.senderRole === 'system';

            if (isSystem) {
              return (
                <div key={msg.id} className="text-center my-2">
                  <span className="text-[11px] bg-sky-100 text-sky-800 px-3 py-1 rounded-full inline-block border border-sky-200 shadow-2xs">
                    {msg.message}
                  </span>
                </div>
              );
            }

            return (
              <div
                key={msg.id}
                className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
              >
                <div className="flex items-center space-x-1 text-[10px] text-slate-400 mb-0.5 px-1">
                  <span className="font-semibold text-slate-600">{msg.senderName}</span>
                  <span>&bull;</span>
                  <span>{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>

                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs shadow-xs leading-relaxed ${
                    isMe
                      ? 'bg-sky-600 text-white rounded-br-xs'
                      : 'bg-white text-slate-800 border border-slate-200 rounded-bl-xs'
                  }`}
                >
                  {msg.message}
                </div>
              </div>
            );
          })}
          <div ref={chatBottomRef} />
        </div>

        {/* Quick Suggestion Chips */}
        <div className="p-2 bg-slate-100 border-t border-slate-200 overflow-x-auto whitespace-nowrap flex space-x-1.5 shrink-0">
          {quickSuggestions.map((sug, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(sug)}
              className="text-[10px] bg-white hover:bg-teal-50 text-slate-700 hover:text-teal-700 border border-slate-300 hover:border-teal-300 px-2.5 py-1 rounded-full transition-all shrink-0"
            >
              {sug}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-3 bg-white border-t border-slate-200 flex items-center space-x-2 shrink-0">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSend();
            }}
            placeholder={`Message ${currentUser.role === 'guide' ? booking.touristName : booking.guideName}...`}
            className="flex-1 text-xs rounded-xl border border-slate-300 p-2.5 focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
          />
          <button
            onClick={() => handleSend()}
            disabled={!inputText.trim()}
            className="bg-sky-600 hover:bg-sky-700 disabled:opacity-40 text-white p-2.5 rounded-xl transition-all shadow-sm"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
