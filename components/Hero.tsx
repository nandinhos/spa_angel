
import React from 'react';
import { ArrowRight, Star, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 md:pt-32 pb-16 md:pb-20 overflow-hidden bg-transparent">

      {/* Dynamic Background Mesh */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 150, repeat: Infinity, ease: "linear" }}
          className="absolute -top-[50%] -left-[50%] w-[200%] h-[200%] bg-[radial-gradient(ellipse_at_center,rgba(5,150,105,0.05)_0%,transparent_50%)]"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-20">

          {/* Typography Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex-1 text-center lg:text-left order-2 lg:order-1"
          >
            <div className="inline-flex items-center space-x-2 border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 rounded-full text-emerald-400 text-[10px] md:text-xs font-bold tracking-[0.15em] md:tracking-[0.2em] mb-6 md:mb-8">
              <Star size={10} fill="currentColor" className="md:w-3 md:h-3" />
              <span className="uppercase">Premium Financial BPO</span>
            </div>

            {/* Mobile-optimized typography */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black text-white leading-[1.1] mb-6 md:mb-8">
              Sua Empresa, <br className="hidden sm:block" />
              <span className="font-serif italic font-medium text-slate-400">Financeiramente</span> <br />
              <span className="text-gradient-gold">Blindada.</span>
            </h1>

            <p className="text-base md:text-lg lg:text-xl text-slate-400 leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8 md:mb-10 font-light px-2 sm:px-0">
              Deixe a operação manual para trás. Eleve o padrão da sua gestão com BPO Financeiro estratégico focado em
              <strong className="text-emerald-400 font-medium"> segurança, previsibilidade e lucro.</strong>
            </p>

            {/* Mobile-friendly CTA buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 sm:gap-6">
              <a
                href="#servicos"
                className="w-full sm:w-auto group relative px-6 md:px-8 py-4 bg-emerald-600 text-white rounded-full font-bold text-base md:text-lg overflow-hidden transition-all hover:bg-emerald-500 shadow-xl shadow-emerald-900/20 text-center"
              >
                <span className="relative z-10 flex items-center justify-center">
                  Consultar Soluções
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
                </span>
              </a>
              <a
                href="#sobre"
                className="text-slate-300 hover:text-white font-medium underline underline-offset-4 decoration-slate-600 hover:decoration-emerald-400 transition-all py-2"
              >
                Conhecer a Especialista
              </a>
            </div>

            {/* Stats - horizontal on mobile, visible */}
            <div className="mt-10 md:mt-16 flex items-center justify-center lg:justify-start gap-6 md:gap-8">
              <div className="text-center lg:text-left">
                <p className="text-2xl md:text-3xl font-serif text-white">40%</p>
                <p className="text-[10px] md:text-xs text-slate-500 uppercase tracking-wider">Redução de Custos</p>
              </div>
              <div className="w-px h-8 md:h-10 bg-white/10"></div>
              <div className="text-center lg:text-left">
                <p className="text-2xl md:text-3xl font-serif text-white">100%</p>
                <p className="text-[10px] md:text-xs text-slate-500 uppercase tracking-wider">Compliance Fiscal</p>
              </div>
            </div>
          </motion.div>

          {/* Visual Element - Hidden on very small screens, smaller on mobile */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative lg:flex-1 w-full max-w-xs sm:max-w-sm lg:max-w-md order-1 lg:order-2 mb-6 lg:mb-0"
          >
            {/* Abstract Glass Card with Avatar */}
            <div className="glass-panel p-1.5 md:p-2 rounded-[1.5rem] md:rounded-[2rem] relative z-10 transition-transform duration-500 hover:scale-[1.02]">
              <div className="bg-slate-900/50 rounded-[1.3rem] md:rounded-[1.8rem] overflow-hidden relative aspect-[4/5]">
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent z-10 opacity-80"></div>

                {/* Subtle Glow behind head */}
                <div className="absolute top-10 right-10 w-24 md:w-32 h-24 md:h-32 bg-emerald-500/20 blur-[40px] md:blur-[50px] z-0"></div>

                <img
                  src="/angelica-profile.jpg"
                  alt="Angélica Domingos"
                  className="w-full h-full object-cover object-top opacity-90"
                />

                <div className="absolute bottom-0 left-0 right-0 p-4 md:p-8 z-20">
                  <p className="font-serif text-lg md:text-2xl text-white italic">"Organização é liberdade."</p>
                  <div className="mt-3 md:mt-4 flex items-center space-x-3">
                    <div className="h-px flex-1 bg-white/10"></div>
                    <p className="text-[10px] md:text-xs font-bold text-emerald-400 uppercase tracking-widest">Angélica Domingos</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Elements - Hidden on mobile */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-4 lg:-right-8 top-16 lg:top-20 glass-pill p-3 md:p-4 rounded-xl md:rounded-2xl z-20 hidden sm:block"
            >
              <TrendingUp className="text-emerald-400 w-5 h-5 md:w-6 md:h-6" />
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
