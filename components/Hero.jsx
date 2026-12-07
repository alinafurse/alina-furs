import Lines from './Lines';
import Accent from './Accent';
import TimedLink from './TimedLink';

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
          <div className="btn-row">
            {main.buttonLabel && main.isVideo && (
              <a href={main.buttonLink} className="glightbox btn btn-ghost">
                <span className="play" aria-hidden="true">▶</span>{main.buttonLabel}
              </a>
            )}
            {block.promoLabel && (
              <TimedLink until={block.promoUntil} href={block.promoLink || '#'} className="btn btn-gold">{block.promoLabel}</TimedLink>
            )}
            {main.buttonLabel && !main.isVideo && (
              <a href={main.buttonLink} className={`btn ${light ? 'btn-wine' : 'btn-gold'}`}>{main.buttonLabel}</a>
            )}
            {block.button2Label && (
              <a href={block.button2Link || '#'} className="btn btn-ghost">{block.button2Label}</a>
            )}
          </div>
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
