
import React from 'react';
import {
  BarChart3,
  FileText,
  CalendarCheck,
  Layers,
  ShieldCheck,
  ArrowRight
} from 'lucide-react';
import { motion } from 'framer-motion';

const services = [
  {
    title: "BPO Financeiro Completo",
    icon: <BarChart3 className="w-6 h-6 md:w-8 md:h-8 text-emerald-400" />,
    desc: "Terceirização total: Contas a pagar/receber, conciliação e fluxo de caixa diário."
  },
  {
    title: "Interface Contábil Pro",
    icon: <FileText className="w-6 h-6 md:w-8 md:h-8 text-blue-400" />,
    desc: "Organização documental impecável para seu contador. Adeus multas e atrasos."
  },
  {
    title: "Gestão Administrativa",
    icon: <CalendarCheck className="w-6 h-6 md:w-8 md:h-8 text-amber-400" />,
    desc: "Emissão de notas e padronização de processos operacionais."
  },
  {
    title: "Reestruturação",
    icon: <Layers className="w-6 h-6 md:w-8 md:h-8 text-rose-400" />,
    desc: "Saneamento financeiro e implementação de novos processos em 180 dias."
  },
  {
    title: "Controle de Estoque",
    icon: <ShieldCheck className="w-6 h-6 md:w-8 md:h-8 text-indigo-400" />,
    desc: "Gestão de inventário e análise de giro para evitar perdas."
  }
];

const Services: React.FC = () => {
  return (
    <section id="servicos" className="min-h-screen flex flex-col justify-center py-16 md:py-24 relative snap-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="mb-12 md:mb-20">
          <h2 className="text-emerald-500 font-bold uppercase tracking-widest text-[10px] md:text-xs mb-3 md:mb-4">Especialidades</h2>
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-serif text-white mb-4 md:mb-6">Soluções de Alto Nível</h3>
          <div className="h-1 w-16 md:w-20 bg-gradient-to-r from-emerald-500 to-transparent"></div>
        </div>

        {/* Responsive grid: 1 col mobile, 2 cols tablet, 3 cols desktop */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="glass-panel p-6 md:p-8 rounded-2xl md:rounded-3xl hover:border-emerald-500/30 transition-all group active:scale-[0.98]"
            >
              <div className="mb-4 md:mb-6 p-3 md:p-4 bg-white/5 rounded-xl md:rounded-2xl w-fit group-hover:bg-emerald-500/20 transition-colors">
                {service.icon}
              </div>
              <h4 className="text-lg md:text-xl font-bold text-white mb-2 md:mb-3 group-hover:text-emerald-400 transition-colors">{service.title}</h4>
              <p className="text-slate-400 text-sm leading-relaxed mb-4 md:mb-6">
                {service.desc}
              </p>
              <a href="#investimento" className="inline-flex items-center text-[10px] md:text-xs font-bold text-slate-500 hover:text-white uppercase tracking-widest transition-colors py-2">
                Saber Mais <ArrowRight size={12} className="ml-2" />
              </a>
            </motion.div>
          ))}

          {/* Call to Action Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="p-6 md:p-8 rounded-2xl md:rounded-3xl bg-gradient-to-br from-emerald-900/40 to-slate-900/40 border border-emerald-500/30 flex flex-col justify-center items-center text-center group cursor-pointer hover:bg-emerald-900/50 transition-colors active:scale-[0.98]"
          >
            <h4 className="text-xl md:text-2xl font-serif text-white mb-2">Personalizado?</h4>
            <p className="text-emerald-200/70 text-sm mb-4 md:mb-6">Precisa de um escopo específico para sua indústria?</p>
            <a href="https://wa.me/5516997041757" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto px-6 py-3 bg-white text-slate-900 rounded-full font-bold text-sm hover:bg-emerald-400 transition-colors text-center">
              Falar com Angélica
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Services;
