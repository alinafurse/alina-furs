import SectionTitle from './SectionTitle';

// Цены. Режим: «Вечер» (бордо, по умолчанию) или «Молоко» (светлый) — чтобы не сливаться с соседним блоком.
export default function Pricing({ block }) {
  const mode = block.mode === 'milk' ? 'milk' : 'evening';
  const plans = block.plans || [];
  return (
    <section id={block.anchor} className={`sec prices ${mode}`}>
      {mode === 'evening' && <div className="frame" aria-hidden="true"></div>}
      <div className="wrap">
        <SectionTitle kicker={block.kicker} title={block.title} subtitle={block.subtitle} />
        {block.soonBadge && <div className="soon-badge">{block.soonBadge}</div>}
        {(block.perks || []).length > 0 && (
          <ul className="perks" data-aos="fade-up">
            {block.perks.map((pk, i) => <li key={i}><b>{pk.title}</b>{pk.text && <span>{pk.text}</span>}</li>)}
          </ul>
        )}
        <div className={`plans n${plans.length}`}>
          {plans.map((p, i) => (
            <div key={i} className={`plan${p.featured ? ' featured' : ''}`} data-aos="fade-up" data-aos-delay={100 * i}>
              {p.badge && <span className="badge">{p.badge}</span>}
              <div className="kicker">{p.name}</div>
              <div className="price">
                {p.oldPrice && <s>{p.oldPrice}</s>}
                <b>{p.price}</b><span className="cur">{p.currency}</span>
                {p.unit && <span className="unit">{p.unit}</span>}
              </div>
              {p.highlight && <div className="plan-hl">{p.highlight}</div>}
              <ul className="dashes">
                {(p.features || []).map((f, k) => <li key={k}>{f}</li>)}
              </ul>
              {p.buttonLabel && (
                <a href={p.buttonLink || '#'}
                   className={`btn ${p.featured === (mode === 'evening') ? 'btn-wine' : 'btn-gold'}`}>{p.buttonLabel}</a>
              )}
            </div>
          ))}
        </div>
        {block.note && <p className="plans-note" style={{ whiteSpace: "pre-line" }}>{block.note}</p>}
        {block.soonText && (
          <div className="soon" data-aos="fade-up">
            <p className="soon-t">{block.soonText}</p>
            {block.soonButton && <a href={block.soonLink} target="_blank" rel="noopener noreferrer" className={`btn ${mode === 'evening' ? 'btn-gold' : 'btn-wine'}`}>{block.soonButton}</a>}
          </div>
        )}
      </div>
    </section>
  );
}
