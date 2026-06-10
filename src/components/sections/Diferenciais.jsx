export default function Diferenciais() {
  return (
    <section className="py-10 bg-white border-y border-gray-200 relative z-20 shadow-[0_-10px_30px_rgba(0,0,0,0.1)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 lg:gap-24 opacity-80" data-aos="fade-up" data-aos-offset="50">
          <div className="flex items-center gap-3 group cursor-default">
            <i className="fa-solid fa-lock text-2xl text-brand-dark group-hover:scale-110 transition-transform"></i>
            <span className="font-title font-bold text-brand-dark uppercase tracking-widest text-xs sm:text-sm">Sigilo Absoluto</span>
          </div>
          <div className="flex items-center gap-3 group cursor-default">
            <i className="fa-solid fa-scale-balanced text-2xl text-brand-dark group-hover:scale-110 transition-transform"></i>
            <span className="font-title font-bold text-brand-dark uppercase tracking-widest text-xs sm:text-sm">Rigor Técnico</span>
          </div>
          <div className="flex items-center gap-3 group cursor-default">
            <i className="fa-solid fa-comments text-2xl text-brand-dark group-hover:scale-110 transition-transform"></i>
            <span className="font-title font-bold text-brand-dark uppercase tracking-widest text-xs sm:text-sm">Transparência</span>
          </div>
          <div className="flex items-center gap-3 group cursor-default">
            <i className="fa-solid fa-bolt text-2xl text-brand-dark group-hover:scale-110 transition-transform"></i>
            <span className="font-title font-bold text-brand-dark uppercase tracking-widest text-xs sm:text-sm">Atuação Ágil</span>
          </div>
        </div>
      </div>
    </section>
  );
}