import Lines from './Lines';
import Accent from './Accent';
import HeroCtas from './HeroCtas';

// Первый экран (режим «Вечер»): первый слайд — главный, остальные — карточки-«двери» ниже.
export default function Hero({ block }) {
  const [main, ...doors] = block.slides || [];
  if (!main) return null;
  const mode = ['sky', 'milk'].includes(block.mode) ? block.mode : 'evening';
  const light = mode !== 'evening';
  return (
    <section id={block.anchor || 'hero'} className={`hero ${mode}${light ? ' hero-light' : ''}`}>
      <div className="frame" aria-hidden="true"></div>
      <div className="wrap hero-grid">
        {block.photo && (
          <div className="hero-photo" data-aos="fade">
            <img src={block.photo} alt="Алина Фурс" />
          </div>
        )}
        <div className="hero-text">
          {block.kicker && <div className="kicker">{block.kicker}</div>}
          <h1 className="h1"><Accent text={main.title} /></h1>
          {block.gifts && (
            <p className="hero-gifts"><span className="hg-in">
              {block.gifts.split('·').map((g, i) => <span key={i}>{g.trim()}</span>)}
            </span></p>
          )}
          <span className="gold-line" aria-hidden="true"></span>
          {main.text && <p className="hero-lead"><Lines text={main.text} /></p>}
          {block.trust && (
            <ul className="hero-trust">
              {block.trust.split('·').map((t, i) => <li key={i}>{t.trim()}</li>)}
            </ul>
          )}
          <HeroCtas
            promo={block.promoLabel ? { label: block.promoLabel, link: block.promoLink, until: block.promoUntil } : null}
            main={main.buttonLabel ? { label: main.buttonLabel, link: main.buttonLink } : null}
            links={block.button2Label ? [{ label: block.button2Label, link: block.button2Link }] : []}
          />
          {block.quote && (
            <figure className="hero-quote">
              <blockquote>«{block.quote}»</blockquote>
              {block.quoteBy && <figcaption>{block.quoteBy}</figcaption>}
            </figure>
          )}
        </div>
      </div>
      {doors.length > 0 && (
        <div className="wrap doors">
          {doors.map((s, i) => (
            <a key={i} href={s.buttonLink || '#'} className="door" data-aos="fade-up" data-aos-delay={100 * i}>
              <span className="num">{String(i + 1).padStart(2, '0')}</span>
              <h3><Accent text={s.title} /></h3>
              {s.text && <p><Lines text={s.text} /></p>}
              <span className="more">{s.buttonLabel || 'Узнать больше'} →</span>
            </a>
          ))}
        </div>
      )}
    </section>
  );
}
