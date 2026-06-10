import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';


import logoImg from '../assets/img/Logomarca_01.png'; 

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const closeMenu = () => setIsMobileMenuOpen(false);

  const handleBackToTop = (e) => {
    e.preventDefault();
    closeMenu();
    
    if (location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('/');
      setTimeout(() => {
        window.scrollTo(0, 0);
      }, 100);
    }
  };

  return (
    <nav className="bg-brand-dark text-white fixed w-full z-50 border-b border-brand-gold/10 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <Link 
            to="/" 
            onClick={handleBackToTop}
            className="flex-shrink-0 flex items-center gap-3 cursor-pointer group"
          >
            {/* Nova Logo em Imagem */}
            <img 
              src={logoImg} 
              alt="Alves e Maia Advogados" 
              className="h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105" 
            />

            {/* Logo Antiga em Texto (COMENTADA PARA BACKUP)
            <i className="fa-solid fa-scale-balanced text-3xl text-brand-gold group-hover:rotate-12 transition-transform duration-300"></i>
            <div className="flex flex-col">
              <span className="font-title font-bold text-xl tracking-wider uppercase group-hover:text-brand-gold transition-colors duration-300">
                Alves e Maia
              </span>
              <span className="text-[10px] text-brand-gold/60 tracking-[0.2em] uppercase font-body">
                Advogados
              </span>
            </div>
            */}
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8 font-title">
            <button 
              onClick={handleBackToTop}
              className="text-sm tracking-wide hover:text-brand-gold transition-colors duration-300"
            >
              Início
            </button>
            <a href="/#sobre" className="text-sm tracking-wide hover:text-brand-gold transition-colors duration-300">
              Sobre
            </a>
            <a href="/#areas" className="text-sm tracking-wide hover:text-brand-gold transition-colors duration-300">
              Áreas
            </a>
            {/* Novo Botão de Feedbacks */}
            <a href="/#feedbacks" className="text-sm tracking-wide hover:text-brand-gold transition-colors duration-300">
              Feedbacks
            </a>
            <a 
              href="/#contato" 
              className="bg-brand-gold hover:bg-brand-goldHover text-brand-dark px-7 py-2.5 rounded-full text-sm font-bold transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-brand-gold/40"
            >
              Entre em Contato
            </a>
          </div>

          {/* Mobile Button */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
              className="text-brand-gold p-2 focus:outline-none"
            >
              <i className={`fa-solid ${isMobileMenuOpen ? 'fa-xmark' : 'fa-bars'} text-2xl`}></i>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div className={`${isMobileMenuOpen ? 'block' : 'hidden'} md:hidden bg-brand-dark border-t border-brand-gold/10 font-title`}>
        <div className="px-4 pt-2 pb-6 space-y-2 text-center">
          <button 
            onClick={handleBackToTop}
            className="block w-full py-3 hover:text-brand-gold text-center"
          >
            Início
          </button>
          <a href="/#sobre" onClick={closeMenu} className="block py-3 hover:text-brand-gold">
            Sobre
          </a>
          <a href="/#areas" onClick={closeMenu} className="block py-3 hover:text-brand-gold">
            Áreas de Atuação
          </a>
          {/* Botão de Feedbacks Mobile */}
          <a href="/#feedbacks" onClick={closeMenu} className="block py-3 hover:text-brand-gold">
            Feedbacks
          </a>
          <a 
            href="/#contato" 
            onClick={closeMenu} 
            className="block py-4 mt-4 bg-brand-gold text-brand-dark font-bold rounded-xl active:scale-95 transition-transform"
          >
            Entre em Contato
          </a>
        </div>
      </div>
    </nav>
  );
}