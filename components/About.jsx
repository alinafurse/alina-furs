import Markdown from 'react-markdown';
import SectionTitle from './SectionTitle';

export default function About({ block }) {
  return (
    <section id={block.anchor} className="sec milk">
      <div className="wrap">
        <SectionTitle title={block.title} subtitle={block.subtitle} />
        <div className="two-col">
          <div className="md" data-aos="fade-up">
            <Markdown>{block.left}</Markdown>
            {block.buttonLabel && (
              <a href={block.buttonLink || '#'} className="btn btn-wine">{block.buttonLabel}</a>
            )}
          </div>
          <div className="box md" data-aos="fade-up" data-aos-delay="100">
            <Markdown>{block.rightIntro}</Markdown>
            <ul className="dots">
              {(block.bullets || []).map((b, i) => <li key={i}>{b}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
