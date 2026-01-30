
import React, { useState, useEffect } from 'react';
import { Menu, X, MessageSquareText } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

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
    <>
      <nav
        className={`fixed top-6 left-0 right-0 z-50 flex justify-center transition-all duration-300 px-4`}
      >
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "circOut" }}
          className={`glass-pill rounded-full px-8 py-4 flex items-center justify-between transition-all duration-300 ${isScrolled ? 'w-full max-w-5xl shadow-2xl bg-slate-950/80' : 'w-full max-w-7xl bg-transparent border-transparent shadow-none'}`}
        >
          {/* Logo */}
          <div className="flex-shrink-0">
            <span className={`text-2xl font-bold tracking-tight text-white`}>
              Angélica <span className="text-gradient-emerald font-light">Domingos</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <div className="flex items-center space-x-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="relative px-4 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors group"
                >
                  {link.name}
                  <span className="absolute inset-x-0 -bottom-1 h-px bg-gradient-to-r from-emerald-500/0 via-emerald-500/70 to-emerald-500/0 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                </a>
              ))}
            </div>

            <div className="flex items-center space-x-4 pl-6 border-l border-white/10">
              <button
                onClick={openChat}
                className="p-2 text-emerald-400 hover:text-emerald-300 transition-colors relative"
              >
                <MessageSquareText size={20} />
                <span className="absolute top-1 right-1 w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
              </button>
              <a
                href="https://wa.me/5516997041757"
                target="_blank"
                rel="noreferrer"
                className="bg-white/10 hover:bg-white/20 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-all border border-white/10 hover:border-emerald-500/30"
              >
                Falar Agora
              </a>
            </div>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-white p-2"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </motion.div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(10px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            className="fixed inset-0 z-40 bg-slate-950/90 md:hidden pt-32 px-6"
          >
            <div className="flex flex-col space-y-4">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.name}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.1 }}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-2xl font-serif text-slate-300 hover:text-emerald-400 py-2 border-b border-white/5"
                >
                  {link.name}
                </motion.a>
              ))}
              <motion.a
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                href="https://wa.me/5516997041757"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 w-full bg-emerald-600 text-white py-4 rounded-xl text-center font-bold text-lg"
              >
                WhatsApp Direto
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
