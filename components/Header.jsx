'use client';
import { useEffect, useState } from 'react';

export default function Header({ site }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
  }, [open]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const close = () => setOpen(false);
  useEffect(() => {
    const el = document.querySelector('.chips');
    if (!el || el.scrollWidth <= el.clientWidth) return;
    const t1 = setTimeout(() => el.scrollTo({ left: 120, behavior: 'smooth' }), 900);
    const t2 = setTimeout(() => el.scrollTo({ left: 0, behavior: 'smooth' }), 1700);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);
  const [now, setNow] = useState(null);
  useEffect(() => setNow(Date.now()), []);
  const nav = site.nav.filter((n) => !n.until || now === null || now <= new Date(n.until + 'T23:59:59').getTime());

  return (
    <header className={`header${scrolled ? ' scrolled' : ''}${open ? ' open' : ''}`}>
      <div className="wrap header-row">
        <a href="#hero" className="logo" onClick={close}>
          {site.logo ? <img src={site.logo} alt={site.title} /> : site.title}
        </a>
        <nav className="nav" aria-label="Меню">
          <ul>
            {nav.map((item, i) => (
              <li key={i} className={item.children && item.children.length ? 'has-sub' : ''}>
                <a href={item.href} onClick={close}>{item.label}</a>
                {item.children && item.children.length > 0 && (
                  <ul className="sub">
                    {item.children.filter((c) => c.href && c.href !== '#').map((c, j) => (
                      <li key={j}><a href={c.href} onClick={close}>{c.label}</a></li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <button type="button" className="menu-label" onClick={() => setOpen(!open)} aria-hidden="true" tabIndex={-1}>{open ? 'Закрыть' : 'Меню'}</button>
        <button type="button" className="burger" aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
                aria-expanded={open} onClick={() => setOpen(!open)}>
          <span></span><span></span>
        </button>
      </div>
      <nav className="chips" aria-label="Разделы">
        {nav.map((item, i) => (
          <a key={i} href={item.href} className="chip" onClick={close}>{item.label}</a>
        ))}
      </nav>
    </header>
  );
}
