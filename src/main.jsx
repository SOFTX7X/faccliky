import React, { useLayoutEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Analytics } from '@vercel/analytics/react';
import { track } from '@vercel/analytics';
import './style.css';

/* ==================================================================
   DezPratas
   As informações do Next Play (plano básico) vêm do site anterior.
   As do Blacke Premium vêm do painel e do que o dono passou:
   planos, servidores, atualização diária e troca de servidor.
================================================================== */

const WHATSAPP_NUM = '5592992408326';
const WHATSAPP_PLANO =
  'https://wa.me/' +
  WHATSAPP_NUM +
  '?text=' +
  encodeURIComponent(
    'Olá! Tenho interesse nos planos da DezPratas. Gostaria de saber como contratar.'
  );

// cada cartão leva o nome e o preço do seu plano na mensagem
const zapPlano = (p, linha) =>
  'https://wa.me/' +
  WHATSAPP_NUM +
  '?text=' +
  encodeURIComponent(
    'Olá! Tenho interesse no plano ' +
      p.nome +
      ' ' +
      linha.nome +
      ' da DezPratas (' +
      p.periodo +
      (linha.telas ? ', 3 telas' : '') +
      '), de R$ ' +
      p.preco +
      '. Gostaria de saber como contratar.'
  );

const WHATSAPP_PREMIUM =
  'https://wa.me/' +
  WHATSAPP_NUM +
  '?text=' +
  encodeURIComponent(
    'Olá! Quero conhecer o Blacke Premium da DezPratas.'
  );

const WHATSAPP_TESTE =
  'https://wa.me/' +
  WHATSAPP_NUM +
  '?text=' +
  encodeURIComponent(
    'Olá! Gostaria de fazer o teste grátis da DezPratas antes de assinar.'
  );

const WHATSAPP_SUPORTE = 'https://wa.me/' + WHATSAPP_NUM;

/* Tema de Natal: liga sozinho e desliga na virada do ano (1º de janeiro,
   meia-noite no horário de quem abre o site). Depois disso a logo, a
   faixa, a neve, o selo e a seção de fim de ano somem sem mexer aqui. */
const NATAL = Date.now() < new Date(2027, 0, 1).getTime();

/* Ano Novo: de 1º a 7 de janeiro (até 8/1 à meia-noite) entra a faixa
   de Réveillon e o título do início muda. Depois some sozinho. */
const ANO_NOVO =
  !NATAL &&
  Date.now() >= new Date(2027, 0, 1).getTime() &&
  Date.now() < new Date(2027, 0, 8).getTime();
const WHATSAPP_ANO_NOVO =
  'https://wa.me/' +
  WHATSAPP_NUM +
  '?text=' +
  encodeURIComponent('Olá! Vim pelo site da DezPratas e quero começar 2027 com um plano.');
const WHATSAPP_NATAL =
  'https://wa.me/' +
  WHATSAPP_NUM +
  '?text=' +
  encodeURIComponent('Olá! Vim pelo Especial de Natal do site da DezPratas.');

const FIM_DE_ANO = [
  ['esqueceram-de-mim', 'Esqueceram de Mim'],
  ['shrek-2', 'Shrek 2'],
  ['os-incriveis', 'Os Incríveis'],
  ['zootopia', 'Zootopia'],
  ['kung-fu-panda', 'Kung Fu Panda'],
  ['madagascar', 'Madagascar'],
  ['como-treinar-o-seu-dragao-2', 'Como Treinar o Seu Dragão 2'],
  ['hotel-transylvania', 'Hotel Transylvania'],
  ['abominavel', 'Abominável'],
  ['garfield-fora-de-casa', 'Garfield: Fora de Casa'],
  ['os-smurfs-2', 'Os Smurfs 2'],
  ['um-filme-minecraft', 'Um Filme Minecraft'],
];
const TELEGRAM = 'https://t.me/DezPratas';
const CANAL_WHATSAPP = 'https://whatsapp.com/channel/0029Vb9HNkz1SWtA1DV8ke1c';
const GRUPO_TELEGRAM = 'https://t.me/+HFQQ0NJ3KuFmMzcx';
const EMAIL = 'central@dezpratas.site';

const APARELHOS = 'images/aparelhos';
const LOGO = 'images/logo';
const LOGO_NATAL = 'images/logo-natal';

const CATALOGO = [
  [42744, 'Filmes', 'Lançamentos e clássicos'],
  [6914, 'Séries', 'Temporadas completas'],
  [2485, 'Canais ao vivo', 'Esporte e canais abertos'],
];

const TICKER = [
  'Novo: Blacke Premium',
  '+10 servidores',
  '42.744 filmes',
  '6.914 séries',
  '2.485 canais ao vivo',
  'HD, Full HD e 4K',
  '3 telas • 1 login',
  'TV, celular e computador',
  'Teste grátis de 4 horas',
  'Liberação na hora',
];

const POSTERS = [
  ['rio-do-terror', 'O Rio do Terror'],
  ['o-protetor', 'O Protetor'],
  ['terrifier-o-inicio', 'Terrifier: O Início'],
  ['tapete-vermelho', 'Tapete Vermelho'],
  ['terror-em-shelby-oaks', 'Terror em Shelby Oaks'],
  ['shrek', 'Shrek'],
  ['it-capitulo-2', 'It: Capítulo 2'],
  ['os-smurfs-2', 'Os Smurfs 2'],
  ['madagascar', 'Madagascar'],
  ['shrek-para-sempre', 'Shrek para Sempre'],
  ['sonhos-roubados', 'Sonhos Roubados'],
  ['como-treinar-o-seu-dragao-2', 'Como Treinar o Seu Dragão 2'],
  ['piratas-do-caribe-2', 'Piratas do Caribe: O Baú da Morte'],
  ['zootopia', 'Zootopia'],
  ['abominavel', 'Abominável'],
  ['kung-fu-panda-2', 'Kung Fu Panda 2'],
  ['perrengue-fashion', 'Perrengue Fashion'],
  ['bee-movie', 'Bee Movie'],
  ['robos', 'Robôs'],
  ['panico-na-floresta-a-fundacao', 'Pânico na Floresta: A Fundação'],
  ['chernobyl-o-filme', 'Chernobyl: O Filme'],
  ['panico-na-floresta-2', 'Pânico na Floresta 2'],
  ['carta-selvagem', 'Carta Selvagem'],
  ['nao-fale-o-mal', 'Não Fale o Mal'],
  ['tropa-de-elite', 'Tropa de Elite'],
  ['kung-fu-panda', 'Kung Fu Panda'],
  ['sobrenatural-a-origem', 'Sobrenatural: A Origem'],
  ['na-mira-dos-assassinos', 'Na Mira dos Assassinos'],
  ['o-3-andar', 'O 3º Andar'],
  ['jogo-sujo', 'Jogo Sujo'],
  ['os-incriveis', 'Os Incríveis'],
  ['o-demonio-entre-nos', 'O Demônio Entre Nós'],
  ['homem-aranha-de-volta-ao-lar', 'Homem-Aranha: De Volta ao Lar'],
  ['os-canibais', 'Os Canibais'],
  ['um-filme-minecraft', 'Um Filme Minecraft'],
  ['sozinha', 'Sozinha'],
  ['shrek-2', 'Shrek 2'],
  ['panico', 'Pânico'],
  ['terrifier-3', 'Terrifier 3'],
  ['hotel-transylvania', 'Hotel Transylvania'],
  ['jester-a-morte-sorri', 'Jester: A Morte Sorri'],
  ['o-auto-da-compadecida-2', 'O Auto da Compadecida 2'],
  ['esqueceram-de-mim', 'Esqueceram de Mim'],
  ['amityville-terror-ii', 'Amityville Terror II'],
  ['jogador-n1', 'Jogador Nº 1'],
  ['possessao-demoniaca', 'Possessão Demoníaca'],
  ['garfield-fora-de-casa', 'Garfield: Fora de Casa'],
];

