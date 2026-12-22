import { useEffect, useRef, useState } from 'react';
import { Icon, type IconName } from './components/Icon';
import { Reveal } from './components/Reveal';
import { Hero } from './components/Hero';
import { Simulator } from './components/Simulator';
import { HowItWorks } from './components/HowItWorks';
import { BeforeAfter, CountUp, ScrollWords, StoreButtons } from './components/Interactive';
import { COMPARE_ROWS, FAQ, LINKS } from './data';

const NAV = [
  ['#juna', 'Le Juna'],
  ['#essayer', 'Essayer'],
  ['#restaurants', 'Restaurants'],
  ['#autour', 'Autour du Juna'],
  ['#questions', 'Questions'],
];

const MARQUEE = ['Riz au gras', 'Atassi', 'Amiwo', 'Poulet braisé', 'Pâte rouge', 'Igname pilée', 'Alloco', 'Ablo', 'Wassa-wassa', 'Sauce feuilles', 'Télibo', 'Poisson braisé'];

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${total > 0 ? window.scrollY / total : 0})`;
      setScrolled(window.scrollY > 12);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(frame); };
  }, []);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={`header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="scroll-progress" ref={bar} aria-hidden="true" />
      <div className="container header-inner">
        <a href="#top" className="brand" aria-label="Juna Eats, retour en haut">
          <img src="/juna-logo.png" alt="" width="40" height="40" /><span>Juna Eats</span>
        </a>
        <nav className="nav-desktop" aria-label="Navigation principale">
          {NAV.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <div className="header-actions">
          <a className="btn btn-primary btn-md header-cta" href={LINKS.playStore} target="_blank" rel="noreferrer">Télécharger<Icon name="arrow" size={16} /></a>
          <button type="button" className="menu-toggle" aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'} onClick={() => setOpen(!open)}>
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" className="nav-mobile" aria-label="Navigation mobile">
          {NAV.map(([href, label]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}<Icon name="arrow" size={16} /></a>)}
          <a href={LINKS.qresto} target="_blank" rel="noreferrer">Juna QResto<Icon name="arrow" size={16} /></a>
        </nav>
      )}
    </header>
  );
}

function MobileBar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      const nearEnd = window.innerHeight + window.scrollY > document.documentElement.scrollHeight - 700;
      setShow(window.scrollY > 700 && !nearEnd);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <div className={`mobile-bar${show ? ' is-shown' : ''}`} aria-hidden={!show}>
      <span><b>Un Juna, et c’est réglé.</b><small>Android et web</small></span>
      <a className="btn btn-primary btn-md" href={LINKS.playStore} target="_blank" rel="noreferrer" tabIndex={show ? 0 : -1}>Obtenir mon Juna</a>
    </div>
  );
}

function SectionHead({ eyebrow, title, sub, text, center = false }: { eyebrow: string; title: string; sub?: string; text?: string; center?: boolean }) {
  return (
    <Reveal className={`section-head${center ? ' section-head-center' : ''}`}>
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}{sub && <><br /><span>{sub}</span></>}</h2>
      </div>
      {text && <p>{text}</p>}
    </Reveal>
  );
}

const PASS_FACTS: { icon: IconName; value: string; label: string; text: string }[] = [
  { icon: 'wallet', value: '6 000 F', label: 'payés une seule fois', text: 'En Mobile Money, au moment de l’achat.' },
  { icon: 'store', value: '6 plats', label: 'parmi 30 proposés', text: 'Par plusieurs restaurants de ta ville.' },
  { icon: 'heart', value: 'Ton choix', label: 'à chaque commande', text: 'Le même plat tous les jours, ou un différent à chaque fois.' },
  { icon: 'calendar', value: '30 jours', label: 'de validité', text: 'Tu manges les jours que tu veux, tu sautes ceux que tu veux.' },
];

