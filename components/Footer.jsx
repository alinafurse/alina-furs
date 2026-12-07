export default function Footer({ footer, logo }) {
  const socials = (footer.socials || []).filter((s) => s.url);
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="foot-name">{footer.siteName}</div>
        {footer.description && <p className="foot-desc">{footer.description}</p>}
        {socials.length > 0 && (
          <div className="foot-socials">
            {socials.map((s, i) => (
              <a key={i} href={s.url} target="_blank" rel="noopener noreferrer">{s.label || s.icon}</a>
            ))}
          </div>
        )}
        <span className="gold-line" aria-hidden="true"></span>
        {footer.disclaimer && <p className="foot-disc">{footer.disclaimer}</p>}
        <div className="foot-copy">
          © {footer.copyrightName}{footer.credits ? ` · ${footer.credits}` : ''}
          {footer.privacyLink && <> · <a href={footer.privacyLink}>Политика конфиденциальности</a></>}
        </div>
      </div>
    </footer>
  );
}
