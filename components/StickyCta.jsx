'use client';
import { useEffect, useState } from 'react';

// Кнопка «Записаться» внизу экрана на телефоне: после первого экрана, прячется на ценах и в финале.
export default function StickyCta({ label, href, label2, href2, label3, href3, until3 }) {
  const [third, setThird] = useState(false);
  useEffect(() => { if (label3 && (!until3 || Date.now() <= new Date(until3 + 'T23:59:59').getTime())) setThird(true); }, [label3, until3]);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const visible = new Set();
    const cb = (es) => {
      es.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
      update();
    };
    // Блоки с ценами и финалом — прячемся, когда они заметно на экране.
    const ioBlocks = new IntersectionObserver(cb, { threshold: 0.15 });
    document.querySelectorAll('.prices, .cta, .footer, .ny-plans').forEach((el) => ioBlocks.observe(el));
    // Другие кнопки — прячемся, только когда они в нижней части экрана (там, где наши кнопки).
    const ioBtns = new IntersectionObserver(cb, { rootMargin: '-65% 0px 0px 0px' });
    document.querySelectorAll('.cons-text .btn, .rec-foot .btn, .en-card .btn, .ny-cta .btn').forEach((el) => ioBtns.observe(el));
    const update = () => setShow(window.scrollY > window.innerHeight * 0.9 && visible.size === 0);
    window.addEventListener('scroll', update, { passive: true });
    update();
    return () => { ioBlocks.disconnect(); ioBtns.disconnect(); window.removeEventListener('scroll', update); };
  }, []);
  if (!label) return null;
  return (
    <div className={`sticky-cta${show ? ' on' : ''}`} aria-hidden={!show}>
      {third && <a href={href3} className="sc-ny" tabIndex={show ? 0 : -1}>{label3}</a>}
      <a href={href} className="sc-main" tabIndex={show ? 0 : -1}>{label}</a>
      {label2 && <a href={href2} className="sc-alt" tabIndex={show ? 0 : -1}>{label2}</a>}
    </div>
  );
}
