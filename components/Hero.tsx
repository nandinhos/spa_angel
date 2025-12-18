
import React from 'react';
import { ArrowRight, Sparkles, TrendingUp, ShieldCheck } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden">
      {/* Decorative Floating Elements */}
      <div className="absolute top-1/4 right-[10%] w-64 h-64 bg-blue-400/10 rounded-full blur-[80px] animate-pulse"></div>
      <div className="absolute bottom-1/4 left-[5%] w-80 h-80 bg-emerald-400/10 rounded-full blur-[100px] animate-pulse transition-all duration-1000"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-10">
            <div className="inline-flex items-center space-x-3 bg-white/60 backdrop-blur-md border border-white/40 px-5 py-2 rounded-full text-blue-900 text-sm font-bold shadow-sm">
              <Sparkles className="w-4 h-4 text-emerald-500" />
              <span className="uppercase tracking-widest">Excelência em Gestão Financeira</span>
            </div>
            
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-extrabold leading-[1] text-blue-950">
              Liberdade para <span className="text-gradient">Crescer.</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-600 leading-relaxed max-w-xl">
              Angélica Domingos transforma sua desordem administrativa em um 
              <span className="font-semibold text-blue-900"> motor de lucratividade.</span> 
              BPO Financeiro profissional para quem busca escala.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5">
              <a 
                href="#servicos"
                className="group relative inline-flex items-center justify-center px-10 py-5 bg-blue-900 text-white rounded-2xl font-bold text-xl transition-all duration-300 hover:bg-blue-800 hover:shadow-2xl hover:shadow-blue-900/30 overflow-hidden"
              >
                <span className="relative z-10 flex items-center">
                  Consultar Serviços
                  <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform duration-300" size={24} />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/0 via-white/10 to-emerald-500/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
              </a>
              <a 
                href="#sobre"
                className="inline-flex items-center justify-center px-10 py-5 bg-white/80 backdrop-blur-md text-slate-700 border border-white rounded-2xl font-bold text-xl hover:bg-white transition-all shadow-lg shadow-slate-200/50"
              >
                Sobre a Especialista
              </a>
            </div>

            <div className="grid grid-cols-2 gap-8 pt-10 border-t border-slate-200/60">
              <div className="flex items-center space-x-4">
                <div className="bg-emerald-100 p-3 rounded-2xl">
                  <TrendingUp className="text-emerald-700" />
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-blue-950">+ Lucro</p>
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-tighter">Análise Estratégica</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="bg-blue-100 p-3 rounded-2xl">
                  <ShieldCheck className="text-blue-700" />
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-blue-950">100% Seguro</p>
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-tighter">Compliance Total</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="relative group lg:block hidden">
            <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl transition-transform duration-500 group-hover:scale-[1.02]">
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/40 to-transparent mix-blend-multiply"></div>
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800&h=1000" 
                alt="Angélica Domingos - Analista Financeira" 
                className="w-full h-auto object-cover"
              />
            </div>
            {/* Interactive Badge */}
            <div className="absolute -top-10 -right-10 bg-white/90 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-white z-20 animate-bounce-slow">
              <div className="text-center">
                <p className="text-4xl font-black text-emerald-600">BPO</p>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Business Process Outsourcing</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