const PLANOS = [
  { nome: 'Mensal', preco: '10,00', periodo: '1 mês de acesso', destaque: true, meses: 1 },
  { nome: 'Trimestral', preco: '55,00', periodo: '3 meses de acesso', meses: 3 },
  { nome: 'Semestral', preco: '75,00', periodo: '6 meses de acesso', meses: 6 },
  { nome: 'Anual', preco: '170,00', periodo: '12 meses de acesso', meses: 12 },
];

const PLANOS_PREMIUM = [
  { nome: 'Mensal', preco: '25,00', periodo: '1 mês de acesso', destaque: true },
  {
    nome: 'Mensal +2 servidores',
    preco: '30,00',
    periodo: '1 mês de acesso',
    extra: true,
    itens: [
      'Tudo do Mensal de R$ 25',
      '+2 servidores extras',
      '12 servidores num acesso só',
      'Troca de servidor na hora',
      'Atualização todo dia',
      'Lançamentos mais rápidos',
      'Com ou sem conteúdo +18',
    ],
  },
  { nome: 'Trimestral', preco: '55,00', periodo: '3 meses de acesso', meses: 3 },
  { nome: 'Semestral', preco: '150,00', periodo: '6 meses de acesso' },
];

const ITENS_PREMIUM = [
  '10 servidores num acesso só',
  'Troca de servidor na hora',
  'Atualização todo dia',
  'Lançamentos mais rápidos',
  '+50.000 conteúdos',
  'TV, celular e computador',
  'Com ou sem conteúdo +18',
];

const SERVIDORES = ['Diamond', 'Fusion', 'Max', 'Safira', 'Rubi', 'Cyber'];

const VANTAGENS = [
  ['Troca na hora', 'Servidor em atualização ou manutenção? A gente muda o seu acesso para outro e você continua assistindo.'],
  ['Atualização todo dia', 'Canais, filmes, séries, episódios e temporadas novas entram todos os dias.'],
  ['Lançamentos mais rápidos', 'O que acabou de sair chega antes no catálogo.'],
  ['Mais estrutura', 'Mais estável, mais organizado e com mais suporte.'],
];


/* Preço normal do Next Play, informado pelo dono: R$ 30,00 por mês.
   O cartão mostra esse valor riscado e quanto o cliente economiza. */
const NEXT_PLAY_CHEIO_MES = 30;
const reais = (n) => n.toFixed(2).replace('.', ',');

const LINHAS = {
  premium: { nome: 'Blacke Premium', planos: PLANOS_PREMIUM, itens: ITENS_PREMIUM, telas: false, cheioMes: 25 },
  basico: { nome: 'Next Play', planos: PLANOS, itens: null, telas: true, cheioMes: NEXT_PLAY_CHEIO_MES },
};

const ITENS = [
  '42.744 filmes',
  '6.914 séries',
  '2.485 canais ao vivo',
  'HD, Full HD e 4K',
  '3 telas • 1 login',
  'TV, celular e computador',
  'Com ou sem conteúdo +18',
  'Teste grátis de 4 horas',
];

// prints de conversa com clientes, ja sem nome, telefone, CPF, chave
// Pix, link de painel nem dado de acesso: tudo tapado com bloco solido
const PROVAS = [
  ['cliente-1', 'Chave Pix enviada e login liberado logo após o pagamento'],
  ['cliente-2', 'Cliente envia o comprovante e confirma que já está pago'],
  ['cliente-3', 'Cliente pergunta sobre outra TV: até 3 aparelhos ao mesmo tempo'],
  ['cliente-4', 'Plano renovado com sucesso'],
  ['cliente-5', 'Pix recebido e renovação confirmada'],
  ['cliente-6', 'Cliente fecha o plano mensal e já paga'],
  ['cliente-7', 'Novo cliente paga e o login já fica ativo'],
  ['cliente-8', 'Cliente escolhe 3 telas e paga'],
  ['cliente-9', 'Cliente renova e continua usando o mesmo login'],
  ['cliente-10', 'Comprovante recebido e renovação confirmada'],
  ['cliente-11', 'Cliente confere o nome do recebedor e paga'],
  ['cliente-12', 'Cliente fecha o plano e manda o comprovante'],
  ['cliente-13', 'Cliente renova do mesmo jeito de antes'],
  ['cliente-14', 'Cliente decide assinar e recebe o login após o Pix'],
];

const ACERVO = [
  ['infantil', 'Desenhos e infantil', 'Para as crianças da casa'],
  ['cinema', 'Filmes', 'Lançamentos e clássicos'],
  ['serie', 'Séries', 'Temporadas completas'],
  ['bola', 'Esporte ao vivo', 'Nos canais de esporte'],
  ['antena', 'Notícias e TV aberta', 'Os canais do dia a dia'],
  ['mais18', 'Conteúdo +18', 'Opcional: só entra se você pedir'],
];

const DISPOSITIVOS = [
  ['tv', 'Smart TVs', 'Samsung (Tizen) e LG (webOS)'],
  ['tvplay', 'Android TV / Google TV', 'Modelos compatíveis de TCL, Sony e Philips'],
  ['box', 'TV Box e Fire TV', 'Conforme o sistema e o aplicativo disponível'],
  ['phone', 'Celulares e tablets', 'Android, iPhone e iPad'],
  ['laptop', 'Computadores', 'Windows, macOS e Linux'],
  ['apple', 'Apple TV', 'Aplicativos compatíveis na App Store'],
];

/* Desenhos dos aparelhos, no formato de cada um */
function DeviceArt({ kind }) {
  const base = {
    viewBox: '0 0 48 36',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.6,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
  };
  if (kind === 'phone')
    return (
      <svg {...base}>
        <rect x="4" y="5" width="13" height="26" rx="2.6" />
        <path d="M9 27.5h3" />
        <rect x="22" y="2" width="22" height="32" rx="2.6" />
        <path d="M30 30h6" />
      </svg>
    );
  if (kind === 'laptop')
    return (
      <svg {...base}>
        <rect x="9" y="4" width="30" height="20" rx="2" />
        <path d="M3 30h42l-4-6H7z" />
      </svg>
    );
  if (kind === 'box')
    return (
      <svg {...base}>
        <rect x="4" y="13" width="23" height="13" rx="2.4" />
        <path d="M9 19.5h.01" />
        <rect x="31" y="16" width="13" height="7.5" rx="3.75" />
      </svg>
    );
  if (kind === 'apple')
    return (
      <svg {...base}>
        <rect x="9" y="11" width="30" height="15" rx="3.4" />
        <path d="M15 18.5h.01" />
        <path d="M22 18.5h11" />
      </svg>
    );
  if (kind === 'tvplay')
    return (
      <svg {...base}>
        <rect x="4" y="3" width="40" height="24" rx="2.4" />
        <path d="M24 27v4M17 31h14" />
        <path d="M21 11.5l7 3.5-7 3.5z" />
      </svg>
    );
  return (
    <svg {...base}>
      <rect x="4" y="3" width="40" height="24" rx="2.4" />
      <path d="M24 27v4M17 31h14" />
    </svg>
  );
}


const asset = (p) => import.meta.env.BASE_URL + p;
const ptBR = new Intl.NumberFormat('pt-BR');

/* ------------------------------------------------------------------ */

