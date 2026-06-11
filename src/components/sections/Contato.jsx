import { useState } from 'react';
import { SITE_DATA } from '../../data/siteData';

const SuccessAlert = ({ onClose }) => (
  <div className="bg-brand-gold/10 border border-brand-gold/50 p-4 rounded-xl flex items-center justify-between mb-8 animate-[pulse_2s_ease-in-out]">
    <div className="flex items-center gap-4">
      <i className="fa-solid fa-circle-check text-brand-gold text-2xl"></i>
      <div>
        <h4 className="font-title text-brand-gold font-bold text-lg">Mensagem Enviada!</h4>
        <p className="text-gray-300 text-sm">Nossa equipe entrará em contato em breve.</p>
      </div>
    </div>
    <button type="button" onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
      <i className="fa-solid fa-xmark text-xl"></i>
    </button>
  </div>
);

export default function Contato() {
  const { contato, redesSociais } = SITE_DATA;
  const whatsappUrl = `https://wa.me/${contato.whatsappNumero}?text=${encodeURIComponent(contato.mensagemPadrao)}`;

  const [formData, setFormData] = useState({
    nome: '',
    telefone: '',
    especialidade: '',
    mensagem: ''
  });
  
  const [showSuccess, setShowSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [phoneError, setPhoneError] = useState('');

  const sanitizeInput = (str) => {
    return str.replace(/[&<>'"]/g, tag => ({
      '&': '&',
      '<': '<',
      '>': '>',
      "'": "'",
      '"': '"'
    }[tag] || tag));
  };

  const formatPhone = (value) => {
    if (!value) return '';
    
    const digits = value.replace(/\D/g, '');
    
    if (digits.length <= 2) {
      return digits;
    }
    if (digits.length <= 6) {
      return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    }
    if (digits.length <= 10) {
      return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
    }
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7, 11)}`;
  };

  const handleChange = (e) => {
    const { id, value } = e.target;
    
    if (id === 'telefone') {
      setPhoneError('');
    }
    
    let processedValue = sanitizeInput(value);
    
    if (id === 'telefone') {
      processedValue = formatPhone(processedValue);
    }

    setFormData(prev => ({
      ...prev,
      [id]: processedValue
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const phoneDigits = formData.telefone.replace(/\D/g, '');
    if (phoneDigits.length < 10) {
      setPhoneError('Insira um número válido com DDD.');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setShowSuccess(true);
      setFormData({ nome: '', telefone: '', especialidade: '', mensagem: '' });
      setIsSubmitting(false);
      
      setTimeout(() => {
        setShowSuccess(false);
      }, 6000);
    }, 1500);
  };

  return (
    <section id="contato" className="py-24 bg-brand-dark relative overflow-hidden border-t border-brand-gold/20">
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-brand-gold/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">

          <div className="lg:col-span-5 flex flex-col justify-between" data-aos="fade-right">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="h-[2px] w-12 bg-brand-gold"></div>
                <span className="font-title text-brand-gold font-bold uppercase tracking-widest text-sm">Fale Conosco</span>
              </div>
              <h2 className="font-title text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                Agende uma <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold to-yellow-200">consulta conosco.</span>
              </h2>
              <p className="text-gray-400 text-lg mb-10 leading-relaxed">
                Preencha o formulário ou utilize nossos canais diretos. Nossa equipe fará uma triagem inicial do seu caso com absoluta confidencialidade.
              </p>

              <div className="space-y-8 mb-12 lg:mb-0">
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 group cursor-pointer w-max">
                  <div className="w-14 h-14 bg-white/5 border border-brand-gold/20 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-brand-gold transition-all duration-300">
                    <i className="fa-solid fa-phone text-xl text-brand-gold group-hover:text-brand-dark transition-colors"></i>
                  </div>
                  <div>
                    <p className="font-title text-xs text-gray-500 uppercase tracking-widest mb-1">Plantão / WhatsApp</p>
                    <p className="text-xl font-medium text-gray-200 group-hover:text-brand-gold transition-colors">{contato.whatsappFormatado}</p>
                  </div>
                </a>

                <a href={`mailto:${contato.email}`} className="flex items-center gap-6 group cursor-pointer w-max">
                  <div className="w-14 h-14 bg-white/5 border border-brand-gold/20 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-brand-gold transition-all duration-300">
                    <i className="fa-solid fa-envelope text-xl text-brand-gold group-hover:text-brand-dark transition-colors"></i>
                  </div>
                  <div>
                    <p className="font-title text-xs text-gray-500 uppercase tracking-widest mb-1">E-mail Corporativo</p>
                    <p className="text-xl font-medium text-gray-200 group-hover:text-brand-gold transition-colors">{contato.email}</p>
                  </div>
                </a>

                <a href={redesSociais.instagramLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 group cursor-pointer w-max">
                  <div className="w-14 h-14 bg-white/5 border border-brand-gold/20 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-brand-gold transition-all duration-300">
                    <i className="fa-brands fa-instagram text-xl text-brand-gold group-hover:text-brand-dark transition-colors"></i>
                  </div>
                  <div>
                    <p className="font-title text-xs text-gray-500 uppercase tracking-widest mb-1">Instagram</p>
                    <p className="text-xl font-medium text-gray-200 group-hover:text-brand-gold transition-colors">{redesSociais.instagramArroba}</p>
                  </div>
                </a>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-brand-gold/20 h-56 md:h-64 w-full group mt-12 hidden lg:block">
              <div className="absolute inset-0 bg-brand-dark/40 group-hover:bg-transparent transition-colors duration-500 z-10 pointer-events-none"></div>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3969.184594597774!2d-35.227200688946404!3d-5.82957965744575!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x7b2556540e31657%3A0x60cd0fcaed7a81a8!2sRua%20Estudante%20-%20Rua%20Walflan%20Galv%C3%A3o%20dos%20Santos%2C%201496%20-%20Candel%C3%A1ria%2C%20Natal%20-%20RN%2C%2059064-260!5e0!3m2!1spt-BR!2sbr!4v1781200731632!5m2!1spt-BR!2sbr"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                className="grayscale contrast-125 opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
              ></iframe>
            </div>
          </div>

          <div className="lg:col-span-7 mt-8 lg:mt-0" data-aos="fade-left" data-aos-delay="200">
            <div className="bg-brand-dark/95 border border-brand-gold/20 p-8 md:p-12 rounded-3xl shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-gold to-transparent"></div>

              {showSuccess && <SuccessAlert onClose={() => setShowSuccess(false)} />}

              <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-6">
                  <div className="relative">
                    <input 
                      type="text" 
                      id="nome" 
                      value={formData.nome}
                      onChange={handleChange}
                      required 
                      disabled={isSubmitting}
                      className="peer w-full bg-transparent border-b border-gray-600 text-white px-0 py-3 focus:outline-none focus:border-brand-gold focus:ring-0 placeholder-transparent transition-colors disabled:opacity-50" 
                      placeholder="Nome Completo" 
                    />
                    <label htmlFor="nome" className="absolute left-0 -top-3.5 text-xs text-gray-500 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-xs peer-focus:text-brand-gold cursor-text">Nome Completo</label>
                  </div>
                  <div className="relative">
                    <input 
                      type="tel" 
                      id="telefone" 
                      value={formData.telefone}
                      onChange={handleChange}
                      required 
                      disabled={isSubmitting}
                      maxLength="15"
                      className={`peer w-full bg-transparent border-b text-white px-0 py-3 focus:outline-none focus:ring-0 placeholder-transparent transition-colors disabled:opacity-50 ${phoneError ? 'border-red-400 focus:border-red-400' : 'border-gray-600 focus:border-brand-gold'}`} 
                      placeholder="Celular / WhatsApp" 
                    />
                    <label htmlFor="telefone" className={`absolute left-0 -top-3.5 text-xs transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-xs cursor-text ${phoneError ? 'text-red-400 peer-focus:text-red-400' : 'text-gray-500 peer-focus:text-brand-gold'}`}>Celular / WhatsApp</label>
                    {phoneError && <span className="absolute -bottom-5 left-0 text-red-400 text-xs">{phoneError}</span>}
                  </div>
                </div>

                <div className="relative pt-2">
                  <label htmlFor="especialidade" className="block text-xs text-gray-500 mb-2">Qual a área do seu caso?</label>
                  <select 
                    id="especialidade" 
                    value={formData.especialidade}
                    onChange={handleChange}
                    required
                    disabled={isSubmitting}
                    className="font-title w-full bg-brand-dark border border-brand-gold/30 text-gray-300 rounded-xl px-4 py-4 focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold/50 transition-colors appearance-none cursor-pointer disabled:opacity-50"
                  >
                    <option value="" disabled>Selecione uma especialidade...</option>
                    <option value="administrativo">Direito Administrativo</option>
                    <option value="penal">Direito Penal</option>
                    <option value="civil">Direito Civil</option>
                    <option value="consumidor">Direito do Consumidor</option>
                    <option value="outros">Outro assunto / Não sei informar</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 pt-6">
                    <i className="fa-solid fa-chevron-down text-brand-gold"></i>
                  </div>
                </div>

                <div className="relative pt-2">
                  <textarea 
                    id="mensagem" 
                    rows="4" 
                    value={formData.mensagem}
                    onChange={handleChange}
                    required 
                    disabled={isSubmitting}
                    className="peer w-full bg-transparent border-b border-gray-600 text-white px-0 py-3 focus:outline-none focus:border-brand-gold focus:ring-0 placeholder-transparent transition-colors resize-none disabled:opacity-50" 
                    placeholder="Como podemos ajudar?"
                  ></textarea>
                  <label htmlFor="mensagem" className="absolute left-0 top-0 text-xs text-gray-500 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-5 peer-focus:top-0 peer-focus:text-xs peer-focus:text-brand-gold cursor-text">Descreva brevemente a sua situação...</label>
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="font-title w-full bg-brand-gold hover:bg-brand-goldHover text-brand-dark py-5 rounded-xl font-bold text-lg transition-all duration-300 transform hover:-translate-y-1 shadow-[0_0_20px_rgba(229,189,102,0.3)] hover:shadow-[0_0_30px_rgba(229,189,102,0.5)] flex justify-center items-center gap-3 mt-4 disabled:opacity-70 disabled:hover:translate-y-0 disabled:cursor-not-allowed"
                >
                  <span>{isSubmitting ? 'Enviando Mensagem...' : 'Solicitar Avaliação do Caso'}</span>
                  {!isSubmitting && <i className="fa-solid fa-arrow-right"></i>}
                  {isSubmitting && <i className="fa-solid fa-spinner animate-spin"></i>}
                </button>
                
                <p className="text-xs text-gray-500 text-center mt-4 flex items-center justify-center gap-2">
                  <i className="fa-solid fa-lock text-brand-gold/70"></i> Suas informações estão seguras e a sua privacidade é garantida.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}