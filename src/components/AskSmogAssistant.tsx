import React, { useState, useRef, useEffect } from 'react';
import {
  Send,
  Sparkles,
  Bot,
  User,
  HelpCircle,
  Copy,
  Check,
  ShieldCheck,
  Wind,
} from 'lucide-react';
import { aeroAIService } from '../services/aeroAIService';
import { ChatMessage, FamilyProfile, LocationAQI } from '../types/airQuality';

interface AskSmogAssistantProps {
  location: LocationAQI;
  profile: FamilyProfile;
  initialQuery?: string;
}

export const AskSmogAssistant: React.FC<AskSmogAssistantProps> = ({
  location,
  profile,
  initialQuery,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      timestamp: 'Just now',
      text: `Hello! I am **SmogShield AI**, your clean air copilot for **${location.city}** (Current AQI: **${location.currentAQI}**).

Ask me anything about low-emission commutes, building a DIY Corsi-Rosenthal air filter, safe window airing times, mask fit tests for children, or protecting vulnerable family members.`,
      actionPills: [
        'When is the safest time to air out my house today?',
        'How do I build a DIY air purifier under $50?',
        'Which mask works best for winter smog?',
        'Can children play outdoors during morning smog?',
      ],
      evidenceTags: ['SmogShield Atmospheric Engine', 'EPA & WHO Clean Air Guidelines'],
    },
  ]);

  const [inputQuery, setInputQuery] = useState(initialQuery || '');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSend = async (queryText?: string) => {
    const textToSend = queryText || inputQuery;
    if (!textToSend.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: textToSend,
    };

    setMessages(prev => [...prev, userMessage]);
    setInputQuery('');
    setIsLoading(true);

    try {
      const response = await aeroAIService.answerQuestion(
        textToSend,
        location,
        profile,
        messages
      );
      setMessages(prev => [...prev, response]);
    } catch (err) {
      setMessages(prev => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          sender: 'assistant',
          timestamp: 'Just now',
          text: 'I encountered an error retrieving clean air guidance. Please try again.',
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl flex flex-col h-[700px] shadow-sm overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 bg-slate-950/70 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-teal-600/20 text-teal-400 flex items-center justify-center border border-teal-500/30">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-bold text-white text-sm">SmogShield Copilot</h3>
            <p className="text-[11px] text-slate-400">
              Personalized guidance for {location.city} • Household: {profile.name}
            </p>
          </div>
        </div>

        <div className="text-xs text-slate-400 bg-slate-800/80 px-2.5 py-1 rounded-md border border-slate-700">
          AQI: <strong className="text-teal-400">{location.currentAQI}</strong> ({location.level})
        </div>
      </div>

      {/* Message List */}
      <div className="flex-1 overflow-y-auto p-6 space-y-5">
        {messages.map((msg) => {
          const isUser = msg.sender === 'user';

          return (
            <div
              key={msg.id}
              className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
            >
              {!isUser && (
                <div className="w-8 h-8 rounded-lg bg-teal-600/30 text-teal-300 flex items-center justify-center shrink-0 border border-teal-500/30 mt-1">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div className={`max-w-2xl space-y-3 ${isUser ? 'items-end' : 'items-start'}`}>
                {/* Bubble */}
                <div
                  className={`p-4 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                    isUser
                      ? 'bg-teal-600 text-white rounded-br-none shadow-md shadow-teal-600/20'
                      : 'bg-slate-950 border border-slate-800 text-slate-200 rounded-bl-none'
                  }`}
                >
                  <div className="whitespace-pre-wrap">{msg.text}</div>

                  {!isUser && (
                    <div className="mt-3 pt-2 border-t border-slate-800/60 flex items-center justify-between text-[11px] text-slate-500">
                      <span>SmogShield AI • {msg.timestamp}</span>
                      <button
                        onClick={() => handleCopy(msg.text, msg.id)}
                        className="hover:text-slate-300 flex items-center gap-1 transition"
                      >
                        {copiedId === msg.id ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-400" />
                            <span className="text-emerald-400">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Copy Advice</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>

                {/* Evidence Tags */}
                {msg.evidenceTags && msg.evidenceTags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 text-[10px]">
                    {msg.evidenceTags.map((tag, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700 font-mono flex items-center gap-1"
                      >
                        <ShieldCheck className="w-3 h-3 text-teal-400" />
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Prompt Pills */}
                {msg.actionPills && msg.actionPills.length > 0 && (
                  <div className="space-y-1.5 pt-1">
                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                      <HelpCircle className="w-3 h-3 text-teal-400" />
                      Related Smog Questions
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {msg.actionPills.map((pill, i) => (
                        <button
                          key={i}
                          onClick={() => handleSend(pill)}
                          className="text-left text-xs px-2.5 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700/80 text-slate-300 hover:text-white border border-slate-700 transition"
                        >
                          {pill}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {isUser && (
                <div className="w-8 h-8 rounded-lg bg-slate-800 text-slate-300 flex items-center justify-center shrink-0 border border-slate-700 mt-1">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          );
        })}

        {isLoading && (
          <div className="flex gap-3 justify-start">
            <div className="w-8 h-8 rounded-lg bg-teal-600/30 text-teal-300 flex items-center justify-center shrink-0 border border-teal-500/30">
              <Sparkles className="w-4 h-4 animate-spin" />
            </div>
            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-slate-400 text-xs rounded-bl-none flex items-center gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-teal-500 animate-ping"></span>
              <span>Synthesizing atmospheric boundary layer data and clean air strategies...</span>
            </div>
          </div>
        )}

        <div ref={chatBottomRef} />
      </div>

      {/* Input Form */}
      <div className="p-4 bg-slate-950 border-t border-slate-800">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            placeholder="Ask about masks, DIY filters, ventilation times, or toddler safety..."
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            disabled={isLoading}
            className="flex-1 bg-slate-900 border border-slate-800 focus:border-teal-500 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-slate-200 placeholder-slate-500 focus:outline-none transition"
          />
          <button
            type="submit"
            disabled={!inputQuery.trim() || isLoading}
            className="p-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 disabled:opacity-40 disabled:hover:bg-teal-600 text-white transition shadow-md shadow-teal-600/20"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
