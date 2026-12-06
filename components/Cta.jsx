import Accent from './Accent';

// Финальный призыв перед подвалом (Вечер).
export default function Cta({ block }) {
  return (
    <section id={block.anchor} className="sec evening cta">
      <div className="frame" aria-hidden="true"></div>
      <div className="wrap cta-in" data-aos="fade-up">
        {block.kicker && <div className="kicker">{block.kicker}</div>}
        <h2 className="h2"><Accent text={block.title} /></h2>
        <span className="gold-line" aria-hidden="true"></span>
        {block.text && <p className="lead">{block.text}</p>}
        <div className="btn-row">
          {block.buttonLabel && <a href={block.buttonLink || '#'} className="btn btn-gold">{block.buttonLabel}</a>}
          {block.button2Label && <a href={block.button2Link || '#'} className="btn btn-ghost">{block.button2Label}</a>}
        </div>
      </div>
    </section>
  );
}
