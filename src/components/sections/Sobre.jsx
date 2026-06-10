import imgSobre from '../../assets/img/LogoMarca_Sobre.png';

export default function Sobre() {
  return (
    <section id="sobre" className="py-24 bg-brand-dark/95 relative overflow-hidden border-t border-brand-gold/5">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-gold/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          <div className="relative group" data-aos="fade-right" data-aos-duration="1000">
            <div className="absolute inset-0 border-2 border-brand-gold/30 rounded-2xl transform translate-x-3 translate-y-3 lg:translate-x-6 lg:translate-y-6 transition-transform duration-500 group-hover:translate-x-5 group-hover:translate-y-5 lg:group-hover:translate-x-8 lg:group-hover:translate-y-8"></div>
            
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-black/60 z-10">
              <div className="absolute inset-0 bg-brand-dark/30 group-hover:bg-transparent transition-colors duration-700 z-10 pointer-events-none"></div>
              <img 
                src={imgSobre} 
                alt="Equipe do Escritório" 
                className="w-full h-[450px] md:h-[550px] object-cover transform group-hover:scale-105 transition-transform duration-1000" 
              />
            </div>

            <div className="absolute -bottom-8 left-0 sm:-left-4 lg:-left-8 bg-brand-dark border border-brand-gold/20 p-6 rounded-2xl shadow-2xl z-20 flex items-center gap-5 transform transition-transform duration-500 group-hover:-translate-y-2">
              <div className="w-14 h-14 bg-brand-gold/10 rounded-full flex items-center justify-center shrink-0">
                <i className="fa-solid fa-shield-halved text-2xl text-brand-gold"></i>
              </div>
              <div>
                <p className="font-title text-xl font-bold text-white leading-none mb-1">Advocacia</p>
                <p className="text-xs text-brand-gold font-semibold uppercase tracking-widest">Estratégica</p>
              </div>
            </div>
          </div>
          
          <div data-aos="fade-left" data-aos-duration="1000" data-aos-delay="200">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-[2px] w-12 bg-brand-gold"></div>
              <span className="font-title text-brand-gold font-bold uppercase tracking-widest text-sm">O Escritório</span>
            </div>
            
            <h2 className="font-title text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-8 leading-tight">
              Tradição e modernidade a favor dos seus <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold to-yellow-200">direitos.</span>
            </h2>
            
            <div className="bg-white/5 border-l-4 border-brand-gold p-6 md:p-8 mb-8 rounded-r-xl backdrop-blur-sm shadow-lg">
              <p className="text-gray-300 text-lg md:text-xl font-light italic leading-relaxed">
                "Fundado com o propósito de oferecer uma advocacia artesanal e altamente técnica, nosso escritório se destaca pelo comprometimento absoluto com os resultados."
              </p>
            </div>
            
            <p className="text-gray-400 mb-10 leading-relaxed text-lg">
              Aliamos a solidez da tradição jurídica às mais modernas ferramentas de gestão e inteligência processual, garantindo transparência, agilidade e segurança em cada etapa do seu processo.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="flex items-start gap-4 hover:-translate-y-1 transition-transform duration-300">
                <div className="w-12 h-12 rounded-xl bg-brand-gold/10 flex items-center justify-center shrink-0 mt-1">
                  <i className="fa-solid fa-handshake text-xl text-brand-gold"></i>
                </div>
                <div>
                  <h4 className="font-title text-white font-bold mb-2 text-lg">Atendimento Humanizado</h4>
                  <p className="text-sm text-gray-500 leading-relaxed">Compreensão real do seu problema, com clareza e proximidade.</p>
                </div>
              </div>
              <div className="flex items-start gap-4 hover:-translate-y-1 transition-transform duration-300">
                <div className="w-12 h-12 rounded-xl bg-brand-gold/10 flex items-center justify-center shrink-0 mt-1">
                  <i className="fa-solid fa-users-gear text-xl text-brand-gold"></i>
                </div>
                <div>
                  <h4 className="font-title text-white font-bold mb-2 text-lg">Equipe Multidisciplinar</h4>
                  <p className="text-sm text-gray-500 leading-relaxed">Especialistas focados na melhor estratégia para o seu caso.</p>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}