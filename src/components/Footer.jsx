import { Link } from 'react-router-dom';
import logoImg from '../assets/img/Logomarca_01.png'; 
import { SITE_DATA } from '../data/siteData';

export default function Footer() {
  const { contato, redesSociais } = SITE_DATA;
  const whatsappUrl = `https://wa.me/${contato.whatsappNumero}?text=${encodeURIComponent(contato.mensagemPadrao)}`;

  return (
    <footer className="bg-brand-dark border-t border-brand-gold/10 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-16 border-b border-brand-gold/5 pb-16">
          
          <div className="col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <img 
                src={logoImg} 
                alt="Alves e Maia Advogados" 
                className="h-16 w-auto object-contain transition-transform duration-300 group-hover:scale-105" 
              />
            </div>
            <p className="text-gray-400 text-sm leading-relaxed font-body max-w-xs">
              Excelência jurídica com foco em resultados estratégicos e atendimento personalizado.
            </p>
            <div className="flex gap-5 mt-8">
              {/* Redes Sociais Dinâmicas */}
              <a href={redesSociais.instagramLink} target="_blank" rel="noopener noreferrer" className="text-brand-gold hover:text-white transition-colors text-xl">
                <i className="fa-brands fa-instagram"></i>
              </a>
              <a href={redesSociais.linkedin} target="_blank" rel="noopener noreferrer" className="text-brand-gold hover:text-white transition-colors text-xl">
                <i className="fa-brands fa-linkedin-in"></i>
              </a>
            </div>
          </div>

          <div className="col-span-1">
            <h4 className="font-title text-brand-gold font-bold mb-8 uppercase tracking-widest text-sm">Especialidades</h4>
            <ul className="space-y-4 font-body text-gray-400 text-sm">
              <li><Link to="/area/administrativo" className="hover:text-brand-gold transition-colors">Direito Administrativo</Link></li>
              <li><Link to="/area/penal" className="hover:text-brand-gold transition-colors">Direito Penal</Link></li>
              <li><Link to="/area/civil" className="hover:text-brand-gold transition-colors">Direito Civil</Link></li>
              <li><Link to="/area/consumidor" className="hover:text-brand-gold transition-colors">Direito do Consumidor</Link></li>
            </ul>
          </div>

          <div className="col-span-1">
            <h4 className="font-title text-brand-gold font-bold mb-8 uppercase tracking-widest text-sm">Canais de Atendimento</h4>
            <ul className="space-y-6 font-body">

              <li>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
                  <i className="fa-brands fa-whatsapp text-brand-gold text-xl group-hover:scale-110 transition-transform"></i>
                  <span className="text-gray-400 text-sm group-hover:text-brand-gold transition-colors">{contato.whatsappFormatado}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${contato.email}`} className="flex items-center gap-4 group">
                  <i className="fa-solid fa-envelope text-brand-gold text-lg group-hover:scale-110 transition-transform"></i>
                  <span className="text-gray-400 text-sm group-hover:text-brand-gold transition-colors">{contato.email}</span>
                </a>
              </li>
            </ul>
          </div>
          
        </div>
        
        <div className="text-center font-body text-xs text-gray-500 tracking-wide">
          © {new Date().getFullYear()} Escritório Alves e Maia. Todos os direitos reservados. 
          {/* <span className="block mt-2">Sigilo absoluto e ética profissional garantidos.</span> */}
        </div>
      </div>
    </footer>
  );
}