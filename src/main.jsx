import React, { useLayoutEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

/* ==================================================================
   DezConto IPTV
   Todas as informações comerciais abaixo vêm do site anterior.
   Nada de preço, catálogo ou compatibilidade foi criado aqui.
================================================================== */

const WHATSAPP_PLANO =
  'https://wa.me/5592981083928?text=Ol%C3%A1!%20Tenho%20interesse%20no%20plano%20mensal%20da%20DezConto%20IPTV%20de%20R%24%2010%2C00.%20Gostaria%20de%20saber%20como%20contratar.';
const WHATSAPP_SUPORTE = 'https://wa.me/5592981083928';
const TELEGRAM = 'https://t.me/hubblacke';

const VIDEO = 'videos/vitrine.mp4';
const VIDEO_POSTER = 'images/vitrine.jpg';
const SHOT_NOTEBOOK = 'images/vitrine-b.jpg';
const SHOT_CELULAR = 'images/vitrine-c.jpg';

const CATALOGO = [
  [42744, 'Filmes', 'Lançamentos e clássicos'],
  [6914, 'Séries', 'Temporadas completas'],
  [2485, 'Canais ao vivo', 'Esporte, notícias e canais abertos'],
];

const TICKER = [
  '42.744 filmes',
  '6.914 séries',
  '2.485 canais ao vivo',
  'HD, Full HD e 4K',
  '2 telas • 1 login',
  'TV, celular e computador',
  'Teste grátis',
];

const CHIPS = [
  ['R$ 10,00', 'por mês'],
  ['2 telas', '1 login'],
  ['4K', 'HD e Full HD'],
];

const POSTERS = [
  ['peaky-blinders', 'Peaky Blinders'],
  ['breaking-bad', 'Breaking Bad'],
  ['the-mentalist', 'The Mentalist'],
  ['supernatural', 'Supernatural'],
  ['homem-aranha', 'Homem-Aranha'],
  ['john-wick-2', 'John Wick 2'],
  ['panico-6', 'Pânico 6'],
  ['the-purge', 'The Purge'],
  ['black-phone', 'Black Phone'],
  ['a-hora-do-mal', 'A Hora do Mal'],
];

const PLANO = [
  '42.744 filmes',
  '6.914 séries',
  '2.485 canais ao vivo',
  'HD, Full HD e 4K',
  '2 telas • 1 login',
  'TV, celular e computador',
  'Teste grátis',
];

const DISPOSITIVOS = [
  ['Smart TVs', 'Samsung (Tizen) e LG (webOS)'],
  ['Android TV / Google TV', 'Modelos compatíveis de TCL, Sony e Philips'],
  ['TV Box e Fire TV', 'Conforme o sistema e o aplicativo disponível'],
  ['Celulares e tablets', 'Android, iPhone e iPad'],
  ['Computadores', 'Windows, macOS e Linux'],
  ['Apple TV', 'Aplicativos compatíveis na App Store'],
];

const VOZES = [
  [
    'Mariana Costa',
    'Quero chegar em casa, escolher uma série e relaxar sem ficar procurando em vários aplicativos.',
  ],
  [
    'Lucas Almeida',
    'Pra mim, o ideal é ter filmes e programação ao vivo reunidos em um só lugar.',
  ],
  [
    'Rafael Martins',
    'Um plano de 10 reais por mês chama a atenção. Prefiro uma assinatura simples, com preço claro.',
  ],
];

const asset = (p) => import.meta.env.BASE_URL + p;
const ptBR = new Intl.NumberFormat('pt-BR');

/* ------------------------------------------------------------------ */

function Topbar() {
  return (
    <header className="topbar">
      <a className="wordmark" href="#inicio">
        DezConto<span>IPTV</span>
      </a>
      <nav>
        <a href="#catalogo">Catálogo</a>
        <a href="#plano">Plano</a>
        <a href="#dispositivos">Dispositivos</a>
        <a href="#contato">Contato</a>
      </nav>
      <a className="btn btn-brand btn-sm" href="#plano">
        Conhecer plano
      </a>
    </header>
  );
}

function Stage() {
  const video = useRef(null);

  // Navegadores móveis às vezes exigem uma chamada explícita.
  // Bloqueou? A imagem de espera continua no lugar.
  useLayoutEffect(() => {
    const el = video.current;
    if (!el) return;
    const started = el.play();
    if (started && typeof started.catch === 'function') started.catch(() => {});
  }, []);

  return (
    <section className="stage" id="inicio">
      <div className="stage-aura" aria-hidden="true" />

      <div className="stage-grid">
        <div className="stage-copy">
          <p className="tag">
            <i aria-hidden="true" />
            Hub de entretenimento IPTV
          </p>

          <h1>
            <span>Todo o seu</span>
            <span>entretenimento</span>
            <span className="accent">em qualquer tela.</span>
          </h1>

          <p className="lead">
            Filmes, séries e canais ao vivo reunidos num único aplicativo, para
            assistir na TV, no celular ou no computador.
          </p>

          <div className="actions">
            <a className="btn btn-brand btn-lg" href="#plano">
              Conhecer plano
            </a>
            <a
              className="btn btn-quiet btn-lg"
              href={WHATSAPP_PLANO}
              target="_blank"
              rel="noopener noreferrer"
            >
              Falar no WhatsApp
            </a>
          </div>

          <ul className="chips">
            {CHIPS.map(([v, l]) => (
              <li key={v}>
                <strong>{v}</strong>
                <small>{l}</small>
              </li>
            ))}
          </ul>
        </div>

        <div className="stage-rig">
          <div className="rig">
            <span className="rig-pool" aria-hidden="true" />

            {/* Televisão: moldura, pé e base */}
            <div className="tv">
              <div className="tv-set">
                <div className="panel">
                  <img
                    className="rig-still"
                    src={asset(VIDEO_POSTER)}
                    alt=""
                    aria-hidden="true"
                    onError={(e) => {
                      e.currentTarget.hidden = true;
                    }}
                  />
                  <video
                    ref={video}
                    className="rig-video"
                    src={asset(VIDEO)}
                    poster={asset(VIDEO_POSTER)}
                    autoPlay
                    muted
                    loop
                    playsInline
                    disablePictureInPicture
                    preload="auto"
                    tabIndex={-1}
                    aria-hidden="true"
                    onPlaying={(e) => e.currentTarget.classList.add('on')}
                    onError={(e) => e.currentTarget.classList.remove('on')}
                  />
                  <span className="glare" aria-hidden="true" />
                </div>
              </div>
              <span className="tv-neck" aria-hidden="true" />
              <span className="tv-foot" aria-hidden="true" />
              <span className="rig-label">TV</span>
            </div>

            {/* Notebook: tampa e base trapezoidal */}
            <div className="laptop">
              <div className="lap-lid">
                <div className="panel">
                  <img
                    src={asset(SHOT_NOTEBOOK)}
                    alt=""
                    aria-hidden="true"
                    onError={(e) => {
                      e.currentTarget.hidden = true;
                    }}
                  />
                  <span className="glare" aria-hidden="true" />
                </div>
              </div>
              <span className="lap-deck" aria-hidden="true" />
              <span className="rig-label">Computador</span>
            </div>

            {/* Celular deitado: moldura grossa, câmera e botões laterais */}
            <div className="phone">
              <span className="phone-keys" aria-hidden="true" />
              <div className="phone-body">
                <span className="phone-cam" aria-hidden="true" />
                <div className="panel">
                  <img
                    src={asset(SHOT_CELULAR)}
                    alt=""
                    aria-hidden="true"
                    onError={(e) => {
                      e.currentTarget.hidden = true;
                    }}
                  />
                  <span className="glare" aria-hidden="true" />
                </div>
              </div>
              <span className="rig-label">Celular</span>
            </div>
          </div>
        </div>
      </div>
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

function Head({ index, label, title, children }) {
  return (
    <div className="head">
      <p className="tag">
        <b>{index}</b>
        {label}
      </p>
      <h2>{title}</h2>
      {children ? <p>{children}</p> : null}
    </div>
  );
}

function Catalogo() {
  const cols = [POSTERS.slice(0, 4), POSTERS.slice(4, 7), POSTERS.slice(7)];
  return (
    <section className="catalogo" id="catalogo">
      <div className="catalogo-grid">
        <div className="catalogo-copy">
          <Head index="01" label="Catálogo" title="O acervo inteiro, sem trocar de aplicativo.">
            Filmes, séries e programação ao vivo organizados no mesmo lugar, com
            qualidade de imagem até 4K.
          </Head>

          <ol className="counts">
            {CATALOGO.map(([n, label, detail]) => (
              <li key={label}>
                <strong>{ptBR.format(n)}</strong>
                <div>
                  <span>{label}</span>
                  <small>{detail}</small>
                </div>
              </li>
            ))}
          </ol>

          <p className="fine">Catálogo sujeito a atualização.</p>
        </div>

        <div className="columns" aria-hidden="true">
          {cols.map((col, i) => (
            <div className="column" key={i}>
              <div className={'column-track speed-' + i}>
                {[...col, ...col, ...col, ...col].map(([slug, title], k) => (
                  <figure key={slug + k}>
                    <img
                      src={asset('images/' + slug + '.jpg')}
                      alt=""
                      onError={(e) => {
                        e.currentTarget.hidden = true;
                      }}
                    />
                    <figcaption>{title}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Plano() {
  return (
    <section className="plano" id="plano">
      <Head index="02" label="Assinatura" title="Um plano. Um preço. Sem letra miúda.">
        Mensal, com teste grátis antes de decidir.
      </Head>

      <article className="ticket">
        <div className="ticket-price">
          <span className="ticket-tag">Plano mensal</span>
          <p className="amount">
            <small>R$</small>10<em>,00</em>
          </p>
          <p className="period">30 dias de assinatura</p>
          <a
            className="btn btn-brand btn-lg btn-full"
            href={WHATSAPP_PLANO}
            target="_blank"
            rel="noopener noreferrer"
          >
            Assinar agora
          </a>
          <p className="fine">Contratação pelo WhatsApp.</p>
        </div>

        <ul className="ticket-list">
          {PLANO.map((item) => (
            <li key={item}>
              <i aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </article>
    </section>
  );
}

function Dispositivos() {
  return (
    <section className="dispositivos" id="dispositivos">
      <Head index="03" label="Dispositivos" title="Funciona na tela que você já tem.">
        Dispositivos com opções de aplicativos IPTV.
      </Head>

      <dl className="devices">
        {DISPOSITIVOS.map(([name, detail]) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>{detail}</dd>
          </div>
        ))}
      </dl>

      <p className="fine wide">
        A compatibilidade com a DezConto deve ser confirmada antes da assinatura.
        Depende do modelo, do aplicativo e do formato de acesso. Alguns
        aplicativos podem cobrar licença própria.
      </p>
    </section>
  );
}

function Vozes() {
  return (
    <section className="vozes">
      <Head index="04" label="Experiência" title="O que as pessoas procuram.">
        Exemplos ilustrativos de experiências com a proposta DezConto.
      </Head>

      <div className="voices">
        {VOZES.map(([name, quote]) => (
          <blockquote key={name}>
            <p>{quote}</p>
            <cite>
              {name}
              <small>Perfil ilustrativo</small>
            </cite>
          </blockquote>
        ))}
      </div>
    </section>
  );
}

function Contato() {
  return (
    <footer className="contato" id="contato">
      <div className="contato-inner">
        <p className="tag">
          <b>05</b>
          Contato
        </p>
        <h2>Fale com a gente.</h2>
        <p className="lead">
          Suporte e contratação pelo WhatsApp ou pelo Telegram.
        </p>

        <div className="contato-links">
          <a
            className="btn btn-quiet btn-lg"
            href={WHATSAPP_SUPORTE}
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.174.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.496.099-.198.05-.372-.025-.521-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.693.626.712.226 1.36.194 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347M12.004 21.75h-.004a9.75 9.75 0 0 1-4.97-1.36l-.357-.212-3.697.97.987-3.604-.233-.37A9.75 9.75 0 1 1 12.004 21.75M20.52 3.48A11.96 11.96 0 0 0 12.004 0C5.39 0 .008 5.38.005 12c0 2.115.552 4.18 1.6 6L0 24l6.14-1.61a12 12 0 0 0 5.86 1.49h.005C18.62 23.88 24 18.5 24 11.88a11.9 11.9 0 0 0-3.48-8.4" />
            </svg>
            WhatsApp
          </a>
          <a
            className="btn btn-quiet btn-lg"
            href={TELEGRAM}
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24Zm5.89 8.16-1.97 9.28c-.15.66-.54.82-1.09.51l-3-2.21-1.45 1.39c-.16.16-.29.29-.6.29l.21-3.06 5.57-5.03c.24-.21-.05-.33-.37-.12l-6.89 4.34-2.97-.93c-.65-.2-.66-.65.14-.96l11.6-4.47c.54-.2 1.01.13.82.97Z" />
            </svg>
            Telegram
          </a>
        </div>
      </div>

      <p className="signature" aria-hidden="true">
        DezConto<span>IPTV</span>
      </p>
    </footer>
  );
}

function App() {
  const root = useRef(null);

  useLayoutEffect(() => {
    const bar = root.current.querySelector('.topbar');
    const onScroll = () => bar.classList.toggle('stuck', window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="page" ref={root}>
      <Topbar />
      <main>
        <Stage />
        <Ticker />
        <Catalogo />
        <Plano />
        <Dispositivos />
        <Vozes />
      </main>
      <Contato />
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
