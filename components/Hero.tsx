
import React from 'react';
import { ArrowRight, Star, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden bg-transparent">

      {/* Dynamic Background Mesh */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 150, repeat: Infinity, ease: "linear" }}
          className="absolute -top-[50%] -left-[50%] w-[200%] h-[200%] bg-[radial-gradient(ellipse_at_center,rgba(5,150,105,0.05)_0%,transparent_50%)]"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20">

          {/* Typography Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="flex-1 text-center lg:text-left"
          >
            <div className="inline-flex items-center space-x-2 border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 rounded-full text-emerald-400 text-xs font-bold tracking-[0.2em] mb-8">
              <Star size={12} fill="currentColor" />
              <span className="uppercase">Premium Financial BPO</span>
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[1.1] mb-8">
              Sua Empresa, <br />
              <span className="font-serif italic font-medium text-slate-400">Financeiramente</span> <br />
              <span className="text-gradient-gold">Blindada.</span>
            </h1>

            <p className="text-lg md:text-xl text-slate-400 leading-relaxed max-w-xl mx-auto lg:mx-0 mb-10 font-light">
              Deixe a operação manual para trás. Eleve o padrão da sua gestão com BPO Financeiro estratégico focado em
              <strong className="text-emerald-400 font-medium"> segurança, previsibilidade e lucro.</strong>
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6">
              <a
                href="#servicos"
                className="group relative px-8 py-4 bg-emerald-600 text-white rounded-full font-bold text-lg overflow-hidden transition-all hover:bg-emerald-500 shadow-xl shadow-emerald-900/20"
              >
                <span className="relative z-10 flex items-center">
                  Consultar Soluções
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                </span>
              </a>
              <a
                href="#sobre"
                className="text-slate-300 hover:text-white font-medium underline underline-offset-4 decoration-slate-600 hover:decoration-emerald-400 transition-all"
              >
                Conhecer a Especialista
              </a>
            </div>

            <div className="mt-16 flex items-center justify-center lg:justify-start gap-8">
              <div>
                <p className="text-3xl font-serif text-white">40%</p>
                <p className="text-xs text-slate-500 uppercase tracking-wider">Redução de Custos</p>
              </div>
              <div className="w-px h-10 bg-white/10"></div>
              <div>
                <p className="text-3xl font-serif text-white">100%</p>
                <p className="text-xs text-slate-500 uppercase tracking-wider">Compliance Fiscal</p>
              </div>
            </div>
          </motion.div>

          {/* Visual Element (Subtle, Integrated) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative lg:flex-1 w-full max-w-md"
          >
            {/* Abstract Glass Card with Avatar */}
            <div className="glass-panel p-2 rounded-[2rem] relative z-10 transition-transform duration-500 hover:scale-[1.02]">
              <div className="bg-slate-900/50 rounded-[1.8rem] overflow-hidden relative aspect-[4/5]">
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent z-10 opacity-80"></div>

                {/* Subtle Glow behind head */}
                <div className="absolute top-10 right-10 w-32 h-32 bg-emerald-500/20 blur-[50px] z-0"></div>

                <img
                  src="/angelica-profile.jpg"
                  alt="Angélica Domingos"
                  className="w-full h-full object-cover object-top opacity-90 grayscale-[20%] group-hover:grayscale-0 transition-all duration-700"
                />

                <div className="absolute bottom-0 left-0 right-0 p-8 z-20">
                  <p className="font-serif text-2xl text-white italic">"Organização é liberdade."</p>
                  <div className="mt-4 flex items-center space-x-3">
                    <div className="h-px flex-1 bg-white/10"></div>
                    <p className="text-xs font-bold text-emerald-400 uppercase tracking-widest">Angélica Domingos</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-8 top-20 glass-pill p-4 rounded-2xl z-20 hidden md:block"
            >
              <TrendingUp className="text-emerald-400 w-6 h-6" />
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
