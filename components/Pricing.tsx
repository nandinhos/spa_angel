
import React from 'react';
import { CreditCard, Check } from 'lucide-react';

const Pricing: React.FC = () => {
  return (
    <section id="investimento" className="min-h-screen flex flex-col justify-center py-24 relative snap-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="max-w-5xl mx-auto">
          <div className="glass-panel rounded-[3rem] overflow-hidden grid md:grid-cols-5 border border-white/5 shadow-2xl">
            <div className="md:col-span-3 p-12 space-y-8">
              <div>
                <h2 className="text-emerald-500 font-bold uppercase tracking-widest text-xs mb-4">Investimento</h2>
                <h3 className="text-4xl font-serif text-white mb-4">Plano BPO Premium</h3>
                <p className="text-slate-400">
                  Uma assinatura simples para resolver definitivamente a gestão financeira do seu negócio.
                </p>
              </div>

              <div className="grid gap-5">
                {[
                  "Processos Financeiros Estruturados",
                  "Interface Contábil Sem Complicações",
                  "Relatórios Administrativos Mensais",
                  "Suporte Sistêmico e Estratégico",
                  "Reuniões de Alinhamento Mensal"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center space-x-3 group">
                    <div className="bg-emerald-500/20 p-1 rounded-full group-hover:bg-emerald-500 transition-colors">
                      <Check className="w-4 h-4 text-emerald-400 group-hover:text-white" />
                    </div>
                    <span className="text-slate-300 font-light">{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-6 border-t border-white/5">
                <p className="text-sm text-amber-400 italic font-medium">
                  * Contrato com fidelidade mínima de 6 meses para implementação efetiva.
                </p>
              </div>
            </div>

            <div className="md:col-span-2 bg-gradient-to-br from-emerald-900 to-slate-900 p-12 flex flex-col justify-center items-center text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>

              <p className="text-emerald-200 uppercase tracking-widest font-bold text-xs mb-4">Valor Mensal</p>
              <div className="flex items-baseline mb-8">
                <span className="text-2xl font-bold text-emerald-500">R$</span>
                <span className="text-6xl font-serif font-bold text-white mx-2">4.000</span>
              </div>
              <a
                href="https://wa.me/5516997041757"
                className="w-full py-4 bg-white text-slate-900 hover:bg-emerald-400 hover:text-white rounded-xl font-bold text-lg transition-all shadow-xl hover:shadow-emerald-900/40 transform hover:-translate-y-1"
              >
                Assinar Agora
              </a>
              <p className="mt-6 text-xs text-slate-400">Vagas limitadas para garantir exclusividade.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