function Topbar() {
  return (
    <header className="topbar">
      <a className="wordmark" href="#inicio" aria-label="DezPratas">
        <picture>
          {NATAL ? (
            <>
              <source srcSet={asset(LOGO_NATAL + '-escuro.webp')} type="image/webp" media="(prefers-color-scheme: light)" />
              <source srcSet={asset(LOGO_NATAL + '.webp')} type="image/webp" />
              <img
                className="logo-natal"
                src={asset(LOGO_NATAL + '.png')}
                alt="DezPratas"
                width="538"
                height="240"
              />
            </>
          ) : (
            <>
              <source srcSet={asset(LOGO + '-escuro.webp')} type="image/webp" media="(prefers-color-scheme: light)" />
              <source srcSet={asset(LOGO + '.webp')} type="image/webp" />
              <img src={asset(LOGO + '.png')} alt="DezPratas" width="867" height="139" />
            </>
          )}
        </picture>
      </a>
      <nav>
        <a href="#premium">Premium</a>
        <a href="#catalogo">Catálogo</a>
        <a href="#acervo">Acervo</a>
        <a href="#plano">Plano</a>
        <a href="#dispositivos">Dispositivos</a>
        <a href="#duvidas">Dúvidas</a>
        <a href="#contato">Contato</a>
      </nav>
      <a className="btn btn-brand btn-sm" href="#plano">
        Conhecer plano
      </a>
      {NATAL ? <Pisca /> : null}
    </header>
  );
}

