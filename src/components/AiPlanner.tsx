import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, MessageSquare, ArrowRight, CornerDownLeft, RefreshCw, User } from 'lucide-react';
import { ChatMessage } from '../types';

export default function AiPlanner() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init',
      sender: 'ai',
      text: "Mano Boy: Olá! Sou o teu Treinador de Candongueiros. Se quiseres saber quantos Kwanzas deves ter no bolso, qual gesto de mão deves fazer para apanhar um chapa, ou como gritar 'Fica na paragem, chefe!' – estou aqui para te ajudar. Pergunta-me qualquer coisa ou escolhe uma das opções sugeridas abaixo!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll messaging chat
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async (textToSend?: string) => {
    const queryText = textToSend || inputValue.trim();
    if (!queryText) return;

    if (!textToSend) setInputValue('');

    const newMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text: queryText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, newMsg]);
    setIsTyping(true);

    try {
      // Fetch response from server-side Gemini API router proxy
      const response = await fetch('/api/transit/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, newMsg].map((m) => ({
            sender: m.sender,
            text: m.text
          }))
        })
      });

      if (!response.ok) {
        throw new Error("Guidance endpoint returned an issue.");
      }

      const data = await response.json();
      
      setMessages((prev) => [
        ...prev,
        {
          id: `reply-${Date.now()}`,
          sender: 'ai',
          text: data.text,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } catch (err: any) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          sender: 'ai',
          text: "Mano Boy: Ocorreu um engarrafamento temporário no trânsito de Luanda. Tenta mandar outro grito daqui a pouco, chefe!",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  // Pre-configured suggestions
  const SUGGESTED_CHIPS = [
    { label: "Rota Viana ➔ Mutamba?", query: "Como chego de Viana ao Mutamba diretamente de candongueiro?" },
    { label: "O que é um 'Cobrador'?", query: "Explica o que faz o Cobrador no calão do trânsito de Luanda." },
    { label: "Sinal para o Mutamba?", query: "Explica o sinal de mão necessário para ir ao Mutamba." },
    { label: "Preços em Luanda?", query: "Quanto custa em média uma viagem de candongueiro em Kwanzas (AOA)?" }
  ];

  return (
    <div className="flex-1 flex flex-col h-full bg-slate-50 min-h-[500px]">
      
      {/* Messages viewport */}
      <div className="flex-1 overflow-y-auto p-5 space-y-4">
        {messages.map((m) => {
          const isUser = m.sender === 'user';
          return (
            <div
              key={m.id}
              className={`flex items-start gap-2.5 ${isUser ? 'flex-row-reverse' : ''}`}
            >
              {/* Profile icon */}
              <div className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center font-bold text-xs shadow-sm ${
                isUser ? 'bg-primary text-white' : 'bg-slate-900 border border-slate-700 text-blue-400'
              }`}>
                {isUser ? <User size={14} /> : '🚌'}
              </div>

              {/* Message text container */}
              <div className={`max-w-[78%] rounded-2xl p-4 shadow-sm relative ${
                isUser
                  ? 'bg-[#003ec7] text-white rounded-tr-none border border-[#0052ff]/20'
                  : 'bg-white text-slate-800 rounded-tl-none border border-slate-100'
              }`}>
                {/* Format markdown slightly */}
                <span className="text-xs font-medium font-sans leading-relaxed whitespace-pre-wrap block">
                  {m.text}
                </span>
                
                <span className={`text-[8px] font-mono mt-2 block select-none ${
                  isUser ? 'text-blue-200 text-right' : 'text-slate-400'
                }`}>
                  {m.timestamp}
                </span>
              </div>
            </div>
          );
        })}

        {isTyping && (
          <div className="flex items-start gap-2.5">
            <div className="w-8 h-8 rounded-full bg-slate-900 flex items-center justify-center text-xs text-blue-400 font-bold shrink-0">
              🚌
            </div>
            <div className="bg-white rounded-2xl rounded-tl-none p-4 shadow-sm border border-slate-100 flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce"></span>
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce delay-100"></span>
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce delay-200"></span>
              <span className="text-[10px] text-slate-400 font-sans ml-2">Mano Boy está a analisar a paragem...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggestion Quick Chips */}
      <div className="px-5 py-2 overflow-x-auto bg-white border-t border-slate-100 flex gap-2 scrollbar-none shrink-0 select-none">
        {SUGGESTED_CHIPS.map((chip, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(chip.query)}
            className="px-3 py-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-150 rounded-full text-[10px] font-bold text-slate-600 transition-colors shrink-0 flex items-center gap-1 cursor-pointer"
          >
            <Sparkles size={10} className="text-blue-500" />
            {chip.label}
          </button>
        ))}
      </div>

      {/* Control Input Dock bar */}
      <div className="p-4 bg-white border-t border-slate-100 flex gap-2 shrink-0">
        <input
          id="input-ai-chat"
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Perguntar ao Mano Boy (Ex: 'Como ir de Viana para a Cuca?')"
          className="flex-1 bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-xs font-bold text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-400 focus:bg-white transition-all"
        />
        <button
          id="btn-send-chat"
          onClick={() => handleSend()}
          className="bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 hover:bg-gradient-to-br text-white p-3 rounded-xl transition-all shadow shadow-blue-500/20 active:scale-95 flex items-center justify-center cursor-pointer"
        >
          <Send size={15} />
        </button>
      </div>

    </div>
  );
}
