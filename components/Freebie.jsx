import SectionTitle from './SectionTitle';

// Бесплатный старт: лид-магниты → Telegram.
export default function Freebie({ block }) {
  return (
    <section id={block.anchor} className="sec sky">
      <div className="wrap">
        <SectionTitle kicker={block.kicker} title={block.title} subtitle={block.subtitle} />
        <div className="free-grid">
          {(block.items || []).map((it, i) => (
            <a key={i} href={it.link} target="_blank" rel="noopener noreferrer" className="glass free-card" data-aos="fade-up" data-aos-delay={100 * i}>
              {it.tag && <div className="kicker">{it.tag}</div>}
              <h3 className="h3">{it.title}</h3>
              {it.text && <p>{it.text}</p>}
              <span className="btn btn-wine">{it.button || 'Забрать'}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