function Stage() {
  return (
    <section className="stage" id="inicio">
      <div className="stage-aura" aria-hidden="true" />
      {NATAL ? <Enfeites /> : null}

      <div className="stage-grid">
        <div className="stage-copy">
          <h1>
            <span>{NATAL ? 'Seu Natal com tudo' : ANO_NOVO ? 'Comece 2027 com tudo' : 'Assista tudo'}</span>
            <span className="accent">em 2 planos.</span>
          </h1>

          <p className="lead stage-lead">
            Filmes, séries e canais ao vivo na TV, no celular e no computador.
          </p>

          <div className="stage-planos">
            <a className="stage-plano top" href="#plano" data-linha="premium">
              <span className="stage-plano-selo">Recomendado</span>
              <span className="stage-plano-nome">Blacke Premium</span>
              <span className="stage-plano-preco"><small className="antes">planos de</small>R$ 25 a 30<small>/mês</small></span>
              <span className="stage-plano-info">R$ 25 · 10 servidores</span>
              <span className="stage-plano-info">R$ 30 · 12 servidores (+2)</span>
            </a>
            <a className="stage-plano" href="#plano" data-linha="basico">
              <span className="stage-plano-selo">Básico</span>
              <span className="stage-plano-nome">Next Play</span>
              <span className="stage-plano-preco"><small className="antes">de <s>R$ 30</s> por</small>R$ 10<small>/mês</small></span>
              <span className="stage-plano-info">1 servidor · 3 telas</span>
            </a>
          </div>

          <div className="actions stage-actions">
            <a
              className="btn btn-brand btn-lg"
              href={WHATSAPP_PLANO}
              target="_blank"
              rel="noopener noreferrer"
            >
              Assinar agora
            </a>
            <a
              className="btn btn-quiet btn-lg"
              href={WHATSAPP_TESTE}
              target="_blank"
              rel="noopener noreferrer"
            >
              Teste grátis de 4h
            </a>
          </div>

          <ul className="stage-checks">
            <li>Teste grátis de 4 horas</li>
            <li>Liberação na hora</li>
            <li>Até 4K</li>
          </ul>
        </div>

        <div className="stage-rig">
          <div className="showcase">
            <span className="showcase-glow" aria-hidden="true" />
            <div className="showcase-float">
              <div className="showcase-frame">
                <picture>
                  <source
                    srcSet={asset(APARELHOS + '.webp')}
                    type="image/webp"
                  />
                  <img
                    src={asset(APARELHOS + '.png')}
                    alt="DezPratas aberto em TV, notebook, celular e tablet"
                    width="1356"
                    height="919"
                    onError={(e) => {
                      e.currentTarget.hidden = true;
                    }}
                  />
                </picture>
                <span className="showcase-sweep" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Banner em vídeo, sem som, logo abaixo do começo: explica os dois planos.
   Escolhe a versão deitada (PC) ou em pé (celular) pela largura da tela. */
function VideoBanner() {
  const [cel] = useState(() => typeof window !== 'undefined' && window.matchMedia('(max-width: 719px)').matches);
  const nome = cel ? 'banner-cel' : 'banner-pc';
  return (
    <section className="video-banner" aria-label="Conheça os planos DezPratas">
      <div className="video-banner-moldura">
        <video
          key={nome}
          src={asset('video/' + nome + '.mp4')}
          poster={asset('video/' + nome + '.webp')}
          width={cel ? 1080 : 1920}
          height={cel ? 1350 : 1080}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
      </div>
    </section>
  );
}

/* Faixa do Especial de Natal, acima do cabeçalho */
function FaixaNatal() {
  return (
    <div className="natal-faixa">
      <p>
        <span aria-hidden="true">🎄</span>
        <strong>Especial de Natal</strong>
        <b className="contagem">{contagemNatal()}</b>
        <em>Teste grátis de 4h e liberação na hora</em>
      </p>
      <a href={WHATSAPP_NATAL} target="_blank" rel="noopener noreferrer">
        Falar agora
      </a>
    </div>
  );
}

/* Faixa de Ano Novo, mesmo lugar da de Natal, em dourado */
function FaixaAnoNovo() {
  return (
    <div className="natal-faixa ano-novo-faixa">
      <p>
        <span aria-hidden="true">✨</span>
        <strong>Feliz 2027</strong>
        <em>Comece o ano com DezPratas</em>
      </p>
      <a href={WHATSAPP_ANO_NOVO} target="_blank" rel="noopener noreferrer">
        Falar agora
      </a>
    </div>
  );
}

/* Quantos dias faltam pro Natal, contado no aparelho de quem abre */
function contagemNatal() {
  const hoje = new Date();
  const h = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate());
  const natal = new Date(2026, 11, 25);
  const dias = Math.round((natal - h) / 86400000);
  if (dias > 1) return 'Faltam ' + dias + ' dias';
  if (dias === 1) return 'Falta 1 dia';
  if (dias === 0) return 'Feliz Natal!';
  return 'Boas festas!';
}

/* Pisca-pisca: fio com lâmpadas que acendem em sequência */
const CORES_PISCA = ['#ff2d47', '#ffc93c', '#22c55e', '#4cc9ff'];
function Pisca({ className = '' }) {
  return (
    <div className={'pisca ' + className} aria-hidden="true">
      {Array.from({ length: 64 }, (_, k) => (
        <i
          key={k}
          style={{
            left: 24 + k * 48 + 'px',
            '--c': CORES_PISCA[k % 4],
            animationDelay: (k % 4) * 0.45 + 's',
          }}
        />
      ))}
    </div>
  );
}

/* Bolas de Natal penduradas no começo da página */
const BOLAS = [
  { x: '6%', fio: 46, cor: '#e11d35', t: 30, d: 0 },
  { x: '52%', fio: 26, cor: '#d4a017', t: 22, d: -1.2 },
  { x: '64%', fio: 70, cor: '#15803d', t: 34, d: -0.6 },
  { x: '79%', fio: 38, cor: '#e11d35', t: 26, d: -1.8 },
  { x: '93%', fio: 58, cor: '#d4a017', t: 30, d: -0.9 },
];
function Enfeites() {
  return (
    <div className="enfeites" aria-hidden="true">
      {BOLAS.map((b, k) => (
        <span
          key={k}
          className="bola"
          style={{ left: b.x, animationDelay: b.d + 's', '--fio': b.fio + 'px', '--t': b.t + 'px', '--cor': b.cor }}
        >
          <i />
        </span>
      ))}
    </div>
  );
}

/* Laço de presente no canto do plano em destaque */
function Laco() {
  return (
    <svg className="laco" viewBox="0 0 64 44" aria-hidden="true">
      <path d="M32 22C20 4 4 6 6 18c2 10 16 8 26 4Z" fill="#e11d35" stroke="#7a0b18" strokeWidth="1.5" />
      <path d="M32 22C44 4 60 6 58 18c-2 10-16 8-26 4Z" fill="#e11d35" stroke="#7a0b18" strokeWidth="1.5" />
      <path d="M30 24 20 42l6-2 4 4 4-18Z" fill="#c0142b" />
      <path d="M34 24l10 18-6-2-4 4-4-18Z" fill="#c0142b" />
      <circle cx="32" cy="22" r="6" fill="#ff3b52" stroke="#7a0b18" strokeWidth="1.5" />
      <path d="M12 14c4-3 10-2 14 3" stroke="#ffffff66" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

/* Neve leve no começo da página: flocos fixos no código (sem sorteio,
   pra página sair igual em todo carregamento), só CSS anima. */
const FLOCOS = Array.from({ length: 34 }, (_, i) => ({
  x: (i * 37) % 100,
  t: 3 + ((i * 7) % 5),
  d: 9 + ((i * 13) % 9),
  a: -((i * 11) % 17),
  o: 0.35 + ((i * 3) % 6) / 10,
}));

function Neve() {
  return (
    <div className="neve neve-global" aria-hidden="true">
      {FLOCOS.map((f, i) => (
        <i
          key={i}
          style={{
            left: f.x + '%',
            width: f.t + 'px',
            height: f.t + 'px',
            opacity: f.o,
            animationDuration: f.d + 's',
            animationDelay: f.a + 's',
          }}
        />
      ))}
    </div>
  );
}

/* Seção de fim de ano: títulos de família que já estão no acervo */
function FimDeAno() {
  return (
    <section className="fim-de-ano" id="natal">
      <Pisca className="pisca-secao" />
      <Head label="Especial de Natal" title="Fim de ano em família.">
        Filmes pra assistir junto nas festas, no mesmo login.
      </Head>
      <ul className="fim-de-ano-capas">
        {FIM_DE_ANO.map(([slug, titulo]) => (
          <li key={slug}>
            <img src={asset('images/' + slug + '.webp')} alt={titulo} loading="lazy" decoding="async" />
            <span>{titulo}</span>
          </li>
        ))}
      </ul>
      <p className="fine wide">Catálogo sujeito a atualização.</p>
    </section>
  );
}

/* Como assinar: o caminho que o cliente faz hoje, sem passo inventado */
const PASSOS = [
  ['Chame no WhatsApp', 'Fale com a gente e diga em qual aparelho você vai assistir.'],
  ['Faça o teste grátis', 'São 4 horas para experimentar no seu aparelho, antes de pagar.'],
  ['Escolha o plano e pague no Pix ou no cartão', 'Next Play ou Blacke Premium. O acesso é liberado na hora, assim que o pagamento é confirmado.'],
];

function Passos() {
  return (
    <section className="passos" id="como-assinar">
      <Head label="Como assinar" title="Assine em 3 passos.">
        Tudo pelo WhatsApp, com pagamento no Pix ou no cartão, sem cadastro no site.
      </Head>
      <ol className="passos-lista">
        {PASSOS.map(([t, d], k) => (
          <li key={t}>
            <span>{k + 1}</span>
            <strong>{t}</strong>
            <small>{d}</small>
          </li>
        ))}
      </ol>
      <div className="passos-acao">
        <a className="btn btn-brand btn-lg" href={WHATSAPP_TESTE} target="_blank" rel="noopener noreferrer">
          Começar pelo teste grátis
        </a>
      </div>
    </section>
  );
}

/* Perguntas frequentes: só respostas que o próprio site já confirma */
const DUVIDAS = [
  [
    'Posso testar antes de pagar?',
    'Pode. O teste grátis dura 4 horas e é pedido pelo WhatsApp. Você experimenta no seu aparelho e só depois escolhe o plano.',
  ],
  [
    'Qual a diferença entre Next Play e Blacke Premium?',
    'O Next Play é o plano básico: R$ 10,00 por mês, 1 servidor e 3 telas no mesmo login. O Blacke Premium sai a partir de R$ 25,00 por mês e tem mais de 10 servidores, atualização todo dia e lançamentos mais rápidos.',
  ],
  [
    'E quando um servidor entra em atualização?',
    'No Blacke Premium a gente muda o seu acesso para outro servidor na hora e você continua assistindo. No Next Play, que tem 1 servidor, é preciso esperar a atualização terminar.',
  ],
  [
    'Funciona na minha TV?',
    'Funciona em Smart TVs Samsung e LG, Android TV, TV Box, Fire TV, celular, tablet, computador e Apple TV, com o aplicativo certo. Antes de assinar, confirme o modelo do seu aparelho com a gente no WhatsApp.',
  ],
  [
    'Como faço o pagamento?',
    'Pelo Pix ou no cartão de crédito, que dá pra parcelar. Na hora de assinar, pelo WhatsApp, a gente te manda a chave Pix ou o link de pagamento do Mercado Pago.',
  ],
  [
    'Quanto tempo demora para liberar?',
    'Na hora. Assim que o pagamento é confirmado, no Pix ou no cartão, o acesso é liberado. Se quiser assinar antes do teste acabar, também libera na hora.',
  ],
  [
    'O conteúdo +18 vem junto?',
    'Só se você pedir. Dá para assinar com ou sem conteúdo +18.',
  ],
];

function Duvidas() {
  return (
    <section className="duvidas" id="duvidas">
      <Head label="Dúvidas" title="Perguntas frequentes." />
      <div className="duvidas-lista">
        {DUVIDAS.map(([q, r], k) => (
          <details key={q} open={k === 0}>
            <summary>
              {q}
              <i aria-hidden="true" />
            </summary>
            <p>{r}</p>
          </details>
        ))}
      </div>
      <p className="duvidas-mais">
        Ficou outra dúvida?{' '}
        <a href={WHATSAPP_SUPORTE} target="_blank" rel="noopener noreferrer">
          Chama no WhatsApp
        </a>
      </p>
    </section>
  );
}

function Ticker() {
  const items = [...TICKER, ...TICKER, ...TICKER, ...TICKER];
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        {items.map((t, i) => (
          <span key={t + i}>
            {t}
            <i />
          </span>
        ))}
      </div>
    </div>
  );
}

function Head({ label, title, children }) {
  return (
    <div className="head">
      <p className="tag">
        <i aria-hidden="true" />
        {label}
      </p>
      <h2>{title}</h2>
      {children ? <p>{children}</p> : null}
    </div>
  );
}

function Catalogo() {
  // divide as capas em duas faixas; cada faixa é repetida quatro vezes
  // para a volta do laço não ter emenda
  const faixas = [[], []];
  POSTERS.forEach((capa, i) => faixas[i % 2].push(capa));

  return (
    <section className="catalogo" id="catalogo">
      <Head label="Catálogo" title="Tudo num aplicativo só.">
        Filmes, séries e programação ao vivo no mesmo lugar, com imagem até 4K.
      </Head>

      <ol className="counts">
        {CATALOGO.map(([n, label, detail]) => (
          <li key={label}>
            <strong>{ptBR.format(n)}</strong>
            <span>{label}</span>
            <small>{detail}</small>
          </li>
        ))}
      </ol>

      <div className="parede" aria-hidden="true">
        {faixas.map((fila, i) => (
          <div className="faixa" key={i}>
            <div className={'faixa-trilho vel-' + i}>
              {[...fila, ...fila, ...fila, ...fila].map(([slug, title], k) => (
                <figure key={slug + k} title={title}>
                  <img
                    src={asset('images/' + slug + '.webp')}
                    alt=""
                    decoding="async"
                    onError={(e) => {
                      e.currentTarget.hidden = true;
                    }}
                  />
                </figure>
              ))}
            </div>
          </div>
        ))}
      </div>

      <p className="fine wide">Catálogo sujeito a atualização.</p>
    </section>
  );
}

function Premium() {
  return (
    <section className="premium" id="premium">
      <div className="premium-inner">
        <div className="premium-copy">
          <p className="lancamento">
            <b>
              <i aria-hidden="true" />
              Lançamento
            </b>
            <span>Novo servidor<em> na DezPratas</em></span>
          </p>

          <h2>Blacke Premium.</h2>
          <p className="premium-sub">O nosso servidor mais completo.</p>

          <ul className="premium-pontos">
            <li>
              <i aria-hidden="true" />
              <span><strong>+10 servidores</strong> num acesso só</span>
            </li>
            <li>
              <i aria-hidden="true" />
              <span><strong>Em atualização?</strong> A gente troca você na hora</span>
            </li>
            <li>
              <i aria-hidden="true" />
              <span><strong>Atualização todo dia</strong> e lançamentos mais rápidos</span>
            </li>
          </ul>

          <div className="premium-preco">
            <small>a partir de</small>
            <p>
              <strong>R$ 25</strong>
              <em>/mês</em>
            </p>
          </div>

          <div className="actions">
            <a className="btn btn-brand btn-lg" href="#plano" data-linha="premium">
              Ver planos Premium
            </a>
            <a className="btn btn-quiet btn-lg" href={WHATSAPP_PREMIUM} target="_blank" rel="noopener noreferrer">
              Tirar dúvida no WhatsApp
            </a>
          </div>
        </div>

        <div className="servidores">
          <p className="servidores-titulo">Principais servidores</p>
          <ul>
            {SERVIDORES.map((nome) => (
              <li key={nome}>
                <i aria-hidden="true" />
                <strong>{nome}</strong>
                <small>Online</small>
              </li>
            ))}
            <li className="mais">
              <strong>E muito mais</strong>
              <small>para a sua melhor experiência</small>
            </li>
          </ul>
        </div>
      </div>

      <ol className="vantagens">
        {VANTAGENS.map(([t, d], k) => (
          <li key={t}>
            <span>{String(k + 1).padStart(2, '0')}</span>
            <strong>{t}</strong>
            <small>{d}</small>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Comparar() {
  const premium = [
    ['A partir de R$ 25,00 por mês', true],
    ['+10 servidores num acesso só', true],
    ['Em atualização? Troca de servidor na hora', true],
    ['Atualização todo dia', true],
    ['Lançamentos mais rápidos', true],
    ['+50.000 conteúdos', true],
    ['Mais estável, organizado e com mais suporte', true],
  ];
  const basico = [
    ['R$ 10,00 por mês (normal R$ 30,00)', true],
    ['3 telas no mesmo login', true],
    ['1 servidor', null],
    ['Em atualização? É preciso esperar terminar', false],
    ['Lançamentos podem demorar um pouco a subir', false],
  ];
  const linha = (lista) => (
    <ul>
      {lista.map(([t, ok]) => (
        <li key={t} className={ok === true ? 'ok' : ok === false ? 'nao' : 'neutro'}>
          <i aria-hidden="true" />
          {t}
        </li>
      ))}
    </ul>
  );
  return (
    <section className="comparar" id="comparar">
      <Head label="Compare" title="Compare e escolha.">
        O Next Play é o básico que funciona. O Blacke Premium é a experiência completa.
      </Head>

      <div className="comparar-grade">
        <article className="comparar-card topo">
          <span className="selo">Recomendado</span>
          <p className="comparar-tipo">Completo</p>
          <h3>Blacke Premium</h3>
          {linha(premium)}
          <a className="btn btn-brand btn-full" href="#plano" data-linha="premium">
            Ver planos Premium
          </a>
        </article>

        <article className="comparar-card">
          <p className="comparar-tipo">Básico</p>
          <h3>Next Play</h3>
          {linha(basico)}
          <a className="btn btn-quiet btn-full" href="#plano" data-linha="basico">
            Ver planos Next Play
          </a>
        </article>
      </div>
    </section>
  );
}

function Plano({ linha, setLinha }) {
  const L = LINHAS[linha];
  const itens = L.itens || ITENS;
  const secao = useRef(null);
  // dois selos lado a lado no topo do cartão: se não couberem (letra maior
  // no navegador, cartão estreito), diminui o conjunto até caber
  useLayoutEffect(() => {
    const ajusta = () => {
      secao.current.querySelectorAll('.plano-card .selos').forEach((el) => {
        el.style.transform = '';
        const filhos = [...el.children];
        // no celular os selos quebram em duas linhas, grandes; não encolhe
        if (filhos.length < 2 || getComputedStyle(el).flexWrap === 'wrap') return;
        const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
        const total = filhos.reduce((a, f) => a + f.offsetWidth, 0) + gap * (filhos.length - 1);
        const cabe = el.parentElement.clientWidth - 12;
        if (total > cabe) el.style.transform = 'scale(' + (cabe / total).toFixed(3) + ')';
      });
    };
    ajusta();
    window.addEventListener('resize', ajusta);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(ajusta);
    return () => window.removeEventListener('resize', ajusta);
  }, [linha]);
  return (
    <section className="plano" id="plano" ref={secao}>
      <Head label="Assinatura" title="Escolha o seu plano.">
        Teste grátis de 4 horas antes de decidir. Liberação na hora após o pagamento.
      </Head>

      <div className="abas" role="tablist" aria-label="Linha de planos">
        {Object.entries(LINHAS).map(([k, v]) => (
          <button
            key={k}
            type="button"
            role="tab"
            aria-selected={linha === k}
            className={'aba' + (linha === k ? ' ativa' : '')}
            onClick={() => setLinha(k)}
          >
            {v.nome}
            <small>{k === 'premium' ? 'a partir de R$ 25' : 'a partir de R$ 10'}</small>
          </button>
        ))}
      </div>

      <div className="planos" style={{ '--n': Math.min(L.planos.length, 4) }}>
        {L.planos.map((p) => (
          <article
            className={'plano-card' + (p.destaque ? ' destaque' : '') + (p.extra ? ' extra' : '')}
            key={linha + p.nome}
          >
            {NATAL && p.destaque ? <Laco /> : null}
            <div className="selos">
              {p.destaque ? <span className="selo">Mais escolhido</span> : null}
              {p.extra ? <span className="selo selo-extra">+2 servidores</span> : null}
              {NATAL && p.nome === (linha === 'premium' ? 'Semestral' : 'Anual') ? (
                <span className="selo selo-natal">🎁 Ideal para presentear</span>
              ) : null}
              {L.cheioMes && p.meses ? (
                <span className="selo selo-economia">
                  Economize R$ {reais(L.cheioMes * p.meses - parseFloat(p.preco.replace(',', '.')))}
                </span>
              ) : null}
            </div>

            <span className="plano-nome">{p.nome}</span>
            {/* a linha "de R$ X por" ocupa o mesmo espaço em todos os cartões,
                assim o preço fica na mesma altura lado a lado */}
            {L.cheioMes && p.meses ? (
              <p className="de-preco">
                de <s>R$ {reais(L.cheioMes * p.meses)}</s> por
              </p>
            ) : L.planos.some((q) => q.meses) ? (
              <p className="de-preco de-preco-vazio" aria-hidden="true">&nbsp;</p>
            ) : null}
            <p className="amount">
              <small>R$</small>
              {p.preco.split(',')[0]}
              <em>,{p.preco.split(',')[1]}</em>
            </p>
            <p className="period">{p.periodo}</p>

            <ul className="plano-itens">
              {(p.itens || itens).map((item) => (
                <li key={item}>
                  <i aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>

            <a
              className="btn btn-brand btn-full"
              href={zapPlano(p, L)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Assinar
            </a>
          </article>
        ))}
      </div>

      <div className="selo-pix" role="note" aria-label="Formas de pagamento: Pix e cartão de crédito">
        <div className="selo-pix-item">
          <svg className="selo-pix-icone" viewBox="0 0 48 48" aria-hidden="true">
            <g fill="currentColor">
              <rect x="15.5" y="1.5" width="17" height="17" rx="3.5" transform="rotate(45 24 10)" />
              <rect x="29.5" y="15.5" width="17" height="17" rx="3.5" transform="rotate(45 38 24)" />
              <rect x="15.5" y="29.5" width="17" height="17" rx="3.5" transform="rotate(45 24 38)" />
              <rect x="1.5" y="15.5" width="17" height="17" rx="3.5" transform="rotate(45 10 24)" />
            </g>
          </svg>
          <span>Pix</span>
        </div>
        <div className="selo-pix-item">
          <svg className="selo-pix-icone selo-cartao-icone" viewBox="0 0 48 48" aria-hidden="true">
            <rect x="3" y="10" width="42" height="28" rx="4" fill="none" stroke="currentColor" strokeWidth="3.5" />
            <rect x="3" y="17" width="42" height="5" fill="currentColor" />
            <rect x="9" y="28" width="12" height="4" rx="1" fill="currentColor" />
          </svg>
          <span>Cartão de crédito</span>
        </div>
      </div>

      <p className="fine wide">
        {linha === 'premium'
          ? 'Blacke Premium: 10 servidores no Mensal de R$ 25 e 12 no de R$ 30. Se um entra em atualização, o acesso é movido para outro.'
          : 'Next Play: preço normal de R$ 30,00 por mês. Aqui sai por bem menos, com 1 servidor e 3 telas no mesmo login.'}
      </p>
    </section>
  );
}

function Clientes() {
  const trilho = React.useRef(null);
  const anda = (dir) => {
    const el = trilho.current;
    if (!el) return;
    const item = el.querySelector('li');
    const passo = item ? item.getBoundingClientRect().width + 14 : 300;
    el.scrollBy({ left: dir * passo * 2, behavior: 'smooth' });
  };
  return (
    <section className="clientes" id="clientes">
      <Head label="Clientes" title="Quem já assina." />
      <div className="provas-wrap">
        <button type="button" className="provas-seta esq" aria-label="Anteriores" onClick={() => anda(-1)}>‹</button>
        <ul className="provas" ref={trilho}>
          {PROVAS.map(([slug, alt]) => (
            <li key={slug}>
              <img
                src={asset('images/' + slug + '.webp')}
                alt={alt}
                width="540"
                height="986"
                loading="lazy"
                decoding="async"
              />
            </li>
          ))}
        </ul>
        <button type="button" className="provas-seta dir" aria-label="Próximos" onClick={() => anda(1)}>›</button>
      </div>
      <p className="fine">Conversas reais com clientes. Nomes, fotos e dados de pagamento foram escondidos.</p>
    </section>
  );
}

/* Canal de novidades no WhatsApp e grupo de clientes no Telegram */
function Canais() {
  return (
    <section className="canais" id="canais">
      <Head label="Comunidade" title="Fique por dentro.">
        Acompanhe as novidades da DezPratas e, se já é cliente, entre no nosso grupo.
      </Head>
      <div className="canais-grade">
        <a className="canal-card zap" href={CANAL_WHATSAPP} target="_blank" rel="noopener noreferrer">
          <span className="canal-icone" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.4-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.42.25-.7.25-1.29.18-1.41-.08-.13-.28-.2-.57-.35M12 21.75a9.75 9.75 0 0 1-4.97-1.36l-.36-.21-3.7.97.99-3.6-.23-.37A9.75 9.75 0 1 1 12 21.75M20.52 3.48A11.96 11.96 0 0 0 12 0C5.39 0 .01 5.38 0 12c0 2.12.55 4.18 1.6 6L0 24l6.14-1.61A12 12 0 0 0 12 23.88C18.62 23.88 24 18.5 24 11.88c0-3.2-1.25-6.21-3.48-8.4" /></svg>
          </span>
          <span className="canal-tipo">Canal no WhatsApp</span>
          <strong>DEZ&#123;NOVIDADES&#125;</strong>
          <span className="canal-texto">Novidades e avisos da DezPratas, direto no seu WhatsApp.</span>
          <span className="btn btn-sm canal-btn">Seguir canal</span>
        </a>
        <a className="canal-card tg" href={GRUPO_TELEGRAM} target="_blank" rel="noopener noreferrer">
          <span className="canal-icone" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24Zm5.89 8.16-1.97 9.28c-.15.66-.54.82-1.09.51l-3-2.21-1.45 1.39c-.16.16-.29.29-.6.29l.21-3.06 5.57-5.03c.24-.21-.05-.33-.37-.12l-6.89 4.34-2.97-.93c-.65-.2-.66-.65.14-.96l11.6-4.47c.54-.2 1.01.13.82.97Z" /></svg>
          </span>
          <span className="canal-tipo">Grupo no Telegram</span>
          <strong>Grupo de clientes</strong>
          <span className="canal-texto">Espaço para quem já assina mandar mensagem e falar com a gente.</span>
          <span className="btn btn-sm canal-btn">Entrar no grupo</span>
        </a>
      </div>
    </section>
  );
}

function AcervoArt({ kind }) {
  const base = {
    viewBox: '0 0 48 36',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.6,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
  };
  if (kind === 'infantil')
    return (
      <svg {...base}>
        <path d="M17 3.5a8.5 8.5 0 0 1 11 11.5c-1.6 2.9-4 4.6-5.6 5.6" />
        <ellipse cx="21" cy="12" rx="8.5" ry="9.5" />
        <path d="m21 21.5 2 2.5h-4z" />
        <path d="M21 24c0 3.5 5 3 5 6.5" />
        <path d="M33 23.5a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11z" />
      </svg>
    );
  if (kind === 'cinema')
    return (
      <svg {...base}>
        <rect x="6" y="13" width="36" height="19" rx="1.6" />
        <path d="M6 13 10 5l34 2-2 6" />
        <path d="m16 6.2 3 6.4M26 7.4l3 6.4M36 8.6l3 6.4" />
      </svg>
    );
  if (kind === 'serie')
    return (
      <svg {...base}>
        <rect x="12" y="4" width="30" height="20" rx="2" />
        <path d="M8 8v20a2 2 0 0 0 2 2h26" />
        <path d="m23 10 8 4-8 4z" />
      </svg>
    );
  if (kind === 'bola')
    return (
      <svg {...base}>
        <circle cx="24" cy="18" r="13" />
        <path d="m24 10 6.5 4.7-2.5 7.6h-8l-2.5-7.6z" />
        <path d="M24 5v5M11.5 14.5l5 .2M36.5 14.5l-5 .2M16 30l4-7.7M32 30l-4-7.7" />
      </svg>
    );
  if (kind === 'antena')
    return (
      <svg {...base}>
        <rect x="8" y="16" width="32" height="16" rx="2" />
        <path d="m19 15-5-9M29 15l5-9" />
        <path d="M15 24h12" />
        <path d="M33 24h.01" />
      </svg>
    );
  return (
    <svg {...base}>
      <rect x="11" y="16" width="26" height="15" rx="2" />
      <path d="M17 16v-4a7 7 0 0 1 14 0v4" />
      <path d="M24 22v3" />
    </svg>
  );
}

function Acervo() {
  return (
    <section className="acervo" id="acervo">
      <Head label="Para a família" title="Tem pra casa toda.">
        52.143 filmes, séries e canais ao vivo no mesmo login.
      </Head>

      <div className="devices">
        {ACERVO.map(([kind, name, detail]) => (
          <article className="device" key={name}>
            <AcervoArt kind={kind} />
            <strong>{name}</strong>
            <small>{detail}</small>
          </article>
        ))}
      </div>

      <p className="fine wide">
        Essa lista é só um recorte. O catálogo completo é maior do que isso e
        muda com o tempo.
      </p>
    </section>
  );
}

function Dispositivos() {
  return (
    <section className="dispositivos" id="dispositivos">
      <Head label="Dispositivos" title="Funciona na sua tela.">
        Dispositivos com opções de aplicativos IPTV.
      </Head>

      <div className="devices">
        {DISPOSITIVOS.map(([kind, name, detail]) => (
          <article className="device" key={name}>
            <DeviceArt kind={kind} />
            <strong>{name}</strong>
            <small>{detail}</small>
          </article>
        ))}
      </div>

      <p className="fine wide">
        A compatibilidade com a DezPratas deve ser confirmada antes da assinatura.
        Depende do modelo, do aplicativo e do formato de acesso. Alguns
        aplicativos podem cobrar licença própria.
      </p>
    </section>
  );
}

function Contato() {
  const canais = [
    {
      chave: 'whatsapp',
      nome: 'WhatsApp',
      detalhe: '(92) 99240-8326',
      href: WHATSAPP_SUPORTE,
      externo: true,
      icone: (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.174.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.496.099-.198.05-.372-.025-.521-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.693.626.712.226 1.36.194 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347M12.004 21.75h-.004a9.75 9.75 0 0 1-4.97-1.36l-.357-.212-3.697.97.987-3.604-.233-.37A9.75 9.75 0 1 1 12.004 21.75M20.52 3.48A11.96 11.96 0 0 0 12.004 0C5.39 0 .008 5.38.005 12c0 2.115.552 4.18 1.6 6L0 24l6.14-1.61a12 12 0 0 0 5.86 1.49h.005C18.62 23.88 24 18.5 24 11.88a11.9 11.9 0 0 0-3.48-8.4" />
        </svg>
      ),
    },
    {
      chave: 'telegram',
      nome: 'Telegram',
      detalhe: '@DezPratas',
      href: TELEGRAM,
      externo: true,
      icone: (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24Zm5.89 8.16-1.97 9.28c-.15.66-.54.82-1.09.51l-3-2.21-1.45 1.39c-.16.16-.29.29-.6.29l.21-3.06 5.57-5.03c.24-.21-.05-.33-.37-.12l-6.89 4.34-2.97-.93c-.65-.2-.66-.65.14-.96l11.6-4.47c.54-.2 1.01.13.82.97Z" />
        </svg>
      ),
    },
    {
      chave: 'email',
      nome: 'E-mail',
      detalhe: EMAIL,
      href: 'mailto:' + EMAIL,
      externo: false,
      icone: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
          <path d="m3.5 7 8.5 6 8.5-6" />
        </svg>
      ),
    },
  ];

  return (
    <footer className="contato" id="contato">
      {NATAL ? <Pisca className="pisca-secao" /> : null}
      <div className="contato-inner">
        <p className="tag">
          <i aria-hidden="true" />
          Central de suporte
        </p>
        <h2>Fale com a gente.</h2>
        <p className="lead">
          Suporte e contratação pelo WhatsApp, pelo Telegram ou por e‑mail.
        </p>
      </div>

      <div className="contato-links">
        {canais.map((c) => (
          <a
            className={'canal canal-' + c.chave}
            key={c.chave}
            href={c.href}
            aria-label={c.nome + ': ' + c.detalhe}
            {...(c.externo
              ? { target: '_blank', rel: 'noopener noreferrer' }
              : {})}
          >
            <i aria-hidden="true">{c.icone}</i>
          </a>
        ))}
      </div>

      {NATAL ? (
        <p className="boas-festas">
          <span aria-hidden="true">🎄</span> Feliz Natal e boas festas, de toda a equipe DezPratas
        </p>
      ) : null}
      <p className="signature" aria-hidden="true">
        <span className="dez">Dez</span>Pratas
      </p>
    </footer>
  );
}

/* Barra fixa no celular: aparece quando os botões do começo saem da tela */
function BarraCel() {
  return (
    <div className="barra-cel" aria-label="Assinar">
      <a className="btn btn-quiet" href={WHATSAPP_TESTE} target="_blank" rel="noopener noreferrer">
        Testar grátis
      </a>
      <a className="btn btn-brand" href={WHATSAPP_PLANO} target="_blank" rel="noopener noreferrer">
        Assinar agora
      </a>
    </div>
  );
}

/* Contato flutuante: o WhatsApp fica sempre à vista, sem precisar rolar */
function Flutuante() {
  return (
    <div className="flutuante">
      <a
        className="fab fab-email"
        href={'mailto:' + EMAIL}
        aria-label={'E-mail: ' + EMAIL}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
          <path d="m3.5 7 8.5 6 8.5-6" />
        </svg>
      </a>

      <a
        className="fab fab-telegram"
        href={TELEGRAM}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Telegram"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24Zm5.89 8.16-1.97 9.28c-.15.66-.54.82-1.09.51l-3-2.21-1.45 1.39c-.16.16-.29.29-.6.29l.21-3.06 5.57-5.03c.24-.21-.05-.33-.37-.12l-6.89 4.34-2.97-.93c-.65-.2-.66-.65.14-.96l11.6-4.47c.54-.2 1.01.13.82.97Z" />
        </svg>
      </a>

      <a
        className="fab fab-whatsapp"
        href={WHATSAPP_PLANO}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar no WhatsApp"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.174.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.496.099-.198.05-.372-.025-.521-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.693.626.712.226 1.36.194 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347M12.004 21.75h-.004a9.75 9.75 0 0 1-4.97-1.36l-.357-.212-3.697.97.987-3.604-.233-.37A9.75 9.75 0 1 1 12.004 21.75M20.52 3.48A11.96 11.96 0 0 0 12.004 0C5.39 0 .008 5.38.005 12c0 2.115.552 4.18 1.6 6L0 24l6.14-1.61a12 12 0 0 0 5.86 1.49h.005C18.62 23.88 24 18.5 24 11.88a11.9 11.9 0 0 0-3.48-8.4" />
        </svg>
        <b>WhatsApp</b>
      </a>
    </div>
  );
}

function App() {
  const root = useRef(null);
  const [linha, setLinha] = useState('premium');

  // botoes "Ver planos Premium / Next Play" abrem a aba certa
  const escolheLinha = (e) => {
    const a = e.target.closest && e.target.closest('[data-linha]');
    if (a) setLinha(a.getAttribute('data-linha'));
    contaClique(e);
  };

  // conta os cliques que levam ao WhatsApp, Telegram ou e-mail, com o nome
  // do botão e, nos cartões de plano, qual plano foi. Aparece na aba
  // Analytics da Vercel (eventos "Clique WhatsApp", "Clique Telegram"...).
  const contaClique = (e) => {
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    const href = a.getAttribute('href') || '';
    const canal = href.includes('whatsapp.com/channel')
      ? 'Canal WhatsApp'
      : href.includes('wa.me')
      ? 'WhatsApp'
      : href.includes('t.me')
        ? 'Telegram'
        : href.startsWith('mailto:')
          ? 'E-mail'
          : null;
    if (!canal) return;
    const card = a.closest('.plano-card');
    const secao = a.closest('section, header, footer, .natal-faixa, .flutuante, .barra-cel');
    const dados = {
      botao: (a.textContent || a.getAttribute('aria-label') || '').trim().slice(0, 60) || canal,
      lugar: secao ? secao.id || secao.className.split(' ')[0] : 'pagina',
    };
    if (card) {
      dados.plano =
        (card.querySelector('.plano-nome')?.textContent || '') +
        ' ' +
        (linha === 'premium' ? 'Blacke Premium' : 'Next Play');
    }
    try {
      track('Clique ' + canal, dados);
    } catch (err) {
      /* sem analytics ligado, segue normal */
    }
  };

  useLayoutEffect(() => {
    const bar = root.current.querySelector('.topbar');
    const onScroll = () => bar.classList.toggle('stuck', window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    // some com o grupo flutuante quando a central de suporte aparece,
    // senão os mesmos três ícones ficam duplicados na tela
    let pararObservador = () => {};
    const contato = root.current.querySelector('.contato');
    const flutuante = root.current.querySelector('.flutuante');
    if (contato && flutuante && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        ([e]) => flutuante.classList.toggle('escondido', e.isIntersecting),
        { threshold: 0.2 }
      );
      io.observe(contato);
      // barra do celular: só depois que os botões do começo somem
      // e some de novo quando chega no rodapé
      const barra = root.current.querySelector('.barra-cel');
      const acoes = root.current.querySelector('.stage-actions');
      let passou = false, noRodape = false;
      const atualiza = () => barra && barra.classList.toggle('ativa', passou && !noRodape);
      const io2 = new IntersectionObserver(([e]) => {
        passou = !e.isIntersecting && e.boundingClientRect.top < 0;
        atualiza();
      });
      const io3 = new IntersectionObserver(([e]) => { noRodape = e.isIntersecting; atualiza(); }, { threshold: 0.05 });
      if (acoes) io2.observe(acoes);
      io3.observe(contato);
      // seções fora da tela: pausa as animações (e o vídeo) para a
      // rolagem ficar leve; voltam a rodar quando aparecem de novo
      const io4 = new IntersectionObserver(
        (lista) => lista.forEach((e) => {
          e.target.classList.toggle('fora-da-tela', !e.isIntersecting);
          const v = e.target.querySelector('video');
          if (v) {
            if (e.isIntersecting) v.play().catch(() => {});
            else v.pause();
          }
        }),
        { rootMargin: '200px 0px' }
      );
      root.current
        .querySelectorAll('main > section, .contato, .natal-faixa')
        .forEach((s) => io4.observe(s));
      pararObservador = () => { io.disconnect(); io2.disconnect(); io3.disconnect(); io4.disconnect(); };
    }

    // navegador dentro do Instagram/TikTok costuma aumentar a letra:
    // quando algo não cabe, a faixa, o cabeçalho e os cartões do começo
    // trocam para uma versão mais compacta (ou um cartão embaixo do outro)
    const encaixa = () => {
      const r = root.current;
      if (!r) return;
      const vaza = (el) => el && el.scrollWidth > el.clientWidth + 1;
      const faixa = r.querySelector('.natal-faixa');
      if (faixa) {
        faixa.classList.remove('apertada', 'apertada-2');
        if (vaza(faixa) || vaza(faixa.querySelector('p'))) faixa.classList.add('apertada');
        if (vaza(faixa) || vaza(faixa.querySelector('p'))) faixa.classList.add('apertada-2');
      }
      const topo = r.querySelector('.topbar');
      if (topo) {
        topo.classList.remove('apertado');
        const btn = topo.querySelector('.btn');
        if (vaza(topo) || (btn && btn.getBoundingClientRect().height > 60)) topo.classList.add('apertado');
      }
      const planos = r.querySelector('.stage-planos');
      if (planos) {
        planos.classList.remove('compacta', 'empilha');
        const cards = [...planos.querySelectorAll('.stage-plano')];
        const naoCabe = () =>
          vaza(planos) || cards.some((c) => c.getBoundingClientRect().right > document.documentElement.clientWidth + 1);
        if (naoCabe()) planos.classList.add('compacta');
        if (naoCabe()) planos.classList.add('empilha');
      }
    };
    encaixa();
    window.addEventListener('resize', encaixa);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(encaixa);

    // os titulos sao redimensionados para caber numa linha so.
    // o scrollWidth nao serve aqui: quando o texto cabe ele e igual ao
    // clientWidth e nao da para saber o quanto ainda sobra. Um Range
    // mede a largura real do texto, entao da para encolher e crescer.
    const larguraTexto = (el) => {
      const r = document.createRange();
      r.selectNodeContents(el);
      // com zoom no CSS (computador) o Range volta em pixels de tela e o
      // clientWidth em pixels do CSS: divide pela escala do próprio título
      const escala = el.offsetWidth ? el.getBoundingClientRect().width / el.offsetWidth : 1;
      return r.getBoundingClientRect().width / (escala || 1);
    };
    const h1 = root.current.querySelector('h1');
    const h2s = [...root.current.querySelectorAll('h2')];
    const vaos = h1 ? [...h1.querySelectorAll('span')] : [];
    const partesDe = (el) => (el === h1 && vaos.length ? vaos : [el]);

    // Aplicar o tamanho calculado numa passada so nao basta: em navegador
    // embutido (Instagram, Facebook) o WebView do Android aplica a escala
    // de fonte do sistema por cima do que a pagina pede, entao o texto
    // renderiza maior do que foi medido e estoura. Por isso aqui o tamanho
    // e aplicado, medido de novo e corrigido ate caber de verdade.
    const MIN = 16;
    const ajustaUm = (el, teto, podeCrescer) => {
      el.style.fontSize = '';
      const cssPx = parseFloat(getComputedStyle(el).fontSize);
      const limite = podeCrescer ? teto : Math.min(teto, cssPx);
      let px = Math.min(limite, cssPx);
      el.style.fontSize = px + 'px';
      for (let i = 0; i < 6; i += 1) {
        const cabe = el.clientWidth - 1;
        const precisa = Math.max(...partesDe(el).map(larguraTexto));
        if (cabe <= 0 || !precisa) return px;
        const alvo = Math.min(limite, Math.max(MIN, Math.floor((px * cabe) / precisa)));
        if (alvo === px) return px;
        px = alvo;
        el.style.fontSize = px + 'px';
      }
      return px;
    };
    const transborda = (el) => larguraTexto(el) > el.clientWidth + 1;
    const ajustaTitulos = () => {
      // o titulo principal encosta nas duas pontas: encolhe e cresce
      if (h1) ajustaUm(h1, 120, true);
      // os h2 recebem todos o mesmo tamanho, o do mais comprido, senao
      // cada secao fica com um titulo de tamanho diferente
      if (h2s.length) {
        let px = Math.min(...h2s.map((el) => ajustaUm(el, 999, false)));
        for (let i = 0; i < 6; i += 1) {
          h2s.forEach((el) => {
            el.style.fontSize = px + 'px';
          });
          if (px <= MIN || !h2s.some(transborda)) break;
          px = Math.max(MIN, px - 1);
        }
      }
    };

    // o ajuste roda de novo a cada motivo que possa mudar a largura ou o
    // tamanho da fonte: carregamento, giro da tela, barra do navegador
    document.documentElement.classList.add('js-fit');
    let pedido = 0;
    const reajusta = () => {
      cancelAnimationFrame(pedido);
      pedido = requestAnimationFrame(ajustaTitulos);
    };
    reajusta();
    const relogios = [120, 400, 1200, 3000].map((ms) => setTimeout(reajusta, ms));
    window.addEventListener('resize', reajusta);
    window.addEventListener('orientationchange', reajusta);
    window.addEventListener('load', reajusta);
    const vv = window.visualViewport;
    if (vv) vv.addEventListener('resize', reajusta);
    let ro = null;
    if (window.ResizeObserver) {
      ro = new ResizeObserver(reajusta);
      if (h1) ro.observe(h1);
      if (h2s[0]) ro.observe(h2s[0]);
    }
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(reajusta).catch(() => {});
    }

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', encaixa);
      window.removeEventListener('resize', reajusta);
      window.removeEventListener('orientationchange', reajusta);
      window.removeEventListener('load', reajusta);
      if (vv) vv.removeEventListener('resize', reajusta);
      if (ro) ro.disconnect();
      relogios.forEach(clearTimeout);
      cancelAnimationFrame(pedido);
      pararObservador();
    };
  }, []);

  return (
    <div className={'page' + (NATAL ? ' natal' : '')} ref={root} onClick={escolheLinha}>
      {NATAL ? <Neve /> : null}
      {NATAL ? <FaixaNatal /> : null}
      {ANO_NOVO ? <FaixaAnoNovo /> : null}
      <Topbar />
      <main>
        <Stage />
        <Ticker />
        <VideoBanner />
        <Premium />
        <Comparar />
        <Catalogo />
        <Acervo />
        {NATAL ? <FimDeAno /> : null}
        <Plano linha={linha} setLinha={setLinha} />
        <Passos />
        <Clientes />
        <Canais />
        <Dispositivos />
        <Duvidas />
      </main>
      <Contato />
      <Flutuante />
      <BarraCel />
      <Analytics />
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
