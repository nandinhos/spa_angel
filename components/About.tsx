
import React from 'react';
import { Target, Shield, Zap } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="sobre" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="text-4xl font-bold text-blue-950 mb-6">Foco na Organização e Reestruturação</h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Meu objetivo é a prestação de serviços de gestão administrativa e financeira, com foco na organização de processos, controle financeiro e interface direta com a contabilidade.
            </p>
            <p className="text-lg text-slate-600 mb-10 leading-relaxed">
              Apoio empresas em momentos de reestruturação, garantindo maior previsibilidade e segurança na gestão do negócio. Minha atuação não se limita a tarefas, mas à criação de rotinas essenciais para o suporte à tomada de decisões estratégicas.
            </p>
            
            <div className="space-y-6">
              {[
                { 
                  icon: <Target className="text-emerald-600" />, 
                  title: "Metas Claras", 
                  desc: "Resultados orientados por KPIs e fluxos financeiros bem definidos." 
                },
                { 
                  icon: <Shield className="text-blue-600" />, 
                  title: "Segurança de Dados", 
                  desc: "Controle rigoroso de documentos e sigilo absoluto das suas finanças." 
                },
                { 
                  icon: <Zap className="text-amber-500" />, 
                  title: "Agilidade Remota", 
                  desc: "Comunicação fluida via WhatsApp e E-mail, eliminando burocracias." 
                }
              ].map((item, idx) => (
                <div key={idx} className="flex space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center shadow-sm">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800">{item.title}</h4>
                    <p className="text-slate-500 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="order-1 lg:order-2 relative">
            <div className="bg-blue-900 rounded-[2rem] p-4 rotate-2 shadow-2xl">
              <div className="bg-white rounded-[1.5rem] p-8 -rotate-2">
                <blockquote className="text-2xl font-serif italic text-blue-950 leading-relaxed">
                  "A proposta contempla não apenas a execução de tarefas, mas a estruturação de rotinas para garantir controle, clareza e suporte estratégico."
                </blockquote>
                <div className="mt-8 flex items-center space-x-4">
                  <div className="w-12 h-12 bg-emerald-600 rounded-full"></div>
                  <div>
                    <p className="font-bold text-slate-900">Angélica Domingos</p>
                    <p className="text-sm text-slate-500 tracking-wide uppercase">BPO Financeiro</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
