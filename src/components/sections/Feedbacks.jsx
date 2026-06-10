import { useRef } from 'react';

export default function Feedbacks() {
  const carouselRef = useRef(null);

  const scrollCarousel = (direction) => {
    if (carouselRef.current) {
      const scrollAmount = 350;
      carouselRef.current.scrollBy({ left: scrollAmount * direction, behavior: 'smooth' });
    }
  };

  return (
    <section id="feedbacks" className="pt-20 pb-28 bg-brand-dark overflow-hidden relative border-t border-brand-gold/20 border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12" data-aos="fade-down">
          <h2 className="font-title text-3xl font-bold text-brand-gold mb-4">O que dizem nossos clientes</h2>
          <p className="text-gray-400">A confiança de quem já foi defendido por nossa equipe.</p>
        </div>

        <div className="relative max-w-6xl mx-auto px-4 md:px-14" data-aos="zoom-in" data-aos-delay="200">
          <div ref={carouselRef} className="flex gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-hide py-4">
            
            {/* Feedback 1 */}
            <div className="w-[85vw] max-w-[400px] shrink-0 snap-center bg-white p-6 md:p-8 rounded-2xl border border-gray-100 shadow-xl hover:-translate-y-2 transition-transform duration-300 cursor-grab active:cursor-grabbing whitespace-normal flex flex-col justify-between">
              <div>
                <div className="flex text-brand-gold mb-4 text-sm">
                  <i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i>
                </div>
                <p className="text-brand-dark italic mb-6 text-sm break-words leading-relaxed">"Estava em uma situação muito delicada e a equipe agiu com uma rapidez incrível. O sigilo e o respeito que tiveram comigo foram fundamentais."</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-brand-dark rounded-full flex items-center justify-center font-bold text-brand-gold shrink-0">C</div>
                <div>
                  <h4 className="font-title font-bold text-brand-dark text-sm">Carlos S.</h4>
                  <span className="text-xs text-gray-500">Direito Penal</span>
                </div>
              </div>
            </div>

            {/* Feedback 2 */}
            <div className="w-[85vw] max-w-[400px] shrink-0 snap-center bg-white p-6 md:p-8 rounded-2xl border border-gray-100 shadow-xl hover:-translate-y-2 transition-transform duration-300 cursor-grab active:cursor-grabbing whitespace-normal flex flex-col justify-between">
              <div>
                <div className="flex text-brand-gold mb-4 text-sm">
                  <i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i>
                </div>
                <p className="text-brand-dark italic mb-6 text-sm break-words leading-relaxed">"Tive um problema enorme com a construtora do meu apartamento e o escritório resolveu tudo de forma impecável. Recomendo muito!"</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-brand-dark rounded-full flex items-center justify-center font-bold text-brand-gold shrink-0">M</div>
                <div>
                  <h4 className="font-title font-bold text-brand-dark text-sm">Mariana L.</h4>
                  <span className="text-xs text-gray-500">Direito Civil</span>
                </div>
              </div>
            </div>

            {/* Feedback 3 */}
            <div className="w-[85vw] max-w-[400px] shrink-0 snap-center bg-white p-6 md:p-8 rounded-2xl border border-gray-100 shadow-xl hover:-translate-y-2 transition-transform duration-300 cursor-grab active:cursor-grabbing whitespace-normal flex flex-col justify-between">
              <div>
                <div className="flex text-brand-gold mb-4 text-sm">
                  <i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i>
                </div>
                <p className="text-brand-dark italic mb-6 text-sm break-words leading-relaxed">"Conseguiram anular uma multa administrativa abusiva que o meu comércio sofreu. Profissionais excelentes e muito comunicativos."</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-brand-dark rounded-full flex items-center justify-center font-bold text-brand-gold shrink-0">R</div>
                <div>
                  <h4 className="font-title font-bold text-brand-dark text-sm">Roberto P.</h4>
                  <span className="text-xs text-gray-500">Direito Administrativo</span>
                </div>
              </div>
            </div>
            
          </div>
          
          <button onClick={() => scrollCarousel(-1)} className="absolute left-0 top-1/2 -translate-y-1/2 w-10 h-10 bg-brand-dark shadow-md rounded-full flex items-center justify-center text-brand-gold hover:scale-110 transition-all duration-300 z-10 hidden md:flex border border-brand-gold/20">
            <i className="fa-solid fa-chevron-left"></i>
          </button>
          <button onClick={() => scrollCarousel(1)} className="absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 bg-brand-dark shadow-md rounded-full flex items-center justify-center text-brand-gold hover:scale-110 transition-all duration-300 z-10 hidden md:flex border border-brand-gold/20">
            <i className="fa-solid fa-chevron-right"></i>
          </button>
        </div>
      </div>
    </section>
  );
}