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
            {t.image && <div className="tab-img"><img src={t.image} alt="" /></div>}
            <div className="tab-body">
              <h3 className="h3"><Lines text={t.heading} /></h3>
              <ul className="dots">
                {(t.list1 || []).map((li, k) => <li key={k}>{li}</li>)}
              </ul>
              {t.listTitle && <h4 className="h4">{t.listTitle}</h4>}
              {(t.list2 || []).length > 0 && (
                <ul className="dots">
                  {t.list2.map((li, k) => <li key={k}>{li}</li>)}
                </ul>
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
