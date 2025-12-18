
import React from 'react';
import { 
  BarChart3, 
  FileText, 
  CalendarCheck, 
  Layers, 
  ShieldCheck,
  Plus,
  // Added missing ArrowRight import
  ArrowRight
} from 'lucide-react';

const services = [
  {
    title: "BPO Financeiro Completo",
    icon: <BarChart3 className="w-10 h-10 text-emerald-600" />,
    items: ["Contas a pagar/receber", "Conciliação diária", "Fluxo de caixa"],
    overlay: "Reduza seus custos operacionais em até 40% terceirizando sua rotina financeira conosco.",
    color: "emerald"
  },
  {
    title: "Interface Contábil Pro",
    icon: <FileText className="w-10 h-10 text-blue-600" />,
    items: ["Envio de documentos", "Conferência de impostos", "DRE Mensal"],
    overlay: "Elimine falhas na comunicação com seu contador e garanta compliance total.",
    color: "blue"
  },
  {
    title: "Gestão Administrativa",
    icon: <CalendarCheck className="w-10 h-10 text-amber-600" />,
    items: ["Emissão de Notas", "Padronização", "Acompanhamento"],
    overlay: "Processos bem definidos que permitem que sua equipe foque no 'core business'.",
    color: "amber"
  },
  {
    title: "Reestruturação Financeira",
    icon: <Layers className="w-10 h-10 text-rose-600" />,
    items: ["Saneamento de contas", "Novos processos", "Auditoria"],
    overlay: "Recupere o controle da sua empresa com um plano de ação de 180 dias.",
    color: "rose"
  },
  {
    title: "Controle de Estoque",
    icon: <ShieldCheck className="w-10 h-10 text-indigo-600" />,
    items: ["Entradas/Saídas", "Inventário cíclico", "Análise de giro"],
    overlay: "Evite capital parado e rupturas com controle rigoroso de insumos e produtos.",
    color: "indigo"
  }
];

const Services: React.FC = () => {
  return (
    <section id="servicos" className="py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-blue-900 font-bold uppercase tracking-widest text-sm mb-4">O que oferecemos</h2>
          <h3 className="text-5xl font-extrabold text-blue-950 mb-6">Soluções Estratégicas</h3>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Terceirize o que é rotina e mantenha o que é estratégia. Confira nosso escopo premium.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, idx) => (
            <div 
              key={idx} 
              className="group relative h-[420px] glass-card rounded-[2.5rem] p-10 overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 border border-white/50"
            >
              <div className="mb-8 p-5 bg-white rounded-[2rem] shadow-sm inline-block">
                {service.icon}
              </div>
              <h4 className="text-2xl font-bold text-blue-950 mb-6">{service.title}</h4>
              <ul className="space-y-4">
                {service.items.map((item, i) => (
                  <li key={i} className="flex items-center text-slate-600 font-medium">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full mr-3"></div>
                    {item}
                  </li>
                ))}
              </ul>

              {/* Functional Overlay */}
              <div className="reveal-overlay absolute inset-0 bg-blue-900 flex flex-col justify-center p-12 text-white">
                <Plus className="mb-6 w-12 h-12 text-emerald-400" />
                <h5 className="text-2xl font-bold mb-4">Diferencial</h5>
                <p className="text-lg text-blue-100 leading-relaxed mb-8">
                  {service.overlay}
                </p>
                <a href="#investimento" className="text-emerald-400 font-bold flex items-center group/link">
                  Ver detalhes do investimento
                  {/* Fixed: Use ArrowRight icon */}
                  <ArrowRight className="ml-2 group-hover/link:translate-x-2 transition-transform" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
