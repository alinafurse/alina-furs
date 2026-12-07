'use client';
import { useEffect, useState } from 'react';
import Markdown from 'react-markdown';
import SectionTitle from './SectionTitle';

// Сезонный запуск (Вечер). Сам прячется после даты `until` (ГГГГ-ММ-ДД, включительно).
export default function NewYear({ block }) {
  const [expired, setExpired] = useState(false);
  useEffect(() => {
    if (!block.until) return;
    const end = new Date(block.until + 'T23:59:59');
    if (Date.now() > end.getTime()) setExpired(true);
  }, [block.until]);
  if (expired) return null;
  return (
    <section id={block.anchor} className="sec evening ny">
      <div className="frame" aria-hidden="true"></div>
      <div className="wrap">
        <SectionTitle kicker={block.kicker} title={block.title} subtitle={block.subtitle} />
        <div className="two-col ny-top">
          <div className="md" data-aos="fade-up"><Markdown>{block.body}</Markdown></div>
          <details className="ny-more" data-aos="fade-up" data-aos-delay="100">
            <summary>{block.moreLabel || 'Что будет на сессии'}<span className="plus" aria-hidden="true"></span></summary>
            <div className="ny-stages">
              {(block.stages || []).map((st, i) => (
                <div key={i} className="ny-stage">
                  <div className="kicker">{st.title}</div>
                  <ul className="dashes">{(st.items || []).map((it, k) => <li key={k}>{it}</li>)}</ul>
                </div>
              ))}
            </div>
          </details>
        </div>
        <div className="plans n2 ny-plans">
          {(block.plans || []).map((p, i) => (
            <div key={i} className={`plan${p.featured ? ' featured' : ''}`} data-aos="fade-up" data-aos-delay={100 * i}>
              {p.badge && <span className="badge">{p.badge}</span>}
              <div className="kicker">{p.name}</div>
              <div className="price"><b>{p.price}</b><span className="cur">{p.currency}</span>{p.unit && <span className="unit">{p.unit}</span>}</div>
              {p.client && <div className="plan-hl">{p.client}</div>}
              <ul className="dashes">{(p.features || []).map((f, k) => <li key={k}>{f}</li>)}</ul>
            </div>
          ))}
        </div>
        {block.note && <p className="plans-note">{block.note}</p>}
        {block.buttonLabel && (
          <div className="ny-cta"><a href={block.buttonLink} target="_blank" rel="noopener noreferrer" className="btn btn-gold">{block.buttonLabel}</a></div>
        )}
      </div>
    </section>
  );
}
