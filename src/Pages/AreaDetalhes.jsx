// src/Pages/AreaDetalhes.jsx

import { useEffect } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { areasData } from '../data/areasData';
import { SITE_DATA } from '../data/siteData';

export default function AreaDetalhes() {
  const { slug } = useParams();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  const areaInfo = areasData[slug];
  if (!areaInfo) {
    return <Navigate to="/" replace />;
  }

  const { whatsappNumero, mensagemPadrao } = SITE_DATA.contato;
  const whatsappUrl = `https://wa.me/${whatsappNumero}?text=${encodeURIComponent(mensagemPadrao)}`;

  return (
    <div className="flex flex-col min-h-screen bg-white">

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-brand-dark relative overflow-hidden border-b border-brand-gold/10">

        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${areaInfo.bgImage}')` }}
        ></div>

        {/* OVERLAY ESCURO */}
        <div className="absolute inset-0 bg-brand-dark/70"></div>

        <div className="max-w-7xl mx-auto px-4 text-center relative z-10" data-aos="zoom-in" data-aos-duration="1000">
          <div className="w-20 h-20 bg-brand-gold/10 rounded-2xl mx-auto flex items-center justify-center mb-6 backdrop-blur-sm border border-brand-gold/20 hover:scale-110 transition-transform duration-500">
            <i className={`fa-solid ${areaInfo.heroIcon} text-5xl text-brand-gold`}></i>
          </div>
          <h1 className="font-title text-4xl md:text-5xl font-bold text-white mb-4">
            {areaInfo.titulo}
          </h1>
          <p className="font-body text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
            {areaInfo.heroDesc}
          </p>
        </div>
      </section>

      {/* Conteúdo Principal */}
      <section className="py-20 flex-grow overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 flex flex-col lg:flex-row gap-12 lg:gap-20">

          {/* Lado Esquerdo: Textos */}
          <div className="lg:w-2/3" data-aos="fade-right">
            <h2 className="font-title text-3xl font-bold text-brand-dark mb-6">
              {areaInfo.conteudoTitulo}
            </h2>

            {areaInfo.conteudoTextos.map((texto, index) => (
              <p key={index} className="font-body text-gray-600 mb-6 leading-relaxed text-lg">
                {texto}
              </p>
            ))}

            <h3 className="font-title text-2xl font-bold text-brand-dark mb-4 mt-12 border-b border-gray-200 pb-4">
              {areaInfo.listaTitulo}
            </h3>
            <p className="font-body text-gray-500 mb-8">
              {areaInfo.listaSubtitulo}
            </p>

            <div className="space-y-6 mb-8">
              {areaInfo.topicos.map((topico, index) => (
                <div
                  key={index}
                  className="bg-gray-100 p-6 rounded-2xl border border-gray-200 flex gap-5 items-start hover:-translate-y-1 hover:bg-gray-200 hover:shadow-lg transition-all duration-300"
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >
                  <div className="w-12 h-12 bg-brand-gold/10 border border-brand-gold/20 text-brand-gold rounded-xl flex items-center justify-center shrink-0 mt-1">
                    <i className={`fa-solid ${topico.icon} text-xl`}></i>
                  </div>
                  <div>
                    <strong className="font-title text-brand-dark text-lg block mb-2">
                      {topico.titulo}
                    </strong>
                    <p className="font-body text-gray-600 leading-relaxed">
                      {topico.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Lado Direito: Sidebar Fixo */}
          <div className="lg:w-1/3" data-aos="fade-left" data-aos-delay="200">
            <div className="bg-white border border-gray-100 rounded-3xl p-8 sticky top-28 shadow-[0_10px_40px_rgba(0,0,0,0.05)]">
              <img src={areaInfo.advResponsavel.foto} alt={areaInfo.advResponsavel.adv} className="w-120 h-70 rounded-[30px] object-cover mx-auto mb-4" />
              <p>teste</p>
              <h3 className="font-title text-xl font-bold mb-3 text-brand-dark">Fale com um Especialista</h3>
              <p className="font-body text-sm text-gray-500 mb-8 leading-relaxed">
                Explique o seu problema e nossa equipe avaliará a viabilidade jurídica do seu caso com total confidencialidade.
              </p>

              <a href={whatsappUrl} target="_blank" rel="noreferrer" className="font-title w-full bg-[#25D366] hover:bg-[#1DA851] text-white py-4 rounded-xl font-bold flex items-center justify-center gap-3 mb-4 transition-all duration-300 hover:-translate-y-1 shadow-lg hover:shadow-[#25D366]/40">
                <i className="fa-brands fa-whatsapp text-2xl"></i> Iniciar Atendimento
              </a>

              <Link to="/#contato" className="font-title w-full bg-brand-dark hover:bg-gray-800 text-white py-4 rounded-xl font-bold flex items-center justify-center transition-all duration-300 hover:-translate-y-1 shadow-lg">
                Preencher Formulário
              </Link>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}