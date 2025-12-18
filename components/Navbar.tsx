
import React, { useState, useEffect } from 'react';
import { Menu, X, MessageSquareText } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openChat = () => {
    window.dispatchEvent(new CustomEvent('open-chat'));
  };

  const navLinks = [
    { name: 'Início', href: '#home' },
    { name: 'Sobre', href: '#sobre' },
    { name: 'Serviços', href: '#servicos' },
    { name: 'Metodologia', href: '#metodologia' },
    { name: 'Investimento', href: '#investimento' },
  ];

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex-shrink-0">
            <span className={`text-2xl font-bold tracking-tight text-blue-900`}>
              Angélica <span className="text-emerald-600 font-light">Domingos</span>
            </span>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-6">
              <div className="flex items-baseline space-x-8 mr-4">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="text-slate-600 hover:text-emerald-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
              
              <div className="flex items-center space-x-4 border-l border-slate-200 pl-6">
                <button
                  onClick={openChat}
                  title="Falar com Assistente Virtual"
                  className="p-2.5 text-blue-900 hover:bg-blue-50 rounded-full transition-all relative group"
                >
                  <MessageSquareText size={22} />
                  <span className="absolute -top-1 -right-1 flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                  </span>
                </button>
                <a
                  href="https://wa.me/5500000000000"
                  className="bg-emerald-600 text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/20 active:scale-95"
                >
                  Contato
                </a>
              </div>
            </div>
          </div>

          <div className="md:hidden flex items-center space-x-4">
            <button
              onClick={openChat}
              className="p-2 text-blue-900 hover:bg-blue-50 rounded-full"
            >
              <MessageSquareText size={24} />
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-slate-600 hover:text-emerald-600 p-2"
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 absolute top-full left-0 w-full p-6 space-y-6 shadow-2xl animate-in slide-in-from-top duration-300">
          <div className="space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-slate-600 hover:text-emerald-600 px-3 py-3 text-lg font-medium border-b border-slate-50"
              >
                {link.name}
              </a>
            ))}
          </div>
          <div className="pt-4 space-y-4">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                openChat();
              }}
              className="flex items-center justify-center w-full space-x-2 border border-blue-900 text-blue-900 py-4 rounded-xl font-bold"
            >
              <MessageSquareText size={20} />
              <span>Dúvidas com a Assistente</span>
            </button>
            <a
              href="https://wa.me/5500000000000"
              className="block w-full text-center bg-emerald-600 text-white px-5 py-4 rounded-xl text-lg font-bold shadow-lg shadow-emerald-600/20"
            >
              Falar com Angélica
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