const ECOSYSTEM: { icon: IconName; title: string; text: string; examples?: string[]; badge?: string; tone: string }[] = [
  { icon: 'tag', title: 'Les bons plans', tone: 'peach', text: 'Les offres spéciales des restaurants, et les packs pour les fêtes et les occasions. Un vrai endroit pour les vendre, plutôt qu’une publicité perdue sur les réseaux.', examples: ['Deux plats d’Atassi chaque mercredi', 'Lapin braisé livré le lendemain'] },
  { icon: 'star', title: 'Les plats vedettes', tone: 'cream', text: 'Les plats les plus appréciés autour de toi, à commander à l’unité, quand l’envie vient.' },
  { icon: 'book', title: 'La découverte des plats africains', tone: 'green', badge: '0 % de commission', text: 'Leur histoire, leurs ingrédients, leur préparation. Et pour ceux qui ne savent pas les cuisiner, des cuisiniers vérifiés qui savent le faire. Vous vous arrangez directement : Juna Eats ne prend rien sur cette mise en relation.' },
];

const ROADMAP: { icon: IconName; title: string; text: string }[] = [
  { icon: 'moon', title: 'Plusieurs types de Juna', text: 'Déjeuner, dîner, et des durées différentes selon ton rythme.' },
  { icon: 'map', title: 'Calavi et Cotonou', text: 'Après Lokossa, ville pilote, le Juna arrive dans de nouvelles villes.' },
  { icon: 'users', title: 'Le Juna pour les pros', text: 'Salariés et administrations : une équipe dédiée pour les entreprises.' },
  { icon: 'globe', title: 'Puis l’Afrique de l’Ouest', text: 'Couverture nationale, puis Côte d’Ivoire, Sénégal et au-delà.' },
];

const AUDIENCE: { icon: IconName; title: string; text: string; tag?: string }[] = [
  { icon: 'book', title: 'Étudiants, stagiaires, internes', tag: 'En priorité', text: 'Loin de la cuisine familiale, peu de temps, budget serré. Tes repas sont payés d’avance : tu manges correctement sans y penser chaque jour.' },
  { icon: 'clock', title: 'Professionnels', text: 'Salariés, administrations : la pause déjeuner sans la question « on mange où ? ».' },
  { icon: 'map', title: 'Visiteurs de passage', text: 'En déplacement au Bénin, sans cuisine sous la main ? Plusieurs bonnes adresses dans un seul pass.' },
];

const FOUNDERS = [
  { initials: 'NV', name: 'Nathan VOGLOSSOU', role: 'Co-Founder & CEO, Lead Developer', text: 'Porte la vision et la stratégie, et développe la plateforme au quotidien.' },
  { initials: 'JA', name: 'Junior AZONNOUDO', role: 'Co-Founder & CTO', text: 'À l’origine de l’idée avec Nathan, il définit les choix techniques et l’architecture.' },
  { initials: 'FA', name: 'Frepel ASSAN', role: 'Co-Founder & CMO', text: 'Porte la communication, la visibilité et la croissance de Juna Eats.' },
];

