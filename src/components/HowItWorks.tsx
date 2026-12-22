import { useEffect, useRef, useState } from 'react';
import { CLIENT_STEPS } from '../data';
import { Icon } from './Icon';

function Screen({ step }: { step: number }) {
  switch (step) {
    case 0: return (
      <div className="ps ps-buy">
        <small className="ps-kicker">Nouveau Juna</small>
        <div className="ps-pass"><span>JUNA · DÉJEUNER</span><b>6 plats</b><small>30 jours · plusieurs restaurants</small></div>
        <p className="ps-label">Payer avec</p>
        <div className="ps-ops"><span className="is-on">MTN MoMo</span><span>Moov Money</span><span>Celtiis Cash</span></div>
        <div className="ps-cta">Payer 6 000 F<Icon name="arrow" size={14} /></div>
        <small className="ps-fine">Exemple illustratif</small>
      </div>
    );
    case 1: return (
      <div className="ps ps-list">
        <small className="ps-kicker">Dans ton Juna</small>
        <b className="ps-title">30 plats, 6 à choisir</b>
        {[['/images/plat-2.webp', 'Poulet braisé', 'Chez Awa'], ['/images/plat-1.webp', 'Pâte & sauce légumes', 'Maquis du Carrefour'], ['/images/plat-3.webp', 'Sauce feuilles', 'La Table de Rose']].map(([src, name, resto]) => (
          <div className="ps-row" key={name}><img src={src} alt="" width="44" height="44" loading="lazy" /><span><b>{name}</b><small>{resto}</small></span><i>Inclus</i></div>
        ))}
        <div className="ps-row ps-row-ghost"><span className="ps-more">+27</span><span><b>Autres plats</b><small>Plusieurs restaurants</small></span></div>
      </div>
    );
    case 2: return (
      <div className="ps ps-order">
        <img className="ps-hero-img" src="/images/plat-2.webp" alt="" width="240" height="160" loading="lazy" />
        <b className="ps-title">Poulet braisé & accompagnement</b>
        <small className="ps-sub">Chez Awa · inclus dans ton Juna</small>
        <div className="ps-toggle"><span className="is-on"><Icon name="bike" size={14} />Livraison</span><span><Icon name="store" size={14} />Retrait</span></div>
        <div className="ps-cta">Commander avec mon Juna<Icon name="arrow" size={14} /></div>
      </div>
    );
    case 3: return (
      <div className="ps ps-handover">
        <small className="ps-kicker">Remise de la commande</small>
        <div className="ps-code"><span>Commande</span><b>JN-4821</b><small>Montre cet écran au livreur</small></div>
        <div className="ps-timeline"><i className="is-done" /><i className="is-done" /><i className="is-done" /><i /></div>
        <div className="ps-cta ps-cta-light"><Icon name="check" size={14} />J’ai bien reçu mon plat</div>
      </div>
    );
    default: return (
      <div className="ps ps-status">
        <small className="ps-kicker">Mon Juna</small>
        <div className="ps-ring"><b>4</b><small>plats restants</small></div>
        <div className="ps-facts"><span><Icon name="calendar" size={14} />Fin dans 24 jours</span><span><Icon name="store" size={14} />2 restaurants testés</span></div>
        <div className="ps-cta ps-cta-light">Racheter un Juna</div>
      </div>
    );
  }
}

export function HowItWorks() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
      });
    }, { rootMargin: '-45% 0px -45% 0px' });
    refs.current.forEach(node => node && io.observe(node));
    return () => io.disconnect();
  }, []);

  return (
    <div className="how">
      <div className="how-phone-col">
        <div className="how-phone" aria-hidden="true">
          <div className="how-phone-notch" />
          <div className="how-phone-bar"><b>9:41</b><span><img src="/juna-logo.png" alt="" width="18" height="18" />Juna Eats</span></div>
          <div className="how-phone-screen">
            {CLIENT_STEPS.map((_, i) => <div key={i} className={`how-screen${active === i ? ' is-active' : ''}`}><Screen step={i} /></div>)}
          </div>
        </div>
        <div className="how-progress" aria-hidden="true">{CLIENT_STEPS.map((_, i) => <i key={i} className={i <= active ? 'is-on' : ''} />)}</div>
      </div>
      <ol className="how-steps">
        {CLIENT_STEPS.map((step, i) => (
          <li key={step.title} data-index={i} ref={node => { refs.current[i] = node; }} className={active === i ? 'is-active' : ''}>
            <button type="button" onClick={() => setActive(i)} aria-current={active === i ? 'step' : undefined}>
              <span className="how-num">0{i + 1}</span>
              <span><b>{step.title}</b><span className="how-text">{step.text}</span></span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
