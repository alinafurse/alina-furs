// Лента фото: листается пальцем, без скриптов.
export default function Slider({ slides }) {
  return (
    <div className="photo-row" data-aos="fade">
      {slides.map((src, i) => (
        <img key={i} src={src} alt="" loading="lazy" />
      ))}
    </div>
  );
}
