import imgHero from '../../assets/img/canetas.png'

export default function Hero() {
  return (
    <section id="inicio" className="pt-32 pb-20 md:pt-48 md:pb-32 bg-brand-dark relative overflow-hidden">
      <div 
        className="absolute inset-0 opacity-40 bg-cover bg-center" 
        style={{ backgroundImage: `url(${imgHero})` }}
      ></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex justify-end">
        
        <div className="w-full md:w-1/2 text-center md:text-left" data-aos="fade-left" data-aos-duration="1000">
          <h1 className="font-title text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Defesa Estratégica e <br className="hidden md:block" /> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold to-yellow-200">Atendimento de Excelência</span>
          </h1>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start mb-10 text-gray-300 text-sm font-medium tracking-wide">
            <div className="flex items-center gap-2 justify-center hover:text-brand-gold transition-colors duration-300 cursor-default">
              <i className="fa-solid fa-circle-check text-brand-gold text-lg"></i>
              <span className="font-title">ATENDIMENTO 24H</span>
            </div>
            <div className="flex items-center gap-2 justify-center hover:text-brand-gold transition-colors duration-300 cursor-default">
              <i className="fa-solid fa-circle-check text-brand-gold text-lg"></i>
              <span className="font-title">ÉTICA E CONFIANÇA</span>
            </div>
          </div>

          <div className="flex justify-center md:justify-start">
            <a href="#contato" className="font-title bg-brand-gold hover:bg-brand-goldHover text-brand-dark px-8 py-4 rounded-full text-lg font-bold transition-all duration-300 transform hover:scale-105 hover:shadow-xl hover:shadow-brand-gold/40 w-full sm:w-auto text-center">
              Entre em Contato
            </a>
          </div>
        </div>
        
      </div>
    </section>
  );
}