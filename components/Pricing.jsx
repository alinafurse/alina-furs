import SectionTitle from './SectionTitle';

// Цены (режим «Вечер»).
export default function Pricing({ block }) {
  return (
    <section id={block.anchor} className="sec evening">
      <div className="frame" aria-hidden="true"></div>
      <div className="wrap">
        <SectionTitle kicker={block.kicker} title={block.title} subtitle={block.subtitle} />
        <div className="plans">
          {(block.plans || []).map((p, i) => (
            <div key={i} className={`plan${p.featured ? ' featured' : ''}`} data-aos="fade-up" data-aos-delay={100 * i}>
              {p.badge && <span className="badge">{p.badge}</span>}
              <div className="kicker">{p.name}</div>
              <div className="price">
                {p.oldPrice && <s>{p.oldPrice}</s>}
                <b>{p.price}</b><span className="cur">{p.currency}</span>
                {p.unit && <span className="unit">{p.unit}</span>}
              </div>
              <ul className="dashes">
                {(p.features || []).map((f, k) => <li key={k}>{f}</li>)}
              </ul>
              {p.buttonLabel && (
                <a href={p.buttonLink || '#'} className={`btn ${p.featured ? 'btn-wine' : 'btn-gold'}`}>{p.buttonLabel}</a>
              )}
            </div>
          ))}
        </div>
        {block.note && <p className="plans-note">{block.note}</p>}
      </div>
    </section>
  );
}
