import React, { useLayoutEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

/* ------------------------------------------------------------------
   Dados confirmados no projeto. Preço, números de catálogo,
   dispositivos e links vêm da versão anterior do site.
------------------------------------------------------------------ */

const WHATSAPP_URL =
  'https://wa.me/5592981083928?text=Ol%C3%A1!%20Tenho%20interesse%20no%20plano%20mensal%20da%20BLACKE%20IPTV%20de%20R%24%2010%2C00.%20Gostaria%20de%20saber%20como%20contratar.';
const WHATSAPP_SUPORTE = 'https://wa.me/5592981083928';
const TELEGRAM_URL = 'https://t.me/hubblacke';

const HERO_VIDEO = 'videos/catalogo.mp4';
const HERO_POSTER = 'images/banner-catalogo.jpg';

const STATS = [
  [42744, 'Filmes', 'Lançamentos e clássicos'],
  [6914, 'Séries', 'Temporadas completas'],
  [2485, 'Canais ao vivo', 'Esporte, notícias e abertos'],
];

const POSTERS = [
  ['the-mentalist', 'The Mentalist'],
  ['peaky-blinders', 'Peaky Blinders'],
  ['breaking-bad', 'Breaking Bad'],
  ['homem-aranha', 'Homem-Aranha'],
  ['supernatural', 'Supernatural'],
  ['panico-6', 'Pânico 6'],
  ['the-purge', 'The Purge'],
  ['john-wick-2', 'John Wick 2'],
  ['a-hora-do-mal', 'A Hora do Mal'],
  ['black-phone', 'Black Phone'],
];

const HERO_FACTS = [
  ['R$ 10,00', 'por mês'],
  ['2 telas', '1 login'],
  ['4K', 'HD e Full HD'],
  ['Teste', 'grátis'],
];

const PLAN_BENEFITS = [
  '42.744 filmes',
  '6.914 séries',
  '2.485 canais ao vivo',
  'HD, Full HD e 4K',
  '2 telas • 1 login',
  'TV, celular e computador',
  'Teste grátis',
];

const DEVICES = [
  ['tv', 'Smart TVs', 'Samsung (Tizen), LG (webOS)'],
  ['tv', 'Android TV / Google TV', 'Modelos compatíveis de TCL, Sony e Philips'],
  ['box', 'TV Box e Fire TV', 'Conforme sistema e aplicativo disponível'],
  ['phone', 'Celulares e tablets', 'Android, iPhone e iPad'],
  ['pc', 'Computadores', 'Windows, macOS e Linux'],
  ['box', 'Apple TV', 'Aplicativos compatíveis na App Store'],
];

const QUOTES = [
  [
    'Mariana Costa',
    'MC',
    'Quero chegar em casa, escolher uma série e relaxar sem ficar procurando em vários aplicativos.',
  ],
  [
    'Lucas Almeida',
    'LA',
    'Pra mim, o ideal é ter filmes e programação ao vivo reunidos em um só lugar.',
  ],
  [
    'Rafael Martins',
    'RM',
    'Um plano de 10 reais por mês chama a atenção. Prefiro uma assinatura simples, com preço claro.',
  ],
];

const asset = (path) => import.meta.env.BASE_URL + path;
const ptBR = new Intl.NumberFormat('pt-BR');

/* ------------------------------------------------------------------ */

function SectionHead({ index, label, title, children, id }) {
  return (
    <div className="section-head reveal">
      <p className="eyebrow">
        <span className="section-index">{index}</span>
        {label}
      </p>
      <h2 id={id}>{title}</h2>
      {children ? <p>{children}</p> : null}
    </div>
  );
}

function DeviceIcon({ kind }) {
  const common = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
  };
  if (kind === 'phone')
    return (
      <svg {...common}>
        <rect x="7" y="2" width="10" height="20" rx="2" />
        <path d="M11 18h2" />
      </svg>
    );
  if (kind === 'box')
    return (
      <svg {...common}>
        <rect x="3" y="7" width="18" height="11" rx="2" />
        <path d="M7 14h1m3 0h1" />
      </svg>
    );
  return (
    <svg {...common}>
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M12 17v4m-5 0h10" />
    </svg>
  );
}

function Header() {
  return (
    <header>
      <a className="brand" href="#inicio">
        BLACKE<small>IPTV</small>
      </a>
      <nav>
        <a href="#catalogo">Catálogo</a>
        <a href="#plano">Plano</a>
        <a href="#dispositivos">Dispositivos</a>
        <a href="#contato">Contato</a>
      </nav>
      <a className="cta cta-sm" href="#plano">
        Conhecer plano
      </a>
    </header>
  );
}

