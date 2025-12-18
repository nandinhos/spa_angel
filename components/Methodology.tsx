
import React from 'react';
import { Smartphone, Calendar, Wifi, MessageSquareText } from 'lucide-react';

const steps = [
  {
    icon: <Wifi className="w-8 h-8" />,
    title: "Atuação Remota",
    desc: "Suporte 100% online, reduzindo custos de infraestrutura."
  },
  {
    icon: <Smartphone className="w-8 h-8" />,
    title: "Comunicação Ágil",
    desc: "WhatsApp e E-mail diretos para resolução veloz."
  },
  {
    icon: <Calendar className="w-8 h-8" />,
    title: "Reuniões Mensais",
    desc: "Alinhamento estratégico periódico para revisão de metas."
  },
  {
    icon: <MessageSquareText className="w-8 h-8" />,
    title: "Transparência",
    desc: "Relatórios de fácil leitura sobre a saúde do negócio."
  }
];

const Methodology: React.FC = () => {
  return (
    <section id="metodologia" className="min-h-screen flex flex-col justify-center py-24 bg-slate-950/30 snap-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-3 gap-16">
          <div className="lg:col-span-1">
            <h2 className="text-emerald-500 font-bold uppercase tracking-widest text-xs mb-4">Workflow</h2>
            <h3 className="text-4xl font-serif text-white mb-6">Metodologia Ágil</h3>
            <p className="text-slate-400 text-lg leading-relaxed mb-8">
              Processos desenhados para se integrar à sua rotina sem fricção.
            </p>
            <div className="glass-panel p-6 rounded-2xl border-l-2 border-l-amber-500 bg-gradient-to-r from-amber-500/10 to-transparent">
              <p className="text-sm font-medium text-amber-400 mb-2 uppercase tracking-wider">Ciclo Sugerido</p>
              <p className="text-3xl font-bold text-white">6 Meses</p>
              <p className="text-xs text-slate-400 mt-2">Para maturação completa dos processos.</p>
            </div>
          </div>

          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-6">
            {steps.map((step, idx) => (
              <div key={idx} className="p-8 rounded-3xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors group">
                <div className="text-emerald-400 mb-4 group-hover:scale-110 transition-transform origin-left">
                  {step.icon}
                </div>
                <h4 className="text-lg font-bold text-white mb-2">{step.title}</h4>
                <p className="text-slate-400 text-sm">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Methodology;