export function App() {
  return (
    <>
      <a className="skip" href="#contenu">Aller au contenu</a>
      <Header />
      <main id="contenu">
        <Hero />

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[...MARQUEE, ...MARQUEE].map((dish, i) => <span key={i}>{dish}<i /></span>)}
          </div>
        </div>

        {/* La question de tous les jours */}
        <section className="section container question">
          <span className="eyebrow">CHAQUE JOUR, LA MÊME QUESTION</span>
          <ScrollWords text="On mange quoi aujourd’hui ? Où ? Combien ça va coûter ? Avec le Juna, tu réponds une fois pour tout le mois, et chaque jour tu n’as plus qu’à choisir ce qui te fait envie." highlight={['juna,', 'une', 'fois', 'envie.']} />
        </section>

        {/* Le Juna */}
        <section className="section container" id="juna">
          <SectionHead eyebrow="LE JUNA, NOTRE OFFRE" title="Un pass repas." sub="Valable chez plusieurs restaurants." text="Un Juna est créé et vendu par Juna Eats. Il couvre un nombre de plats et une durée. Rien n’est composé à l’avance : au jour le jour, tu choisis ton plat, chez le restaurant que tu veux." />
          <div className="facts">
            {PASS_FACTS.map((fact, i) => (
              <Reveal key={fact.value} delay={i * 80} className="fact">
                <span className="fact-icon"><Icon name={fact.icon} /></span>
                <b>{fact.value}</b>
                <span className="fact-label">{fact.label}</span>
                <p>{fact.text}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="facts-note">
            <span><Icon name="spark" size={18} />Selon le pass : jus, boissons, desserts ou compléments.</span>
            <small>Exemple illustratif. Le prix, le nombre de plats, les plats inclus, le type de repas et la durée sont fixés par Juna Eats pour chaque pass.</small>
          </Reveal>
        </section>

        {/* Simulateur */}
        <section className="section sim-section" id="essayer">
          <div className="container">
            <SectionHead eyebrow="ESSAIE, C’EST GRATUIT" title="Prends ton Juna en main." sub="Sans rien payer." text="Place tes 6 plats sur 30 jours, change de restaurant, saute des jours, simule un refus. Tu verras : tu ne perds jamais un repas." />
            <Reveal><Simulator /></Reveal>
          </div>
        </section>

        {/* Parcours client */}
        <section className="section container" id="comment">
          <SectionHead eyebrow="COMMENT ÇA MARCHE" title="Aussi simple" sub="qu’une commande." text="Aucune formule à composer, aucun jour imposé. Voici ton Juna, de l’achat au dernier plat." />
          <HowItWorks />
        </section>

        {/* Différence */}
        <section className="section diff-section">
          <div className="container">
            <SectionHead eyebrow="CE QUI CHANGE" title="Ni une appli de livraison." sub="Ni un abonnement." text="À notre connaissance, aucune solution locale ne propose un pass unique, valable chez plusieurs restaurants, utilisable librement pendant une période donnée." />
            <div className="diff-grid">
              <div>
              <p className="compare-hint">Fais glisser le tableau pour tout voir →</p>
              <Reveal className="compare-wrap">
                <table className="compare">
                  <caption className="sr-only">Comparaison entre les applications de livraison, l’abonnement chez un restaurant et le Juna</caption>
                  <thead><tr><th scope="col"><span className="sr-only">Critère</span></th><th scope="col">Applications de livraison</th><th scope="col">Abonnement chez un restaurant</th><th scope="col" className="is-juna"><img src="/juna-logo.png" alt="" width="26" height="26" />Le Juna</th></tr></thead>
                  <tbody>
                    {COMPARE_ROWS.map(row => (
                      <tr key={row.label}>
                        <th scope="row">{row.label}</th>
                        {row.values.map((value, i) => {
                          const good = i === 2 || (value === 'Oui') || value === 'Faible';
                          return <td key={i} className={i === 2 ? 'is-juna' : ''}><span className={`pill ${good ? 'pill-yes' : 'pill-no'}`}>{value === 'Oui' ? <Icon name="check" size={14} /> : value === 'Non' ? <Icon name="close" size={14} /> : null}{value}</span></td>;
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Reveal>
              </div>
              <Reveal delay={100}><BeforeAfter /></Reveal>
            </div>
          </div>
        </section>

        {/* Restaurants */}
        <section className="section resto-section" id="restaurants">
          <div className="container resto-grid">
            <Reveal className="resto-copy">
              <span className="eyebrow eyebrow-light">RESTAURANTS ET CUISINIERS</span>
              <h2>Vous cuisinez.<br /><span>Le Juna vous amène des clients qui ont déjà payé.</span></h2>
              <p>Pas d’abonnement à créer, pas de prix à négocier, pas de proposition à valider. Vous recevez des commandes, comme d’habitude.</p>
              <ol className="resto-steps">
                <li><b>Inscrivez-vous et ajoutez vos plats</b>Comme vous le faites déjà sur Juna Eats.</li>
                <li><b>Juna Eats choisit les plats des pass</b>Vos plats sont mis en avant auprès des clients.</li>
                <li><b>Recevez des commandes normales</b>Livraison ou retrait, selon ce que vous proposez.</li>
                <li><b>Soyez payé chaque soir</b>Tout l’argent des commandes livrées de la journée, en une fois.</li>
              </ol>
              <p className="resto-small">Du vendeur de riz du quartier au maquis traditionnel, jusqu’au restaurant haut de gamme : ce qui compte, ce sont les plats que nos utilisateurs veulent manger.</p>
              <a className="btn btn-light btn-lg" href={LINKS.web} target="_blank" rel="noreferrer">Rejoindre Juna Eats<Icon name="arrow" /></a>
            </Reveal>
            <Reveal className="resto-visual" delay={120}>
              <div className="payout">
                <span className="payout-big"><CountUp to={95} suffix=" %" /></span>
                <p>de votre prix normal, sur chaque plat commandé.</p>
                <div className="payout-example">
                  <span>Exemple : un plat à 1 000 F</span>
                  <div className="payout-bar"><i style={{ width: '95%' }} /></div>
                  <div className="payout-legend"><b>950 F pour vous</b><small>versés le soir même</small></div>
                </div>
              </div>
              <div className="payout-card">
                <span className="payout-card-icon"><Icon name="moon" /></span>
                <div><b>Versement de ce soir</b><small>Toutes vos commandes livrées aujourd’hui</small></div>
                <span className="payout-card-tag">Chaque soir</span>
              </div>
              <ul className="resto-rules">
                <li><Icon name="undo" size={18} /><span><b>Commande refusée ou annulée ?</b> Le plat est rendu au client sur son Juna.</span></li>
                <li><Icon name="clock" size={18} /><span><b>Pas de blocage :</b> sans confirmation, annulation ni réclamation, la commande est considérée comme reçue 8 h après avoir été passée.</span></li>
              </ul>
            </Reveal>
          </div>
        </section>

        {/* Pour qui */}
        <section className="section container" id="pour-qui">
          <SectionHead eyebrow="POUR QUI" title="Pour tous ceux qui ont faim" sub="et pas le temps d’y penser." />
          <div className="audience">
            {AUDIENCE.map((item, i) => (
              <Reveal key={item.title} delay={i * 90} className={`audience-card${i === 0 ? ' is-main' : ''}`}>
                <span className="audience-icon"><Icon name={item.icon} /></span>
                {item.tag && <span className="badge badge-accent">{item.tag}</span>}
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Autour du Juna */}
        <section className="section eco-section" id="autour">
          <div className="container">
            <SectionHead eyebrow="AUTOUR DU JUNA" title="Le Juna d’abord." sub="Et tout ce qui va avec." text="Dans l’application Juna Eats, trois activités complètent le pass. Et pour les restaurants, un outil pensé pour la salle." />
            <div className="eco-grid">
              {ECOSYSTEM.map((item, i) => (
                <Reveal key={item.title} delay={i * 80} className={`eco-card eco-${item.tone}${i === 2 ? ' eco-wide' : ''}`}>
                  <div className="eco-top"><span className="eco-icon"><Icon name={item.icon} /></span>{item.badge && <span className="badge badge-green">{item.badge}</span>}</div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  {item.examples && <div className="eco-examples">{item.examples.map(e => <span key={e}>« {e} »</span>)}</div>}
                  {item.title === 'Les plats vedettes' && (
                    <ol className="eco-top-list" aria-label="Exemple de plats vedettes">
                      {[['/images/plat-2.webp', 'Poulet braisé', 'Chez Awa'], ['/images/plat-3.webp', 'Sauce feuilles', 'La Table de Rose'], ['/images/plat-1.webp', 'Pâte & sauce légumes', 'Maquis du Carrefour']].map(([src, name, resto], n) => (
                        <li key={name}><i>{n + 1}</i><img src={src} alt="" width="44" height="44" loading="lazy" /><span><b>{name}</b><small>{resto} · à l’unité</small></span></li>
                      ))}
                    </ol>
                  )}
                </Reveal>
              ))}
              <Reveal delay={200} className="eco-card eco-qresto">
                <div className="eco-top"><span className="eco-icon"><Icon name="scan" /></span><span className="badge badge-light">Pour les restaurants</span></div>
                <h3>Juna QResto</h3>
                <p>La carte et la commande en salle, digitalisées. Chaque table a son QR code : le client scanne, consulte la carte et commande, directement en cuisine.</p>
                <ul className="eco-qresto-points">
                  <li><Icon name="check" size={16} />Une carte toujours à jour</li>
                  <li><Icon name="check" size={16} />Moins d’erreurs de commande</li>
                  <li><Icon name="check" size={16} />Un pont direct vers le Juna</li>
                </ul>
                <a className="eco-link" href={LINKS.qresto} target="_blank" rel="noreferrer">qresto.junaeats.com<Icon name="arrow" size={16} /></a>
              </Reveal>
            </div>

            <Reveal className="roadmap">
              <div className="roadmap-head"><span className="eyebrow">CE QUI ARRIVE</span><h3>La suite se prépare.</h3></div>
              <ol>
                {ROADMAP.map(item => (
                  <li key={item.title}><span className="roadmap-icon"><Icon name={item.icon} size={20} /></span><b>{item.title}</b><p>{item.text}</p></li>
                ))}
              </ol>
            </Reveal>
          </div>
        </section>

        {/* Histoire et équipe */}
        <section className="section container story" id="histoire">
          <Reveal className="story-quote">
            <span className="eyebrow">NOTRE HISTOIRE</span>
            <blockquote>« Voyageant léger, sans ustensiles de cuisine, on s’est vite retrouvés face à une question toute simple : où manger ? »</blockquote>
            <p>Juna Eats est né d’un voyage à Lomé. D’abord des abonnements repas chez un cuisinier, puis, en écoutant le terrain, le Juna : la même idée, aider les gens à bien manger sans se prendre la tête, sous une forme plus libre.</p>
            <div className="story-meta">
              <span><Icon name="map" size={16} />Lokossa, ville pilote</span>
              <span><Icon name="phone" size={16} />Application lancée fin juin 2026</span>
              <span><Icon name="shield" size={16} />Porté par ExternaLux6, Bénin</span>
            </div>
          </Reveal>
          <div className="founders">
            {FOUNDERS.map((f, i) => (
              <Reveal key={f.name} delay={i * 90} className="founder">
                <span className="founder-avatar">{f.initials}</span>
                <div><b>{f.name}</b><small>{f.role}</small><p>{f.text}</p></div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="section faq-section" id="questions">
          <div className="container faq-layout">
            <Reveal>
              <span className="eyebrow">VOS QUESTIONS</span>
              <h2 className="faq-title">Tout ce qu’il faut savoir<br /><span>avant ton premier Juna.</span></h2>
              <p className="faq-sub">Une autre question ? Retrouve-nous sur <a href={LINKS.web} target="_blank" rel="noreferrer">junaeats.com</a>.</p>
            </Reveal>
            <div className="faq-list">
              {FAQ.map(([q, a], i) => (
                <Reveal key={q} delay={i * 30}>
                  <details name="faq">
                    <summary>{q}<span className="faq-icon"><Icon name="plus" size={18} /></span></summary>
                    <p>{a}</p>
                  </details>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Appel final */}
        <section className="container final">
          <Reveal className="final-card">
            <div className="final-copy">
              <span className="eyebrow eyebrow-light">À TOI DE JOUER</span>
              <h2>Bien manger ne devrait pas être compliqué.<br /><span>Un Juna, et c’est réglé.</span></h2>
              <StoreButtons light />
            </div>
            <div className="final-art" aria-hidden="true">
              <div className="final-ring" />
              <img src="/images/plat-2.webp" alt="" className="final-plate final-plate-1" width="200" height="200" loading="lazy" />
              <img src="/images/plat-1.webp" alt="" className="final-plate final-plate-2" width="160" height="160" loading="lazy" />
              <div className="final-badge"><img src="/juna-logo.png" alt="" width="54" height="54" /></div>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="footer container">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="#top" className="brand"><img src="/juna-logo.png" alt="" width="44" height="44" /><span>Juna Eats</span></a>
            <p>Un Juna, plusieurs restos,<br />les plats que tu veux.</p>
          </div>
          <div><span>Découvrir</span><a href="#juna">Le Juna</a><a href="#essayer">Essayer un Juna</a><a href="#autour">Autour du Juna</a><a href="#questions">Questions</a></div>
          <div><span>Juna Eats</span><a href={LINKS.playStore} target="_blank" rel="noreferrer">Application Android</a><a href={LINKS.web} target="_blank" rel="noreferrer">junaeats.com</a><a href={LINKS.qresto} target="_blank" rel="noreferrer">Juna QResto</a></div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Juna Eats · ExternaLux6, Bénin</span>
          <span>Fait au Bénin, pour bien manger au quotidien.</span>
          <a href="#top">Retour en haut ↑</a>
        </div>
      </footer>
      <MobileBar />
    </>
  );
}
