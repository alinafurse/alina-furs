import SectionTitle from './SectionTitle';

// Отзывы: скриншоты колонками, по нажатию открываются крупно.
export default function Gallery({ block }) {
  return (
    <section id={block.anchor} className="sec sand">
      <div className="wrap">
        <SectionTitle kicker={block.kicker} title={block.title} subtitle={block.subtitle} />
        <div className="reviews" data-aos="fade-up">
          {(block.items || []).map((it, i) => (
            <a key={i} href={it.image} data-gallery="reviews" className="glightbox review">
              <img src={it.image} alt="Отзыв" loading="lazy" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
