import { useEffect, useRef, useState } from 'react';
import { BEFORE_AFTER, LINKS } from '../data';
import { Icon } from './Icon';

/** Phrase dont les mots s'allument au fil du défilement. */
export function ScrollWords({ text, highlight = [] }: { text: string; highlight?: string[] }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [progress, setProgress] = useState(1);
  useEffect(() => {
    const node = ref.current;
    if (!node || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = node.getBoundingClientRect();
      const vh = window.innerHeight;
      setProgress(Math.min(1, Math.max(0, (vh * 0.85 - box.top) / (box.height + vh * 0.35))));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(frame); };
  }, []);
  const words = text.split(' ');
  return (
    <p className="scroll-words" ref={ref}>
      {words.map((word, i) => {
        const lit = i / words.length < progress;
        const strong = highlight.some(h => word.toLowerCase().includes(h));
        return <span key={i} className={`${lit ? 'is-lit' : ''}${strong ? ' is-strong' : ''}`}>{word} </span>;
      })}
    </p>
  );
}

/** Nombre qui compte jusqu'à sa valeur quand il apparaît. */
export function CountUp({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(to);
  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined' || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    setValue(0);
    let frame = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const startTime = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - startTime) / 1400);
        setValue(Math.round(to * (1 - Math.pow(1 - t, 3))));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    io.observe(node);
    return () => { io.disconnect(); cancelAnimationFrame(frame); };
  }, [to]);
  return <span ref={ref}>{value}{suffix}</span>;
}

export function BeforeAfter() {
  const [side, setSide] = useState<'client' | 'restaurant'>('client');
  return (
    <div className="ba">
      <div className="segmented" role="tablist" aria-label="Point de vue">
        {(['client', 'restaurant'] as const).map(key => (
          <button key={key} type="button" role="tab" aria-selected={side === key} onClick={() => setSide(key)}>
            <Icon name={key === 'client' ? 'users' : 'store'} size={18} />{key === 'client' ? 'Pour le client' : 'Pour le restaurant'}
          </button>
        ))}
        <span className="segmented-thumb" style={{ transform: `translateX(${side === 'client' ? 0 : 100}%)` }} />
      </div>
      <div className="ba-head" aria-hidden="true"><span>Avant</span><span>Avec le Juna</span></div>
      <ul className="ba-rows" key={side} role="tabpanel">
        {BEFORE_AFTER[side].map(([before, after], i) => (
          <li key={before} style={{ animationDelay: `${i * 80}ms` }}>
            <span className="ba-before"><span className="sr-only">Avant : </span>{before}</span>
            <span className="ba-arrow" aria-hidden="true"><Icon name="arrow" size={18} /></span>
            <span className="ba-after"><Icon name="check" size={18} /><span className="sr-only">Avec le Juna : </span>{after}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function StoreButtons({ light = false }: { light?: boolean }) {
  return (
    <div className="store-buttons">
      <a className={`store-btn${light ? ' store-btn-light' : ''}`} href={LINKS.playStore} target="_blank" rel="noreferrer">
        <Icon name="play" size={22} /><span><small>Disponible sur</small><b>Google Play</b></span>
      </a>
      <a className={`store-btn store-btn-alt${light ? ' store-btn-light' : ''}`} href={LINKS.web} target="_blank" rel="noreferrer">
        <Icon name="globe" size={22} /><span><small>Sur iPhone et ordinateur</small><b>junaeats.com</b></span>
      </a>
    </div>
  );
}
