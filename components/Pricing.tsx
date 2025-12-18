
import React from 'react';
import { CreditCard, Check } from 'lucide-react';

const Pricing: React.FC = () => {
  return (
    <section id="investimento" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="bg-slate-50 rounded-[3rem] overflow-hidden shadow-xl border border-slate-100 grid md:grid-cols-5">
            <div className="md:col-span-3 p-12 space-y-8">
              <div>
                <h2 className="text-emerald-600 font-bold uppercase tracking-widest text-sm mb-4">Seu Próximo Passo</h2>
                <h3 className="text-4xl font-bold text-blue-950 mb-4">Investimento Mensal</h3>
                <p className="text-slate-600">
                  Um valor justo para ter uma especialista cuidando do coração administrativo da sua empresa.
                </p>
              </div>

              <div className="grid gap-4">
                {[
                  "Processos Financeiros Estruturados",
                  "Interface Contábil Sem Complicações",
                  "Relatórios Administrativos Mensais",
                  "Suporte Sistêmico e Estratégico"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center space-x-3">
                    <div className="bg-emerald-100 p-1 rounded-full">
                      <Check className="w-4 h-4 text-emerald-600" />
                    </div>
                    <span className="text-slate-700 font-medium">{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-6 border-t border-slate-200">
                <p className="text-sm text-slate-400 italic">
                  * Contrato com reavaliação sugerida ao final do 6º mês.
                </p>
              </div>
            </div>

            <div className="md:col-span-2 bg-blue-900 p-12 flex flex-col justify-center items-center text-center text-white relative">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <CreditCard size={120} />
              </div>
              <p className="text-blue-200 uppercase tracking-widest font-bold text-xs mb-4">Valor Fixado</p>
              <div className="flex items-baseline mb-8">
                <span className="text-2xl font-bold text-emerald-400">R$</span>
                <span className="text-7xl font-bold mx-2">4.000</span>
                <span className="text-xl text-blue-300">/mês</span>
              </div>
              <a 
                href="https://wa.me/5500000000000" 
                className="w-full py-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-bold text-lg transition-all shadow-lg shadow-emerald-500/20"
              >
                Contratar Serviços
              </a>
              <p className="mt-6 text-sm text-blue-300">Vagas limitadas para atendimento personalizado.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
