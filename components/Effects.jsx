'use client';
import { useEffect, useState } from 'react';

// Плавное появление блоков, просмотр отзывов крупно, кнопка «наверх».
export default function Effects() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    let lightbox;
    let cancelled = false;
    (async () => {
      const AOS = (await import('aos')).default;
      const GLightbox = (await import('glightbox')).default;
      if (cancelled) return;
      AOS.init({ duration: 700, easing: 'ease-out', once: true, offset: 40 });
      lightbox = GLightbox({ selector: '.glightbox' });
    })();
    const onScroll = () => setShowTop(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => {
      cancelled = true;
      window.removeEventListener('scroll', onScroll);
      if (lightbox) lightbox.destroy();
    };
  }, []);

  return (
    <a href="#" className={`to-top${showTop ? ' on' : ''}`} aria-label="Наверх"
       onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>↑</a>
  );
}
