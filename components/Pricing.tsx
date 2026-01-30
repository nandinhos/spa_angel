
import React from 'react';
import { Check } from 'lucide-react';

const Pricing: React.FC = () => {
  return (
    <section id="investimento" className="min-h-screen flex flex-col justify-center py-16 md:py-24 relative snap-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="max-w-5xl mx-auto">
          {/* Stack on mobile, side-by-side on desktop */}
          <div className="glass-panel rounded-2xl md:rounded-[3rem] overflow-hidden grid md:grid-cols-5 border border-white/5 shadow-2xl">
            <div className="md:col-span-3 p-6 sm:p-8 md:p-12 space-y-6 md:space-y-8">
              <div>
                <h2 className="text-emerald-500 font-bold uppercase tracking-widest text-[10px] md:text-xs mb-3 md:mb-4">Investimento</h2>
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-serif text-white mb-3 md:mb-4">Plano BPO Premium</h3>
                <p className="text-slate-400 text-sm md:text-base">
                  Uma assinatura simples para resolver definitivamente a gestão financeira do seu negócio.
                </p>
              </div>

              <div className="grid gap-3 md:gap-5">
                {[
                  "Processos Financeiros Estruturados",
                  "Interface Contábil Sem Complicações",
                  "Relatórios Administrativos Mensais",
                  "Suporte Sistêmico e Estratégico",
                  "Reuniões de Alinhamento Mensal"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center space-x-3 group">
                    <div className="bg-emerald-500/20 p-1 rounded-full group-hover:bg-emerald-500 transition-colors shrink-0">
                      <Check className="w-3 h-3 md:w-4 md:h-4 text-emerald-400 group-hover:text-white" />
                    </div>
                    <span className="text-slate-300 font-light text-sm md:text-base">{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 md:pt-6 border-t border-white/5">
                <p className="text-xs md:text-sm text-amber-400 italic font-medium">
                  * Contrato com fidelidade mínima de 6 meses para implementação efetiva.
                </p>
              </div>
            </div>

            {/* Pricing card - full width on mobile */}
            <div className="md:col-span-2 bg-gradient-to-br from-emerald-900 to-slate-900 p-6 sm:p-8 md:p-12 flex flex-col justify-center items-center text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>

              <p className="text-emerald-200 uppercase tracking-widest font-bold text-[10px] md:text-xs mb-3 md:mb-4">Consultoria Personalizada</p>
              <div className="flex flex-col items-center mb-6 md:mb-8">
                <span className="text-white font-serif text-2xl md:text-3xl mb-2">Diagnóstico Estratégico</span>
                <span className="bg-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full text-[10px] uppercase font-bold tracking-tighter mb-4">Gratuito por tempo limitado</span>
                <div className="flex items-baseline opacity-50">
                  <span className="text-sm font-bold text-emerald-500">A partir de R$</span>
                  <span className="text-2xl font-serif font-bold text-white mx-1">4.000</span>
                  <span className="text-xs text-slate-400">/mês</span>
                </div>
              </div>
              <a
                href="https://wa.me/5516997041757"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 md:py-4 bg-white text-slate-900 hover:bg-emerald-400 hover:text-white rounded-xl font-bold text-base md:text-lg transition-all shadow-xl hover:shadow-emerald-900/40 transform hover:-translate-y-1 active:scale-[0.98] text-center"
              >
                Agendar Diagnóstico
              </a>
              <p className="mt-4 md:mt-6 text-[10px] md:text-xs text-slate-400">Vagas para onboarding em Fevereiro/Março.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