function Hero() {
  const videoRef = useRef(null);

  // Alguns navegadores móveis só iniciam o vídeo após uma chamada explícita.
  // Se a reprodução for bloqueada, a imagem de fundo permanece visível.
  useLayoutEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const started = video.play();
    if (started && typeof started.catch === 'function') started.catch(() => {});
  }, []);

  return (
    <section className="hero" id="inicio">
      <div className="hero-media">
        <img
          className="hero-fallback"
          src={asset(HERO_POSTER)}
          alt=""
          aria-hidden="true"
          onError={(e) => {
            e.currentTarget.hidden = true;
          }}
        />
        <video
          ref={videoRef}
          className="hero-video"
          src={asset(HERO_VIDEO)}
          poster={asset(HERO_POSTER)}
          autoPlay
          muted
          loop
          playsInline
          disablePictureInPicture
          preload="auto"
          tabIndex={-1}
          aria-hidden="true"
          onPlaying={(e) => e.currentTarget.classList.add('is-playing')}
          onError={(e) => e.currentTarget.classList.remove('is-playing')}
        />
        <div className="hero-scrim" aria-hidden="true" />
      </div>

      <div className="hero-inner">
        <p className="eyebrow">
          <i aria-hidden="true" />
          Hub de entretenimento IPTV
        </p>

        <h1>
          <span className="line">Filmes, séries</span>
          <span className="line">e canais ao vivo.</span>
          <span className="line">
            <em>Em um só lugar.</em>
          </span>
        </h1>

        <p className="hero-lead">
          Mais de 42 mil filmes, 6 mil séries e 2 mil canais ao vivo para
          assistir na TV, no celular ou no computador — a partir de R$ 10,00 por
          mês.
        </p>

        <div className="hero-actions">
          <a className="cta cta-lg" href="#plano">
            Conhecer plano
          </a>
          <a
            className="cta-ghost"
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Falar no WhatsApp
          </a>
        </div>

        <ul className="hero-facts">
          {HERO_FACTS.map(([value, label]) => (
            <li key={value + label}>
              <strong>{value}</strong>
              <small>{label}</small>
            </li>
          ))}
        </ul>
      </div>

      <a className="hero-scroll" href="#numeros" aria-label="Ver o catálogo">
        <span>Role</span>
        <i aria-hidden="true" />
      </a>
    </section>
  );
}

function Stats() {
  return (
    <section className="stats" id="numeros" aria-label="Números do catálogo">
      <div className="stats-grid">
        {STATS.map(([value, label, detail]) => (
          <article className="stat reveal" key={label}>
            <strong data-count={value}>{ptBR.format(value)}</strong>
            <span>{label}</span>
            <small>{detail}</small>
          </article>
        ))}
      </div>
      <p className="stats-note">Catálogo sujeito a atualização.</p>
    </section>
  );
}

