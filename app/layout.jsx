import './main.css';
import site from '../content/site.json';
import theme from '../content/theme.json';
import home from '../content/home.json';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Effects from '../components/Effects';
import ChatButton from '../components/ChatButton';
import StickyCta from '../components/StickyCta';

const SITE_URL = 'https://alina-furs.alinafurse.workers.dev';
const DESCRIPTION = 'Алина Фурс — психолог и проводник для женщин. Личные сессии онлайн и сборники практик: любовь к себе, отношения, ресурсное состояние.';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: site.title,
  description: DESCRIPTION,
  icons: { icon: [{ url: '/img/favicon.ico' }, { url: '/img/icon-512.png', type: 'image/png', sizes: '512x512' }], apple: '/img/apple-touch-icon.png' },
  openGraph: {
    type: 'website',
    locale: 'ru_RU',
    url: SITE_URL,
    siteName: 'Алина Фурс',
    title: 'Алина Фурс — пора взять своё',
    description: DESCRIPTION,
    images: [{ url: '/img/og.jpg', width: 1200, height: 630, alt: 'Алина Фурс — психолог и проводник' }],
  },
  twitter: { card: 'summary_large_image', images: ['/img/og.jpg'] },
};

const HEX = /^#[0-9a-fA-F]{3,8}$/;
const PATH = /^\/[\w\/.\-]+$/;

// Turns the colors chosen in the admin panel into CSS variables (values are validated first).
function themeCss(t) {
  const map = {
    accentColor: ['--wine'],
    textColor: ['--ink'],
    headingColor: ['--heading'],
    backgroundColor: ['--milk'],
    navColor: ['--nav'],
    navHoverColor: ['--nav-hover'],
    darkSectionColor: ['--wine-deep'],
  };
  let root = '';
  for (const [key, vars] of Object.entries(map)) {
    if (HEX.test(t[key] || '')) vars.forEach((v) => (root += `${v}:${t[key]};`));
  }
  if (PATH.test(t.heroBackground || '')) root += `--hero-bg-image:url("${t.heroBackground}");`;
  return `html:root{${root}}`;
}

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <head>
        <meta name="theme-color" content="#5b2433" />
        <meta name="build" content="2026-12-11a" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Inter:wght@300;400;500&display=swap"
        />
        <link rel="stylesheet" href="/vendor/aos/aos.css" />
        <link rel="stylesheet" href="/vendor/glightbox/css/glightbox.min.css" />
        <style dangerouslySetInnerHTML={{ __html: themeCss(theme) }} />
      </head>
      <body className={['sky', 'milk'].includes((home.blocks[0] || {}).mode) ? 'hero-is-light' : ''}>
        <Header site={site} />
        {children}
        <Footer footer={site.footer} />
        <ChatButton chat={site.chatButton} accent="#5b2433" />
        <StickyCta label={site.stickyLabel} href={site.stickyLink} label2={site.sticky2Label} href2={site.sticky2Link} label3={site.sticky3Label} href3={site.sticky3Link} until3={site.sticky3Until} />
        <Effects />
        {/* GoatCounter — точный счётчик каждого захода, без cookie */}
        <script data-goatcounter="https://alinafurse.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>
        {/* Cloudflare Web Analytics — статистика посещений без cookie */}
        <script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "365d68f2e0d7478882562734d2bfe699"}'></script>
      </body>
    </html>
  );
}
