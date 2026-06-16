// src/data/areasData.js
import imgHero from '../assets/img/canetas.png';
import advMatheus from '../assets/img/adv_matheus.jpeg';
import advDiego from '../assets/img/adv_diego.jpeg';

export const areasData = {
  civil: {
    id: "civil",
    titulo: "Direito Civil",
    heroDesc: "Resolução estratégica de conflitos patrimoniais, focado em trazer segurança jurídica para seus negócios e para sua vida pessoal.",
    heroIcon: "fa-users",
    bgImage: imgHero,
    conteudoTitulo: "Entenda o Direito Civil",
    conteudoTextos: [
      "O Direito Civil é a área mais abrangente da advocacia. É ele que dita as regras do nosso convívio em sociedade, regendo negócios, compras, contratos, propriedades e reparação de danos.",
      "Nossa missão aqui é dupla: atuar preventivamente elaborando contratos blindados que evitem dores de cabeça no futuro, e atuar de forma estratégica na resolução de conflitos quando seus direitos já foram lesados, buscando a melhor reparação possível."
    ],
    listaTitulo: "Em quais situações podemos ajudar?",
    listaSubtitulo: "Abaixo, listamos os problemas mais comuns em que a atuação de um advogado cível é indispensável para evitar prejuízos financeiros:",
    topicos: [
      {
        icon: "fa-file-signature",
        titulo: "Problemas com Contratos",
        desc: "Alguém não cumpriu o combinado, atrasou pagamentos ou você precisa redigir um contrato seguro para fechar um negócio (compra, venda, prestação de serviço)."
      },
      {
        icon: "fa-house-chimney-crack",
        titulo: "Problemas Imobiliários e Condominiais",
        desc: "Inquilino não quer desocupar o imóvel (despejo), problemas com construtoras por atraso na obra, taxas abusivas ou necessidade de regularizar um imóvel (Usucapião)."
      },
      {
        icon: "fa-scale-unbalanced",
        titulo: "Indenizações (Dano Moral e Material)",
        desc: "Você teve seu nome negativado indevidamente, sofreu um acidente de trânsito, foi vítima de um erro médico ou teve prejuízos por serviços mal prestados."
      }
    ],
    advResponsavel: { adv: "Diego Alves", foto: advDiego }
  },
  penal: {
    id: "penal",
    titulo: "Direito Penal",
    heroDesc: "Defesa técnica artesanal, pautada no sigilo, agilidade e na busca incansável pelas melhores estratégias para preservação da sua liberdade.",
    heroIcon: "fa-gavel",
    bgImage: imgHero,
    conteudoTitulo: "Atuação Estratégica em Âmbito Penal",
    conteudoTextos: [
      "A área criminal exige profissionais altamente capacitados, disponíveis a qualquer momento e prontos para agir com rapidez e precisão. Lhe oferecemos assistência completa em todas as fases da persecução penal.",
      "Atuamos de forma combativa para resguardar as garantias constitucionais de nossos clientes, seja na fase investigativa (Inquérito Policial, PIC, CPIs) ou durante a fase judicial."
    ],
    listaTitulo: "Quando você precisa desse serviço?",
    listaSubtitulo: "Em casos criminais, cada minuto conta. Veja onde atuamos:",
    topicos: [
      {
        icon: "fa-handcuffs",
        titulo: "Prisão em Flagrante",
        desc: "Alguém próximo foi detido. Precisamos atuar na delegacia e na Audiência de Custódia para buscar a liberdade provisória."
      },
      {
        icon: "fa-magnifying-glass",
        titulo: "Intimação Policial",
        desc: "Você recebeu uma intimação para depor na delegacia. Nunca vá sem acompanhamento jurídico para não gerar provas contra si mesmo."
      },
      {
        icon: "fa-file-invoice",
        titulo: "Acusações Econômicas e Empresariais",
        desc: "Acusações de sonegação fiscal, lavagem de dinheiro ou fraudes envolvendo você ou sua empresa."
      }
    ],
    advResponsavel: { adv: "Diego Alves", foto: advDiego }
  },
  consumidor: {
    id: "consumidor",
    titulo: "Direito do Consumidor",
    heroDesc: "Proteção contra práticas comerciais abusivas, garantindo o respeito ao Código de Defesa do Consumidor.",
    heroIcon: "fa-cart-shopping",
    bgImage: imgHero,
    conteudoTitulo: "Seus direitos devem ser respeitados",
    conteudoTextos: [
      "Diariamente, milhares de consumidores sofrem abusos por parte de grandes empresas, planos de saúde, companhias aéreas e bancos. Nossa missão é equilibrar essa relação de poder.",
      "Utilizamos o CDC para reparar danos e punir o desrespeito com o consumidor, exigindo não apenas a resolução do problema material, mas também a justa indenização por todo o transtorno e constrangimento causados."
    ],
    listaTitulo: "Situações frequentes de atuação:",
    listaSubtitulo: "Atuamos firmemente contra os abusos corporativos mais comuns:",
    topicos: [
      {
        icon: "fa-plane-slash",
        titulo: "Problemas com Voos e Viagens",
        desc: "Ações contra companhias aéreas por atrasos excessivos, cancelamentos sem aviso, overbooking e extravio ou dano de bagagens."
      },
      {
        icon: "fa-credit-card",
        titulo: "Negativação Indevida e Fraudes",
        desc: "Inclusão do nome no Serasa/SPC por dívida inexistente ou fraude (como golpes no cartão ou empréstimos não solicitados)."
      },
      {
        icon: "fa-notes-medical",
        titulo: "Abusos em Planos de Saúde",
        desc: "Ações urgentes (liminares) para reverter negativas de cirurgias, internações, medicamentos de alto custo ou exames essenciais."
      }
    ],
    advResponsavel: { adv: "Matheus Alves", foto: advMatheus }
  },
  administrativo: {
    id: "administrativo",
    titulo: "Direito Administrativo",
    heroDesc: "Assessoria técnica em licitações, concursos, processos disciplinares e defesa contra abusos do Estado.",
    heroIcon: "fa-landmark",
    bgImage: imgHero,
    conteudoTitulo: "A defesa contra o Estado",
    conteudoTextos: [
      "As relações com o Poder Público são complexas e exigem conhecimento técnico apurado. O Direito Administrativo é a área que visa coibir abusos do Estado, garantindo a legalidade em todos os atos estatais.",
      "Nossa equipe possui vasta experiência para resguardar o direito de servidores, candidatos de concursos e empresas que participam de licitações ou fecham contratos com o governo."
    ],
    listaTitulo: "Como podemos atuar?",
    listaSubtitulo: "Áreas de atuação especializada contra a Administração Pública:",
    topicos: [
      {
        icon: "fa-file-signature",
        titulo: "Licitações e Contratos",
        desc: "Assessoria completa para empresas, análise de editais, impugnações e defesas em processos de penalidades contratuais."
      },
      {
        icon: "fa-user-tie",
        titulo: "Servidores Públicos (PAD)",
        desc: "Defesa ativa em Sindicâncias e Processos Administrativos Disciplinares (PAD), visando evitar exonerações e penalidades injustas."
      },
      {
        icon: "fa-book-open",
        titulo: "Concursos Públicos",
        desc: "Atuação judicial e administrativa contra reprovações indevidas em exames médicos, testes físicos (TAF) e anulação de questões de provas."
      }
    ],
    advResponsavel: { adv: "Matheus Alves", foto: advMatheus }
  }
};