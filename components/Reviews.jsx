'use client';
import { useEffect, useState } from 'react';
import SectionTitle from './SectionTitle';
import Lines from './Lines';

// Отзывы текстом: карточки-цитаты, группы (личная работа / сборники) переключаются таблетками.
export default function Reviews({ block }) {
  const groups = (block.groups || []).filter((g) => (g.items || []).length);
  const [active, setActive] = useState(0);
  const [all, setAll] = useState(false);
  const g = groups[active];
  if (!g) return null;
  const limit = Number(block.limit) || 6;
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 759px)');
    const on = () => setMobile(mq.matches);
    on(); mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  const items = all || mobile ? g.items : g.items.slice(0, limit);
  return (
    <section id={block.anchor} className="sec sand">
      <div className="wrap">
        <SectionTitle kicker={block.kicker} title={block.title} subtitle={block.subtitle} />
        {groups.length > 1 && (
          <div className="pills" role="tablist">
            {groups.map((gr, i) => (
              <button key={i} type="button" role="tab" aria-selected={i === active}
                      className={`pill${i === active ? ' on' : ''}`} onClick={() => { setActive(i); setAll(false); }}>
                {gr.label}
              </button>
            ))}
          </div>
        )}
        <div className="rv-grid" key={active}>
          {items.map((it, i) => (
            <figure key={i} className={`rv${(it.images || []).length ? ' rv-shot' : ''}`}>
              {!(it.images || []).length && <span className="rv-q" aria-hidden="true">«</span>}
              {it.title && <h3 className="rv-title">{it.title}</h3>}
              {(it.images || []).length > 0 && (
                <div className="rv-imgs">
                  {it.images.map((src, k) => (
                    <a key={k} href={src} className="glightbox" data-gallery={`rv-${active}`}>
                      <img src={src} alt="Скриншот отзыва" loading="lazy" />
                    </a>
                  ))}
                </div>
              )}
              {it.text && <blockquote><Lines text={it.text} /></blockquote>}
              {it.tag && <figcaption>{it.tag}</figcaption>}
            </figure>
          ))}
        </div>
        {g.items.length > 1 && <div className="rv-hint">листай → · {g.items.length} отзывов</div>}
        {!all && g.items.length > limit && (
          <div className="rv-more">
            <button type="button" className="btn btn-wine" onClick={() => setAll(true)}>
              Ещё отзывы · {g.items.length - limit}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
