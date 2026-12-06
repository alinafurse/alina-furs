import Accent from './Accent';
import SectionTitle from './SectionTitle';

export default function Cards({ block }) {
  return (
    <section id={block.anchor} className="sec sand">
      <div className="wrap">
        <SectionTitle kicker={block.kicker} title={block.title} subtitle={block.subtitle} />
        <div className="cards">
          {(block.cards || []).map((c, i) => {
            const inner = (
              <>
                <span className="num">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="h4"><Accent text={c.title} /></h3>
                <p>{c.text}</p>
              </>
            );
            return c.link ? (
              <a key={i} href={c.link} className="card" data-aos="fade-up" data-aos-delay={(i % 3) * 100}>{inner}</a>
            ) : (
              <div key={i} className="card" data-aos="fade-up" data-aos-delay={(i % 3) * 100}>{inner}</div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
