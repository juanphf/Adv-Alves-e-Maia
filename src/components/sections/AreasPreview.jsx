import { Link } from 'react-router-dom';
import { SITE_DATA } from '../../data/siteData';


export default function AreasPreview() {
  return (
    <section id="areas" className="py-24 bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          
          <div className="lg:w-1/3 lg:sticky lg:top-32 lg:h-max" data-aos="fade-right">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-[2px] w-12 bg-brand-gold"></div>
              <span className="font-title text-brand-gold font-bold uppercase tracking-widest text-sm">Áreas de Atuação</span>
            </div>
            
            <h2 className="font-title text-4xl md:text-5xl font-bold text-brand-dark mb-6 leading-tight">Expertise em <br/>cada detalhe.</h2>
            
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              Nossa equipe atua de forma incisiva e altamente especializada para garantir a proteção absoluta dos seus direitos e do seu patrimônio.
            </p>

            <div className="flex items-center gap-2 text-brand-gold text-sm font-medium lg:hidden animate-pulse">
              <i className="fa-solid fa-arrows-left-right"></i>
              <span>Deslize os cards para ver mais</span>
            </div>
          </div>

          <div className="lg:w-2/3">
            <div className="flex gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-hide lg:grid lg:grid-cols-2 lg:gap-8 lg:overflow-visible lg:snap-none pb-8 lg:pb-0">
              
              {/* Card 1 */}
              <Link to="/area/administrativo" data-aos="fade-up" data-aos-delay="100" className="min-w-[280px] w-[85vw] sm:w-[45vw] lg:w-full shrink-0 lg:shrink snap-center bg-brand-dark rounded-2xl overflow-hidden hover:-translate-y-2 hover:shadow-2xl hover:shadow-brand-gold/30 transition-all duration-300 cursor-pointer group flex flex-col border border-brand-gold/20">
                <div className="h-48 lg:h-56 w-full overflow-hidden relative">
                  <div className="absolute inset-0 bg-brand-dark/40 group-hover:bg-brand-dark/10 transition-colors z-10"></div>
                  <img src="https://images.pexels.com/photos/6077123/pexels-photo-6077123.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Direito Administrativo" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
                <div className="p-6 md:p-8 flex-grow flex flex-col">
                  <h3 className="font-title text-xl font-bold text-brand-gold mb-3">Direito Administrativo</h3>
                  <p className="text-gray-300 text-sm mb-6 line-clamp-3">Assessoria em licitações, defesa de servidores públicos e recursos contra órgãos do Estado.</p>
                  <span className="text-brand-gold text-sm font-semibold flex items-center gap-2 group-hover:gap-4 transition-all mt-auto">Saber mais <i className="fa-solid fa-arrow-right"></i></span>
                </div>
              </Link>

              {/* Card 2 */}
              <Link to="/area/penal" data-aos="fade-up" data-aos-delay="200" className="min-w-[280px] w-[85vw] sm:w-[45vw] lg:w-full shrink-0 lg:shrink snap-center bg-brand-dark rounded-2xl overflow-hidden hover:-translate-y-2 hover:shadow-2xl hover:shadow-brand-gold/30 transition-all duration-300 cursor-pointer group flex flex-col border border-brand-gold/20">
                <div className="h-48 lg:h-56 w-full overflow-hidden relative">
                  <div className="absolute inset-0 bg-brand-dark/40 group-hover:bg-brand-dark/10 transition-colors z-10"></div>
                  <img src="https://images.unsplash.com/photo-1589391886645-d51941baf7fb?auto=format&fit=crop&q=80&w=600" alt="Direito Penal" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
                <div className="p-6 md:p-8 flex-grow flex flex-col">
                  <h3 className="font-title text-xl font-bold text-brand-gold mb-3">Direito Penal</h3>
                  <p className="text-gray-300 text-sm mb-6 line-clamp-3">Defesa técnica especializada em inquéritos policiais e ações penais com plantão 24h.</p>
                  <span className="text-brand-gold text-sm font-semibold flex items-center gap-2 group-hover:gap-4 transition-all mt-auto">Saber mais <i className="fa-solid fa-arrow-right"></i></span>
                </div>
              </Link>

              {/* Card 3 */}
              <Link to="/area/civil" data-aos="fade-up" data-aos-delay="100" className="min-w-[280px] w-[85vw] sm:w-[45vw] lg:w-full shrink-0 lg:shrink snap-center bg-brand-dark rounded-2xl overflow-hidden hover:-translate-y-2 hover:shadow-2xl hover:shadow-brand-gold/30 transition-all duration-300 cursor-pointer group flex flex-col border border-brand-gold/20">
                <div className="h-48 lg:h-56 w-full overflow-hidden relative">
                  <div className="absolute inset-0 bg-brand-dark/40 group-hover:bg-brand-dark/10 transition-colors z-10"></div>
                  <img src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=600" alt="Direito Civil" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
                <div className="p-6 md:p-8 flex-grow flex flex-col">
                  <h3 className="font-title text-xl font-bold text-brand-gold mb-3">Direito Civil</h3>
                  <p className="text-gray-300 text-sm mb-6 line-clamp-3">Contratos, indenizações, responsabilidade civil e resolução de conflitos patrimoniais.</p>
                  <span className="text-brand-gold text-sm font-semibold flex items-center gap-2 group-hover:gap-4 transition-all mt-auto">Saber mais <i className="fa-solid fa-arrow-right"></i></span>
                </div>
              </Link>

              {/* Card 4 */}
              <Link to="/area/consumidor" data-aos="fade-up" data-aos-delay="200" className="min-w-[280px] w-[85vw] sm:w-[45vw] lg:w-full shrink-0 lg:shrink snap-center bg-brand-dark rounded-2xl overflow-hidden hover:-translate-y-2 hover:shadow-2xl hover:shadow-brand-gold/30 transition-all duration-300 cursor-pointer group flex flex-col border border-brand-gold/20">
                <div className="h-48 lg:h-56 w-full overflow-hidden relative">
                  <div className="absolute inset-0 bg-brand-dark/40 group-hover:bg-brand-dark/10 transition-colors z-10"></div>
                  <img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=600" alt="Direito do Consumidor" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
                <div className="p-6 md:p-8 flex-grow flex flex-col">
                  <h3 className="font-title text-xl font-bold text-brand-gold mb-3">Direito do Consumidor</h3>
                  <p className="text-gray-300 text-sm mb-6 line-clamp-3">Proteção contra práticas comerciais abusivas, negativações indevidas e falhas na prestação de serviço.</p>
                  <span className="text-brand-gold text-sm font-semibold flex items-center gap-2 group-hover:gap-4 transition-all mt-auto">Saber mais <i className="fa-solid fa-arrow-right"></i></span>
                </div>
              </Link>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}