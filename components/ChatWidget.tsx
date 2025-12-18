import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, Send, X, User, Bot, Loader2 } from 'lucide-react';

// Fallback responses (used when API is unavailable)
const fallbackResponses: { keywords: string[], response: string }[] = [
  {
    keywords: ['preço', 'valor', 'custo', 'quanto', 'investimento', 'mensalidade'],
    response: 'O investimento para o BPO Financeiro Completo é de R$ 4.000/mês, com contrato mínimo de 6 meses para implementação efetiva. Esse valor inclui toda a gestão de contas a pagar/receber, conciliação bancária e interface contábil. Quer saber mais detalhes? Fale direto com a Angélica pelo WhatsApp!'
  },
  {
    keywords: ['serviço', 'serviços', 'oferece', 'faz', 'trabalho', 'bpo'],
    response: 'Oferecemos BPO Financeiro completo: gestão de contas a pagar e receber, conciliação bancária diária, fluxo de caixa, interface contábil e relatórios gerenciais. Tudo 100% remoto! Para um diagnóstico personalizado, entre em contato pelo WhatsApp.'
  },
  {
    keywords: ['contato', 'whatsapp', 'telefone', 'falar', 'conversar', 'agendar'],
    response: 'Você pode falar diretamente com a Angélica Domingos pelo WhatsApp: (16) 99704-1757. Ela terá prazer em entender suas necessidades e propor a melhor solução!'
  },
  {
    keywords: ['olá', 'oi', 'ola', 'bom dia', 'boa tarde', 'boa noite', 'hey', 'hi'],
    response: 'Olá! Que bom ter você aqui! 😊 Sou a assistente da Angélica Domingos, especialista em BPO Financeiro. Posso ajudar com informações sobre nossos serviços, preços ou agendar uma conversa. O que você gostaria de saber?'
  },
  {
    keywords: ['como funciona', 'processo', 'metodologia', 'etapas'],
    response: 'Nossa metodologia é simples: 1) Diagnóstico inicial gratuito, 2) Proposta personalizada, 3) Onboarding em até 15 dias, 4) Operação 100% remota com reuniões mensais de alinhamento. O ciclo completo de maturação é de 6 meses. Quer agendar um diagnóstico?'
  },
  {
    keywords: ['remoto', 'presencial', 'online', 'distância'],
    response: 'Sim! Todo o atendimento é 100% remoto, o que reduz custos e aumenta a agilidade. Utilizamos ferramentas seguras e comunicação direta via WhatsApp e e-mail. Funciona muito bem para empresas de todo o Brasil!'
  },
  {
    keywords: ['angélica', 'angelica', 'quem', 'sobre', 'especialista'],
    response: 'Angélica Domingos é Analista Financeira com experiência em reestruturação e organização de departamentos financeiros. Sua missão é transformar processos caóticos em sistemas de alta performance e previsibilidade. Quer conhecê-la? Agende uma conversa pelo WhatsApp!'
  }
];

const getDefaultResponse = (): string => {
  return 'Obrigado pela sua mensagem! Para um atendimento mais completo e personalizado, recomendo falar diretamente com a Angélica pelo WhatsApp (16) 99704-1757. Ela poderá tirar todas as suas dúvidas sobre BPO Financeiro!';
};

const findFallbackResponse = (userMessage: string): string => {
  const lowerMsg = userMessage.toLowerCase();
  for (const item of fallbackResponses) {
    if (item.keywords.some(kw => lowerMsg.includes(kw))) {
      return item.response;
    }
  }
  return getDefaultResponse();
};

const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'bot', text: string }[]>([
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

    // Simulate a brief delay to feel more natural
    await new Promise(resolve => setTimeout(resolve, 800));

    // Use fallback response system
    const botText = findFallbackResponse(userMsg);
    setMessages(prev => [...prev, { role: 'bot', text: botText }]);
    setIsLoading(false);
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
                <div className={`max-w-[85%] p-4 rounded-2xl flex items-start space-x-2 ${m.role === 'user'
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
                  <span className="text-xs text-slate-400 font-medium italic">Digitando...</span>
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
              className="flex-grow bg-slate-100 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-900/10 transition-all"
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