function Catalog() {
  const rows = [POSTERS.slice(0, 5), POSTERS.slice(5)];
  return (
    <section className="catalog" id="catalogo" aria-labelledby="catalogo-titulo">
      <SectionHead
        index="01"
        label="Catálogo"
        title="Entretenimento sem limites."
        id="catalogo-titulo"
      >
        Um só aplicativo para filmes, séries e programação ao vivo, com
        qualidade de imagem até 4K.
      </SectionHead>

      <div className="wall" aria-hidden="true">
        {rows.map((row, rowIndex) => (
          <div className={'line ' + (rowIndex ? 'second' : 'first')} key={rowIndex}>
            {[...row, ...row, ...row, ...row].map(([slug, title], i) => (
              <div className="poster" key={slug + i}>
                <img
                  src={asset('images/' + slug + '.jpg')}
                  alt=""
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.hidden = true;
                  }}
                />
                <span>{title}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

function Plan() {
  return (
    <section className="plan" id="plano" aria-labelledby="plano-titulo">
      <SectionHead
        index="02"
        label="Assinatura"
        title="Sua próxima assinatura."
        id="plano-titulo"
      >
        Um plano único, mensal, com preço claro e teste grátis.
      </SectionHead>

      <article className="plan-card reveal">
        <div className="plan-card-head">
          <span className="plan-tag">Plano mensal</span>
          <div className="price">
            <small>R$</small>10<span>,00</span>
          </div>
          <p className="plan-period">30 dias de assinatura</p>
        </div>

        <ul className="plan-benefits">
          {PLAN_BENEFITS.map((item) => (
            <li key={item}>
              <span aria-hidden="true">✓</span>
              {item}
            </li>
          ))}
        </ul>

        <p className="catalog-note">Catálogo sujeito a atualização.</p>

        <a
          className="cta cta-lg cta-block"
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          Assinar agora
        </a>
      </article>
    </section>
  );
}

function Devices() {
  return (
    <section className="devices" id="dispositivos" aria-labelledby="devices-titulo">
      <SectionHead
        index="03"
        label="Dispositivos"
        title="Na tela que você escolher."
        id="devices-titulo"
      >
        Dispositivos com opções de aplicativos IPTV.
      </SectionHead>

      <div className="device-grid reveal">
        {DEVICES.map(([kind, name, detail]) => (
          <article key={name}>
            <DeviceIcon kind={kind} />
            <strong>{name}</strong>
            <small>{detail}</small>
          </article>
        ))}
      </div>

      <p className="device-note">
        A compatibilidade com BLACKE deve ser confirmada antes da assinatura.
        Depende do modelo, aplicativo e formato de acesso. Alguns aplicativos
        podem cobrar licença própria.
      </p>
    </section>
  );
}

function Feedback() {
  return (
    <section className="feedback" aria-labelledby="feedback-titulo">
      <SectionHead
        index="04"
        label="Experiência"
        title="Uma experiência feita para você."
        id="feedback-titulo"
      >
        Exemplos ilustrativos de experiências com a proposta BLACKE.
      </SectionHead>

      <div className="quotes reveal">
        {QUOTES.map(([name, initials, quote]) => (
          <article key={name}>
            <div className="profile">
              <div className="avatar" aria-hidden="true">
                {initials}
              </div>
              <div>
                <strong>{name}</strong>
                <small>Perfil ilustrativo</small>
              </div>
            </div>
            <p>{quote}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="support-footer" id="contato">
      <h2>Contato para suporte</h2>
      <p>Fale com a BLACKE IPTV pelo WhatsApp ou pelo Telegram.</p>
      <div className="footer-contacts">
        <a
          href={WHATSAPP_SUPORTE}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.174.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.496.099-.198.05-.372-.025-.521-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.693.626.712.226 1.36.194 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347M12.004 21.75h-.004a9.75 9.75 0 0 1-4.97-1.36l-.357-.212-3.697.97.987-3.604-.233-.37A9.75 9.75 0 1 1 12.004 21.75M20.52 3.48A11.96 11.96 0 0 0 12.004 0C5.39 0 .008 5.38.005 12c0 2.115.552 4.18 1.6 6L0 24l6.14-1.61a12 12 0 0 0 5.86 1.49h.005C18.62 23.88 24 18.5 24 11.88a11.9 11.9 0 0 0-3.48-8.4" />
          </svg>
        </a>
        <a
          href={TELEGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Telegram"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24Zm5.89 8.16-1.97 9.28c-.15.66-.54.82-1.09.51l-3-2.21-1.45 1.39c-.16.16-.29.29-.6.29l.21-3.06 5.57-5.03c.24-.21-.05-.33-.37-.12l-6.89 4.34-2.97-.93c-.65-.2-.66-.65.14-.96l11.6-4.47c.54-.2 1.01.13.82.97Z" />
          </svg>
        </a>
      </div>
      <small className="footer-brand">BLACKE IPTV</small>
    </footer>
  );
}

function App() {
  const root = useRef(null);

  useLayoutEffect(() => {
    const scope = root.current;
    const header = scope.querySelector('header');

    const sync = () =>
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    sync();
    window.addEventListener('scroll', sync, { passive: true });

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    /* As animações só entram quando o JS confirma que consegue revertê-las.
       Qualquer falha deixa a página inteira visível e com os números finais. */
    if (reduceMotion || !('IntersectionObserver' in window)) {
      return () => window.removeEventListener('scroll', sync);
    }

    scope.classList.add('js-anim');

    const items = Array.from(scope.querySelectorAll('.reveal'));
    const counters = Array.from(scope.querySelectorAll('[data-count]'));
    counters.forEach((el) => {
      el.textContent = '0';
    });

    const countUp = (el) => {
      if (el.dataset.done) return;
      el.dataset.done = '1';
      const target = Number(el.dataset.count);
      const start = performance.now();
      const tick = (now) => {
        const k = Math.min(1, (now - start) / 1500);
        const eased = 1 - Math.pow(1 - k, 3);
        el.textContent = ptBR.format(Math.round(target * eased));
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const show = (el) => {
      el.classList.add('is-in');
      el.querySelectorAll('[data-count]').forEach(countUp);
    };

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            show(entry.target);
            io.unobserve(entry.target);
          }
        }),
      { rootMargin: '0px 0px -8% 0px' }
    );
    items.forEach((el) => io.observe(el));

    // Rede de segurança: nada permanece invisível ou zerado.
    const timer = setTimeout(() => {
      items.forEach(show);
      counters.forEach(countUp);
    }, 3000);

    return () => {
      window.removeEventListener('scroll', sync);
      clearTimeout(timer);
      io.disconnect();
    };
  }, []);

  return (
    <div ref={root}>
      <Header />
      <main>
        <Hero />
        <Stats />
        <Catalog />
        <Plan />
        <Devices />
        <Feedback />
      </main>
      <Footer />
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
