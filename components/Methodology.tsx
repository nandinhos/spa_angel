
import React from 'react';
import { Smartphone, Calendar, Wifi, MessageSquareText } from 'lucide-react';

const steps = [
  {
    icon: <Wifi className="w-10 h-10" />,
    title: "Atuação Remota",
    desc: "Suporte total à distância, garantindo agilidade e redução de custos com infraestrutura física."
  },
  {
    icon: <Smartphone className="w-10 h-10" />,
    title: "Comunicação Ágil",
    desc: "Acesso direto via WhatsApp e E-mail para resoluções rápidas no dia a dia."
  },
  {
    icon: <Calendar className="w-10 h-10" />,
    title: "Reuniões Periódicas",
    desc: "Encontros de alinhamento recorrentes para revisão de metas e resultados."
  },
  {
    icon: <MessageSquareText className="w-10 h-10" />,
    title: "Transparência Total",
    desc: "Relatórios mensais detalhados sobre a saúde financeira e rotinas administrativas."
  }
];

const Methodology: React.FC = () => {
  return (
    <section id="metodologia" className="py-24 bg-blue-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-16">
          <div className="lg:col-span-1">
            <h2 className="text-emerald-400 font-bold uppercase tracking-widest text-sm mb-4">Como eu trabalho</h2>
            <h3 className="text-4xl font-bold leading-tight mb-6">Metodologia Focada em Resultados</h3>
            <p className="text-blue-200 text-lg leading-relaxed mb-8">
              A prestação de serviço é mensal e recorrente, desenhada para se tornar um braço estratégico da sua empresa.
            </p>
            <div className="bg-blue-900/50 p-6 rounded-2xl border border-blue-800">
              <p className="text-sm font-medium text-emerald-400 mb-2 italic">Contrato Mínimo Sugerido:</p>
              <p className="text-xl font-bold">6 Meses</p>
              <p className="text-xs text-blue-300 mt-2">Período ideal para implementação e reavaliação de processos.</p>
            </div>
          </div>
          
          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-8">
            {steps.map((step, idx) => (
              <div key={idx} className="p-8 bg-blue-900/30 rounded-3xl border border-blue-800/50 hover:bg-blue-900/50 transition-all group">
                <div className="text-emerald-500 mb-6 group-hover:scale-110 transition-transform">
                  {step.icon}
                </div>
                <h4 className="text-xl font-bold mb-3">{step.title}</h4>
                <p className="text-blue-200 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Methodology;
