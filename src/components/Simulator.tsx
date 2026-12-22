import { useMemo, useState } from 'react';
import { DISHES, LINKS, type Dish } from '../data';
import { Icon } from './Icon';

const TOTAL_PLATES = 6;
const DAYS = 30;
const dayFormat = new Intl.DateTimeFormat('fr-FR', { weekday: 'short' });
const longFormat = new Intl.DateTimeFormat('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });

function DishThumb({ dish, size = 'md' }: { dish: Dish; size?: 'sm' | 'md' }) {
  return dish.image
    ? <img className={`dish-thumb dish-thumb-${size}`} src={dish.image} alt="" width="80" height="80" loading="lazy" />
    : <span className={`dish-thumb dish-thumb-${size} dish-thumb-${dish.tone}`} aria-hidden="true">{dish.name.charAt(0)}</span>;
}

export function Simulator() {
  const start = useMemo(() => { const d = new Date(); d.setHours(12, 0, 0, 0); return d; }, []);
  const dates = useMemo(() => Array.from({ length: DAYS }, (_, i) => { const d = new Date(start); d.setDate(start.getDate() + i); return d; }), [start]);
  const [orders, setOrders] = useState<Record<number, string>>({});
  const [selected, setSelected] = useState(0);
  const [message, setMessage] = useState('Choisis un jour, puis un plat. Tu peux sauter autant de jours que tu veux.');

  const used = Object.keys(orders).length;
  const remaining = TOTAL_PLATES - used;
  const restaurants = new Set(Object.values(orders).map(id => DISHES.find(d => d.id === id)?.restaurant)).size;
  const lastDay = used ? Math.max(...Object.keys(orders).map(Number)) : -1;
  const skipped = lastDay >= 0 ? lastDay + 1 - used : 0;
  const selectedDish = orders[selected] ? DISHES.find(d => d.id === orders[selected]) : undefined;
  const finished = remaining === 0;

  const order = (dish: Dish) => {
    if (finished || orders[selected]) return;
    const next = { ...orders, [selected]: dish.id };
    setOrders(next);
    const left = TOTAL_PLATES - Object.keys(next).length;
    setMessage(left
      ? `${dish.name}, chez ${dish.restaurant}, le ${longFormat.format(dates[selected])}. Plus que ${left} plat${left > 1 ? 's' : ''}.`
      : 'Ton Juna est entièrement utilisé. Tu peux en racheter un quand tu veux.');
    const free = dates.findIndex((_, i) => i > selected && !next[i]);
    if (free >= 0) setSelected(free);
  };

  const refund = () => {
    if (!selectedDish) return;
    const next = { ...orders };
    delete next[selected];
    setOrders(next);
    setMessage(`Le restaurant a refusé la commande : le plat est rendu sur ton Juna. Il te reste ${TOTAL_PLATES - Object.keys(next).length} plats.`);
  };

  const reset = () => {
    setOrders({});
    setSelected(0);
    setMessage('Nouveau Juna, nouvelles envies. Choisis un jour, puis un plat.');
  };

  const ring = 2 * Math.PI * 52;

  return (
    <div className="sim">
      <div className="sim-status">
        <div className="sim-ring" role="img" aria-label={`${remaining} plats restants sur ${TOTAL_PLATES}`}>
          <svg viewBox="0 0 120 120" aria-hidden="true">
            <circle cx="60" cy="60" r="52" className="sim-ring-track" />
            <circle cx="60" cy="60" r="52" className="sim-ring-value" strokeDasharray={ring} strokeDashoffset={ring * (1 - remaining / TOTAL_PLATES)} />
          </svg>
          <div><b>{remaining}</b><small>plats restants</small></div>
        </div>
        <dl className="sim-stats">
          <div><dt>Restaurants testés</dt><dd>{restaurants}</dd></div>
          <div><dt>Jours sautés</dt><dd>{skipped}</dd></div>
          <div><dt>Fin du pass</dt><dd>{new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'short' }).format(dates[DAYS - 1])}</dd></div>
        </dl>
        <p className="sim-message" aria-live="polite">{message}</p>
        <button type="button" className="btn btn-outline btn-sm" onClick={reset}><Icon name="undo" />Recommencer</button>
      </div>

      <div className="sim-calendar">
        <div className="sim-head"><span className="sim-step">1</span><b>Choisis ton jour</b><small>30 jours de validité</small></div>
        <div className="sim-days" role="group" aria-label="Jours de validité du pass">
          {dates.map((date, i) => {
            const dish = orders[i] ? DISHES.find(d => d.id === orders[i]) : undefined;
            return (
              <button type="button" key={i} onClick={() => setSelected(i)} aria-pressed={selected === i}
                aria-label={`${longFormat.format(date)}${dish ? `, ${dish.name}` : ''}`}
                className={`sim-day${dish ? ' has-dish' : ''}${selected === i ? ' is-selected' : ''}${i < lastDay && !dish ? ' is-skipped' : ''}`}>
                <small>{dayFormat.format(date).replace('.', '')}</small>
                <b>{date.getDate()}</b>
                {dish && <DishThumb dish={dish} size="sm" />}
              </button>
            );
          })}
        </div>
        <div className="sim-selected">
          {selectedDish ? (
            <>
              <DishThumb dish={selectedDish} size="sm" />
              <span><b>{selectedDish.name}</b><small>{selectedDish.restaurant} · {longFormat.format(dates[selected])}</small></span>
              <button type="button" className="sim-refuse" onClick={refund}>Simuler un refus du restaurant</button>
            </>
          ) : <span className="sim-selected-empty"><Icon name="calendar" size={18} />{longFormat.format(dates[selected])} : aucun plat pour l’instant</span>}
        </div>
      </div>

      <div className="sim-menu">
        <div className="sim-head"><span className="sim-step">2</span><b>Choisis ton plat</b><small>Plusieurs restaurants</small></div>
        <ul>
          {DISHES.map(dish => (
            <li key={dish.id}>
              <DishThumb dish={dish} />
              <span className="sim-dish-info"><b>{dish.name}</b><small><Icon name="store" size={13} />{dish.restaurant}</small></span>
              <button type="button" className="sim-add" onClick={() => order(dish)} disabled={finished || Boolean(orders[selected])}
                aria-label={`Commander ${dish.name} chez ${dish.restaurant}`}>
                <Icon name="plus" size={18} />
              </button>
            </li>
          ))}
        </ul>
        <p className="sim-note">Démonstration : plats et restaurants illustratifs, un plat par jour. Rien n’est commandé ni payé.</p>
      </div>

      {finished && (
        <div className="sim-done" role="status">
          <Icon name="spark" />
          <div>
            <b>Juna terminé : 6 plats, {restaurants} restaurant{restaurants > 1 ? 's' : ''}, {skipped} jour{skipped > 1 ? 's' : ''} sauté{skipped > 1 ? 's' : ''}.</b>
            <small>Aucun repas perdu, aucun jour imposé. Tu en reprends un quand tu veux.</small>
          </div>
          <div className="sim-done-actions">
            <a className="btn btn-primary btn-sm" href={LINKS.playStore} target="_blank" rel="noreferrer">Prendre mon vrai Juna</a>
            <button type="button" className="sim-done-reset" onClick={reset}>Rejouer</button>
          </div>
        </div>
      )}
    </div>
  );
}
