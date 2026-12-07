import Markdown from 'react-markdown';
import Accent from './Accent';

// Личная работа (режим «Вечер»).
export default function Consultation({ block }) {
  return (
    <section id={block.anchor} className="sec evening">
      <div className="frame" aria-hidden="true"></div>
      <div className="wrap cons-grid">
        <div className="cons-text" data-aos="fade-up">
          {block.kicker && <div className="kicker">{block.kicker}</div>}
          <h2 className="h2"><Accent text={block.heading} /></h2>
          <span className="gold-line" aria-hidden="true"></span>
          <p className="lead">{block.text}</p>
          {block.body && <div className="md cons-body"><Markdown>{block.body}</Markdown></div>}
          {block.buttonLabel && (
            <a href={block.buttonLink || '#'} className="btn btn-gold">{block.buttonLabel}</a>
          )}
          {block.afterButton && <p className="after-btn">{block.afterButton}</p>}
        </div>
        <div className="steps">
          {(block.items || []).map((it, i) => (
            <div key={i} className="step" data-aos="fade-up" data-aos-delay={100 * i}>
              <span className="num">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="h4"><Accent text={it.title} /></h3>
                <p>{it.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
