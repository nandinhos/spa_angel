
import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, Send, X, User, Bot, Loader2 } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';

const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{role: 'user' | 'bot', text: string}[]>([
    { role: 'bot', text: 'Olá! Sou a assistente virtual da Angélica Domingos. Como posso ajudar na organização financeira da sua empresa hoje?' }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOpenChat = () => setIsOpen(true);
    window.addEventListener('open-chat', handleOpenChat);
    return () => window.removeEventListener('open-chat', handleOpenChat);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: userMsg,
        config: {
          systemInstruction: `Você é uma assistente virtual profissional e elegante chamada "Angélica Assist". 
          Sua missão é explicar os serviços de BPO Financeiro e Gestão Administrativa da Angélica Domingos.
          Fatos sobre a Angélica: 
          - Analista Financeira especialista em organização e reestruturação.
          - Oferece BPO (Business Process Outsourcing) Financeiro por R$ 4.000/mês.
          - Foca em contas a pagar, receber, conciliação e interface contábil.
          - Atendimento 100% remoto.
          - Tom de voz: Profissional, prestativo, confiante e ético. 
          Se perguntarem algo fora de finanças, peça gentilmente para focar no BPO.`,
        }
      });

      const botText = response.text || "Desculpe, tive um pequeno problema ao processar. Poderia repetir ou me chamar no WhatsApp?";
      setMessages(prev => [...prev, { role: 'bot', text: botText }]);
    } catch (error) {
      console.error("Erro no chat:", error);
      setMessages(prev => [...prev, { role: 'bot', text: "No momento estou offline para manutenção, mas você pode clicar no botão de WhatsApp para falar diretamente com a Angélica!" }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-[60]">
      {isOpen ? (
        <div className="bg-white w-[380px] h-[550px] rounded-[2rem] shadow-2xl border border-slate-200 flex flex-col overflow-hidden animate-in fade-in zoom-in duration-300">
          <div className="bg-blue-900 p-6 flex justify-between items-center text-white">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center font-bold text-white shadow-lg">A</div>
              <div>
                <p className="font-bold">Consultoria Express</p>
                <p className="text-xs text-blue-200">Online Agora</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-blue-800 p-2 rounded-full transition-colors">
              <X size={20} />
            </button>
          </div>

          <div ref={scrollRef} className="flex-grow p-6 overflow-y-auto space-y-4 bg-slate-50/50">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-4 rounded-2xl flex items-start space-x-2 ${
                  m.role === 'user' 
                    ? 'bg-blue-900 text-white rounded-tr-none' 
                    : 'bg-white text-slate-700 shadow-md border border-slate-100 rounded-tl-none'
                }`}>
                  {m.role === 'bot' ? <Bot size={16} className="mt-1 shrink-0 text-emerald-600" /> : <User size={16} className="mt-1 shrink-0" />}
                  <p className="text-sm leading-relaxed">{m.text}</p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white p-4 rounded-2xl border border-slate-100 flex items-center space-x-2 shadow-sm">
                  <Loader2 size={16} className="animate-spin text-emerald-600" />
                  <span className="text-xs text-slate-400 font-medium italic">Analisando sua solicitação...</span>
                </div>
              </div>
            )}
          </div>

          <div className="p-4 bg-white border-t border-slate-100 flex items-center space-x-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Pergunte sobre BPO..."
              className="flex-grow bg-slate-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-900/10 transition-all"
            />
            <button 
              disabled={isLoading}
              onClick={handleSend}
              className={`p-3 rounded-xl transition-all ${isLoading ? 'bg-slate-300 text-white' : 'bg-blue-900 text-white hover:bg-blue-800 shadow-lg shadow-blue-900/20'}`}
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-blue-900 text-white w-16 h-16 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all group relative"
        >
          <div className="absolute inset-0 rounded-full bg-blue-900 animate-ping opacity-20"></div>
          <MessageCircle size={28} className="group-hover:rotate-12 transition-transform" />
        </button>
      )}
    </div>
  );
};

export default ChatWidget;
