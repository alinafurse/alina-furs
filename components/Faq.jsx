import SectionTitle from './SectionTitle';

export default function Faq({ block }) {
  return (
    <section id={block.anchor} className="sec milk">
      <div className="wrap narrow">
        <SectionTitle kicker={block.kicker} title={block.title} subtitle={block.subtitle} />
        <div className="faq" data-aos="fade-up">
          {(block.items || []).map((it, i) => (
            <details key={i} open={i === 0}>
              <summary>{it.question}<span className="plus" aria-hidden="true"></span></summary>
              <div className="answer">{it.answer}{it.link && <><br /><a className="faq-link" href={it.link}>{it.linkLabel || 'Подробнее'} →</a></>}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
