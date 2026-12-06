import Accent from './Accent';

export default function SectionTitle({ title, subtitle, kicker }) {
  if (!title && !subtitle) return null;
  return (
    <div className="sec-head" data-aos="fade-up">
      {kicker && <div className="kicker">{kicker}</div>}
      {title && <h2 className="h2"><Accent text={title} /></h2>}
      <span className="gold-line" aria-hidden="true"></span>
      {subtitle && <p className="lead">{subtitle}</p>}
    </div>
  );
}
