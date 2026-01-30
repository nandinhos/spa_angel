
import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 py-12 md:py-16 bg-slate-950/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 md:gap-8">
          <div className="text-center md:text-left">
            <span className="text-xl md:text-2xl font-bold tracking-tight text-white">
              Angélica <span className="text-emerald-500 font-light">Domingos</span>
            </span>
            <p className="mt-3 md:mt-4 text-slate-500 text-xs md:text-sm max-w-xs leading-relaxed">
              Elevando o padrão de gestão financeira para empresas que buscam o extraordinário.
            </p>
          </div>

          <div className="flex flex-col items-center md:items-end gap-3 md:gap-4">
            <div className="flex flex-wrap justify-center gap-4 md:space-x-6">
              <a href="https://www.linkedin.com/in/angelica-domingos/" className="text-slate-400 hover:text-white transition-colors text-xs md:text-sm uppercase tracking-wider font-medium py-2" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href="https://wa.me/5516997041757" className="text-slate-400 hover:text-emerald-400 transition-colors text-xs md:text-sm uppercase tracking-wider font-medium py-2" target="_blank" rel="noopener noreferrer">WhatsApp</a>
              <a href="mailto:angelica.domingos@hotmail.com" className="text-slate-400 hover:text-rose-400 transition-colors text-xs md:text-sm uppercase tracking-wider font-medium py-2">E-mail</a>
            </div>
            <p className="text-slate-600 text-[10px] md:text-xs">CNPJ 57.888.113/0001-92</p>
          </div>
        </div>

        <div className="mt-8 md:mt-12 pt-6 md:pt-8 border-t border-white/5 text-center text-slate-600 text-[10px] md:text-xs flex flex-col md:flex-row justify-between items-center gap-2">
          <p>&copy; {currentYear} Angélica Domingos. Todos os direitos reservados.</p>
          <p>Desenvolvido com IA & Paixão.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
