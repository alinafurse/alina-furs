'use client';
import { useState } from 'react';
import Lines from './Lines';
import SectionTitle from './SectionTitle';

// Сборники (режим «Небо»): переключатели-таблетки + стеклянная карточка.
export default function Tabs({ block }) {
  const tabs = block.tabs || [];
  const [active, setActive] = useState(0);
  const t = tabs[active];
  return (
    <section id={block.anchor} className="sec sky">
      <div className="wrap">
        <SectionTitle kicker={block.kicker} title={block.title} subtitle={block.subtitle} />
        {block.soonBadge && <div className="soon-badge soon-light">{block.soonBadge}</div>}
        <div className="pills" role="tablist" data-aos="fade-up">
          {tabs.map((tb, i) => (
            <button key={i} type="button" role="tab" aria-selected={i === active}
                    className={`pill${i === active ? ' on' : ''}`} onClick={() => setActive(i)}>
              {tb.label}
            </button>
          ))}
        </div>
        {t && (
          <div className="glass tab-card" key={active}>
            {t.image && <div className="tab-img"><img src={t.image} alt="" style={t.imagePosition ? { objectPosition: t.imagePosition } : undefined} /></div>}
            <div className="tab-body">
              <h3 className="h3"><Lines text={t.heading} /></h3>
              {t.promise && <p className="tab-promise">{t.promise}</p>}
              {(t.list1 || []).length > 0 && t.list1Title && <h4 className="h4">{t.list1Title}</h4>}
              {(t.list1 || []).length > 0 && (
                <ul className="dots">
                  {t.list1.map((li, k) => <li key={k}>{li}</li>)}
                </ul>
              )}
              {t.listTitle && <h4 className="h4">{t.listTitle}</h4>}
              {(t.list2 || []).length > 0 && (
                <ul className="dots">
                  {t.list2.map((li, k) => <li key={k}>{li}</li>)}
                </ul>
              )}
              {(t.practices || []).length > 0 && (
                <div className="practices">
                  <h4 className="h4">Что внутри · {t.practices.length} практик</h4>
                  {t.practices.map((pr, k) => (
                    <details key={k}>
                      <summary>
                        <span className="pnum">{String(k + 1).padStart(2, '0')}</span>
                        <span className="ptitle">{pr.title}{pr.format && <em>{pr.format}</em>}</span>
                        <span className="plus" aria-hidden="true"></span>
                      </summary>
                      <p>{pr.text}</p>
                    </details>
                  ))}
                </div>
              )}
              {t.buttonLabel && (
                <a href={t.buttonLink || '#pricing'} className="btn btn-wine">{t.buttonLabel}</a>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
