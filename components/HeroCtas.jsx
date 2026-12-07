'use client';
import { useEffect, useState } from 'react';

// Кнопки первого экрана: одна главная + тонкие ссылки.
// Пока идёт акция (promoUntil) — главная акционная, после — «Записаться».
export default function HeroCtas({ promo, main, links = [] }) {
  const [promoOn, setPromoOn] = useState(!!promo);
  useEffect(() => {
    if (promo && promo.until && Date.now() > new Date(promo.until + 'T23:59:59').getTime()) setPromoOn(false);
  }, [promo]);
  const primary = promoOn ? promo : main;
  const rest = promoOn ? [main, ...links] : links;
  return (
    <div className="hero-ctas">
      {primary && <a href={primary.link} className="btn btn-wine hero-main">{primary.label}</a>}
      <div className="hero-links">
        {rest.filter(Boolean).map((l, i) => <a key={i} href={l.link}>{l.label} →</a>)}
      </div>
    </div>
  );
}
