
import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-slate-50 border-t border-slate-200 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <span className="text-2xl font-bold text-blue-950">
              Angélica <span className="text-emerald-600 font-light">Domingos</span>
            </span>
            <p className="mt-2 text-slate-500 text-sm max-w-xs">
              BPO Financeiro e Gestão Administrativa para empresas que buscam excelência.
            </p>
          </div>
          
          <div className="flex flex-col items-center md:items-end gap-2">
            <p className="text-sm font-semibold text-slate-700">Comunicação e Suporte</p>
            <div className="flex space-x-4">
              <a href="#" className="text-slate-400 hover:text-blue-900 transition-colors">LinkedIn</a>
              <a href="#" className="text-slate-400 hover:text-emerald-600 transition-colors">WhatsApp</a>
              <a href="#" className="text-slate-400 hover:text-rose-500 transition-colors">E-mail</a>
            </div>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-slate-200 text-center text-slate-400 text-xs">
          <p>&copy; {currentYear} Angélica Domingos - Todos os direitos reservados. | BPO Financeiro & Gestão Administrativa</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
