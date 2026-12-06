import Markdown from 'react-markdown';
import SectionTitle from './SectionTitle';

// Энерготерапия / чистки (режим «Небо»): история слева, как работает и как получить — справа.
export default function Energy({ block }) {
  return (
    <section id={block.anchor} className="sec sky">
      <div className="wrap">
        <SectionTitle kicker={block.kicker} title={block.title} subtitle={block.subtitle} />
        <div className="two-col energy">
          <div className="md" data-aos="fade-up"><Markdown>{block.body}</Markdown></div>
          <div className="glass en-card" data-aos="fade-up" data-aos-delay="100">
            {block.howTitle && <h3 className="h4">{block.howTitle}</h3>}
            {block.how && <div className="md en-how"><Markdown>{block.how}</Markdown></div>}
            {(block.access || []).length > 0 && (
              <>
                <h3 className="h4">{block.accessTitle || 'Как получить'}</h3>
                <ul className="en-access">
                  {block.access.map((a, i) => (
                    <li key={i}><b>{a.title}</b><span>{a.text}</span></li>
                  ))}
                </ul>
              </>
            )}
            {block.buttonLabel && <a href={block.buttonLink || '#'} className="btn btn-wine">{block.buttonLabel}</a>}
          </div>
        </div>
      </div>
    </section>
  );
}
