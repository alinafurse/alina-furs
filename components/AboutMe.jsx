import Markdown from 'react-markdown';
import Lines from './Lines';
import Slider from './Slider';
import SectionTitle from './SectionTitle';

export default function AboutMe({ block }) {
  return (
    <section id={block.anchor} className="sec milk">
      <div className="wrap">
        <SectionTitle kicker={block.kicker} title={block.title} subtitle={block.subtitle} />
        {block.slides && block.slides.length > 0 && <Slider slides={block.slides} />}
        <div className="two-col about-me">
          <figure className="quote" data-aos="fade-up">
            <blockquote><Lines text={block.quote} /></blockquote>
            <figcaption>
              {block.photo && <img src={block.photo} alt="" />}
              <span><b>{block.name}</b>{block.role && <em>{block.role}</em>}</span>
            </figcaption>
          </figure>
          <div className="md" data-aos="fade-up" data-aos-delay="100">
            <Markdown>{block.text}</Markdown>
          </div>
        </div>
        {(block.stats || []).length > 0 && (
          <div className="stats" data-aos="fade-up">
            {block.stats.map((s, i) => (
              <div key={i} className="stat"><b>{s.value}</b><span>{s.label}</span></div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
