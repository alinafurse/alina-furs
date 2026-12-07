import SectionTitle from './SectionTitle';

// «Узнаёшь себя?» — запросы колонками.
export default function Recognize({ block }) {
  const cols = block.columns || [];
  return (
    <section id={block.anchor} className="sec milk">
      <div className="wrap">
        <SectionTitle kicker={block.kicker} title={block.title} subtitle={block.subtitle} />
        <div className={`rec-grid n${cols.length}`}>
          {cols.map((c, i) => (
            <div key={i} className="rec-col" data-aos="fade-up" data-aos-delay={100 * i}>
              <h3 className="h4">{c.title}</h3>
              <ul className="dots">
                {(c.items || []).map((it, k) => <li key={k}>{it}</li>)}
              </ul>
            </div>
          ))}
        </div>
        {(block.note || block.buttonLabel) && (
          <div className="rec-foot" data-aos="fade-up">
            {block.note && <p className="lead">{block.note}</p>}
            {block.buttonLabel && <a href={block.buttonLink || '#'} className="btn btn-wine">{block.buttonLabel}</a>}
            {block.afterButton && <p className="after-btn">{block.afterButton}</p>}
          </div>
        )}
      </div>
    </section>
  );
}
