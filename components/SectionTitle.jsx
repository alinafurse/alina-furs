import Accent from './Accent';
import Lines from './Lines';

export default function SectionTitle({ title, subtitle, kicker }) {
  if (!title && !subtitle) return null;
  return (
    <div className="sec-head" data-aos="fade-up">
      {kicker && <div className="kicker">{kicker}</div>}
      {title && <h2 className="h2"><Accent text={title} /></h2>}
      <span className="gold-line" aria-hidden="true"></span>
      {subtitle && <p className="lead"><Lines text={subtitle} /></p>}
    </div>
  );
}
