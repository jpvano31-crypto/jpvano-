
import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, Brain, Code, Info, Terminal, Loader2 } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { AIMessage } from '../types';

const AIBotView: React.FC = () => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<AIMessage[]>([
    { role: 'model', text: 'SOU O JPVANO AI. ESTOU PRONTO PARA OTIMIZAR SEU CONTEÚDO E GERAR IDEIAS GLOBAIS. O QUE DESEJA?' }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;
    
    const userText = input.trim().toUpperCase();
    const newMessages = [...messages, { role: 'user', text: userText } as AIMessage];
    setMessages(newMessages);
    setInput('');
    setIsTyping(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: userText,
        config: {
          systemInstruction: "Você é o JPVano AI, o cérebro da rede social JPVano X. Ajude o usuário a criar legendas, sugerir hashtags, categorias e palavras-chave. Seja direto, use tom neobrutalista (caixa alta onde relevante) e fale sobre engajamento global e local.",
          temperature: 0.7,
        },
      });

      const aiText = response.text || "ERRO NA COMUNICAÇÃO NEURAL.";
      setMessages([...newMessages, { role: 'model', text: aiText.toUpperCase() }]);
    } catch (error) {
      setMessages([...newMessages, { role: 'model', text: "FALHA CRÍTICA NO SISTEMA IA. VERIFIQUE CONEXÃO." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#0a0a0a] text-white font-mono animate-in fade-in duration-500">
      <header className="p-8 border-b-4 border-white flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Brain className="w-8 h-8 text-blue-500" strokeWidth={3} />
          <div>
            <h2 className="text-xl font-black uppercase tracking-tighter italic">JPVano AI</h2>
            <p className="text-[8px] font-black text-blue-500 uppercase tracking-widest">Neural Social Engine v1.0</p>
          </div>
        </div>
        <div className="flex space-x-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-[8px] font-black uppercase">Online</span>
        </div>
      </header>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-8 space-y-8 no-scrollbar">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-6 border-4 shadow-[6px_6px_0px_0px_rgba(255,255,255,0.1)] ${m.role === 'user' ? 'border-blue-600 bg-blue-900/20 text-blue-100' : 'border-white bg-black text-white'}`}>
              <div className="flex items-center space-x-2 mb-2 opacity-50">
                {m.role === 'user' ? <Terminal className="w-3 h-3" /> : <Code className="w-3 h-3" />}
                <span className="text-[8px] font-black uppercase">{m.role === 'user' ? 'Terminal_User' : 'JPVano_AI'}</span>
              </div>
              <p className="text-[11px] leading-relaxed font-black tracking-widest uppercase">
                {m.text}
              </p>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start animate-pulse">
            <div className="p-4 border-4 border-white bg-black">
              <Loader2 className="w-4 h-4 animate-spin" />
            </div>
          </div>
        )}
      </div>

      <div className="p-6 border-t-4 border-white bg-black">
        <div className="flex items-center space-x-4 border-4 border-white p-2">
          <input 
            type="text" 
            placeholder="DIGITE UM COMANDO OU IDEIA..." 
            className="flex-1 bg-transparent border-none focus:ring-0 text-[11px] font-black uppercase placeholder:text-gray-700 p-4"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          />
          <button 
            onClick={handleSend}
            disabled={isTyping}
            className="bg-white text-black p-4 active:scale-95 transition-all"
          >
            <Send className="w-5 h-5" strokeWidth={3} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIBotView;
