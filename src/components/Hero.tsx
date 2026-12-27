import { useRef, type PointerEvent } from 'react';
import { Icon } from './Icon';
import { LINKS } from '../data';

function PassCard() {
  return (
    <div className="pass-card" aria-hidden="true">
      <div className="pass-card-glow" />
      <div className="pass-card-top">
        <span className="pass-card-logo"><img src="/juna-logo.png" alt="" width="34" height="34" /></span>
        <span className="pass-card-type">JUNA · DÉJEUNER</span>
        <span className="pass-card-chip" />
      </div>
      <div className="pass-card-main">
        <b>6</b>
        <span>plats à choisir<br />parmi 30</span>
      </div>
      <div className="pass-card-dots">
        {Array.from({ length: 6 }, (_, i) => <i key={i} className={i < 2 ? 'is-used' : ''} />)}
        <small>4 restants</small>
      </div>
      <div className="pass-card-foot">
        <div><small>Valable</small><b>30 jours</b></div>
        <div><small>Restaurants</small><span className="pass-card-avatars"><i>A</i><i>M</i><i>R</i><i>+</i></span></div>
        <div><small>Payé une fois</small><b>6 000 F</b></div>
      </div>
    </div>
  );
}

export function Hero() {
  const scene = useRef<HTMLDivElement>(null);
  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || !scene.current) return;
    const box = scene.current.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    scene.current.style.setProperty('--rx', `${(-y * 10).toFixed(2)}deg`);
    scene.current.style.setProperty('--ry', `${(x * 14).toFixed(2)}deg`);
    scene.current.style.setProperty('--px', `${(x * 24).toFixed(1)}px`);
    scene.current.style.setProperty('--py', `${(y * 24).toFixed(1)}px`);
  };
  const onLeave = () => {
    const node = scene.current;
    if (!node) return;
    ['--rx', '--ry', '--px', '--py'].forEach(name => node.style.removeProperty(name));
  };

  return (
    <section className="hero container" id="top">
      <div className="hero-copy">
        <span className="eyebrow eyebrow-dot">LE PASS REPAS DE JUNA EATS</span>
        <h1>
          Un Juna,<br />
          plusieurs restos,<br />
          <span className="hero-accent">les plats que tu veux.
            <svg viewBox="0 0 500 24" preserveAspectRatio="none" aria-hidden="true"><path d="M4 16Q220-4 494 13M60 21Q290 6 450 19" /></svg>
          </span>
        </h1>
        <p className="hero-lead">
          Tu l’achètes une fois. Ensuite, tu commandes ce que tu veux, chez qui tu veux, quand tu veux, jusqu’à la fin de ton pass.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary btn-lg" href={LINKS.playStore} target="_blank" rel="noreferrer">
            <Icon name="play" />Application Android
          </a>
          <a className="btn btn-outline btn-lg" href={LINKS.juna}>Découvrir les pass sur le web</a>
          <a className="btn btn-ghost btn-lg" href="#essayer">Essayer un Juna<Icon name="arrow" /></a>
        </div>
        <ul className="hero-proof">
          <li><Icon name="wallet" />Payé en Mobile Money</li>
          <li><Icon name="calendar" />Aucun jour imposé</li>
          <li><Icon name="shield" />Prestataires vérifiés</li>
        </ul>
      </div>

      <div className="hero-scene" ref={scene} onPointerMove={onMove} onPointerLeave={onLeave}>
        <div className="hero-orbit hero-orbit-1" /><div className="hero-orbit hero-orbit-2" />
        <figure className="hero-plate hero-plate-1"><img src="/images/plat-2.webp" alt="Poulet braisé et son accompagnement" width="360" height="240" fetchPriority="high" /><figcaption>Chez Awa</figcaption></figure>
        <figure className="hero-plate hero-plate-2"><img src="/images/plat-1.webp" alt="Pâte et sauce légumes" width="360" height="240" /><figcaption>Maquis du Carrefour</figcaption></figure>
        <figure className="hero-plate hero-plate-3"><img src="/images/plat-3.webp" alt="Sauce feuilles aux fruits de mer" width="360" height="280" /><figcaption>La Table de Rose</figcaption></figure>
        <div className="hero-card-wrap"><PassCard /></div>
        <div className="hero-toast hero-toast-1" aria-hidden="true">
          <span className="hero-toast-icon"><Icon name="check" /></span>
          <div><b>Commande confirmée</b><small>Chez Awa · en livraison</small></div>
        </div>
        <div className="hero-toast hero-toast-2" aria-hidden="true">
          <span className="hero-toast-icon hero-toast-orange"><Icon name="calendar" /></span>
          <div><b>Aujourd’hui, pas faim ?</b><small>Ton plat t’attend demain.</small></div>
        </div>
        <p className="hero-caption">Illustration · exemple de Juna</p>
      </div>
    </section>
  );
}
