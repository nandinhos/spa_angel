
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="sobre" className="min-h-screen flex flex-col justify-center py-24 relative overflow-hidden snap-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="text-emerald-500 font-bold uppercase tracking-widest text-xs mb-4">A Especialista</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-white mb-8 leading-tight">
              Mais que analista, <br />
              <span className="text-slate-400 italic">sua parceira estratégica.</span>
            </h3>

            <div className="space-y-6 text-slate-300 text-lg font-light leading-relaxed">
              <p>
                Minha atuação vai além dos números. O objetivo é implementar uma cultura de organização que permita que você, empresário, tome decisões baseadas em dados, não em intuição.
              </p>
              <p>
                Com experiência em reestruturação, transformo departamentos financeiros caóticos em setores de alta performance e previsibilidade.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-6">
              {["Metas Claras", "Segurança Total", "Agilidade Remota", "Sigilo Absoluto"].map((item, i) => (
                <div key={i} className="flex items-center space-x-2">
                  <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
                  <span className="text-slate-200 font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="order-1 lg:order-2 relative">
            <div className="relative z-10">
              <div className="glass-panel p-10 rounded-tr-[4rem] rounded-bl-[4rem] border-l-4 border-l-emerald-500 shadow-2xl">
                <p className="font-serif text-2xl md:text-3xl text-white italic leading-relaxed">
                  "A proposta contempla não apenas a execução de tarefas, mas a estruturação de rotinas para garantir controle, clareza e suporte estratégico."
                </p>
                <div className="mt-8">
                  <p className="text-emerald-400 font-bold tracking-widest uppercase text-sm">Angélica Domingos</p>
                </div>
              </div>
            </div>
            {/* Decor */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-500/20 rounded-full blur-[60px]"></div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-emerald-500/20 rounded-full blur-[60px]"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
