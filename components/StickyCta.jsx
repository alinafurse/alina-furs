'use client';
import { useEffect, useState } from 'react';

// Кнопка «Записаться» внизу экрана на телефоне: после первого экрана, прячется на ценах и в финале.
export default function StickyCta({ label, href }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const hideOn = Array.from(document.querySelectorAll('.prices, .cta, .footer, .cons-text .btn, .rec-foot .btn, .en-card .btn'));
    const visible = new Set();
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
      update();
    }, { threshold: 0.15 });
    hideOn.forEach((el) => io.observe(el));
    const update = () => setShow(window.scrollY > window.innerHeight * 0.9 && visible.size === 0);
    window.addEventListener('scroll', update, { passive: true });
    update();
    return () => { io.disconnect(); window.removeEventListener('scroll', update); };
  }, []);
  if (!label) return null;
  return (
    <a href={href} className={`sticky-cta${show ? ' on' : ''}`} aria-hidden={!show} tabIndex={show ? 0 : -1}>{label}</a>
  );
}
