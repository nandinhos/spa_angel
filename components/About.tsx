
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="sobre" className="min-h-screen flex flex-col justify-center py-16 md:py-24 relative overflow-hidden snap-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="text-emerald-500 font-bold uppercase tracking-widest text-[10px] md:text-xs mb-3 md:mb-4">A Especialista</h2>
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-serif text-white mb-6 md:mb-8 leading-tight">
              Mais que analista, <br className="hidden sm:block" />
              <span className="text-slate-400 italic">sua parceira estratégica.</span>
            </h3>

            <div className="space-y-4 md:space-y-6 text-slate-300 text-base md:text-lg font-light leading-relaxed">
              <p>
                Minha missão é devolver o tempo e a tranquilidade ao empresário. Através do **BPO Financeiro**, implemento processos que transformam a gestão em um diferencial competitivo.
              </p>
              <p>
                Especialista em reestruturação, foco na organização de fluxos operacionais e na geração de inteligência financeira para decisões de impacto.
              </p>
            </div>

            <div className="mt-8 md:mt-10 grid grid-cols-2 gap-4 md:gap-6">
              {["Metas Claras", "Segurança Total", "Agilidade Remota", "Sigilo Absoluto"].map((item, i) => (
                <div key={i} className="flex items-center space-x-2">
                  <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full shrink-0"></div>
                  <span className="text-sm md:text-base text-slate-200 font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="order-1 lg:order-2 relative">
            <div className="relative z-10">
              <div className="glass-panel p-6 md:p-10 rounded-2xl md:rounded-tr-[4rem] md:rounded-bl-[4rem] border-l-4 border-l-emerald-500 shadow-2xl">
                <p className="font-serif text-xl sm:text-2xl md:text-3xl text-white italic leading-relaxed">
                  "A proposta contempla não apenas a execução de tarefas, mas a estruturação de rotinas para garantir controle, clareza e suporte estratégico."
                </p>
                <div className="mt-6 md:mt-8">
                  <p className="text-emerald-400 font-bold tracking-widest uppercase text-xs md:text-sm">Angélica Domingos</p>
                </div>
              </div>
            </div>
            {/* Decor - smaller on mobile */}
            <div className="absolute -top-6 -right-6 md:-top-10 md:-right-10 w-24 md:w-40 h-24 md:h-40 bg-blue-500/20 rounded-full blur-[40px] md:blur-[60px]"></div>
            <div className="absolute -bottom-6 -left-6 md:-bottom-10 md:-left-10 w-24 md:w-40 h-24 md:h-40 bg-emerald-500/20 rounded-full blur-[40px] md:blur-[60px]"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
