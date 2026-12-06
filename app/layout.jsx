import './main.css';
import site from '../content/site.json';
import theme from '../content/theme.json';
import home from '../content/home.json';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Effects from '../components/Effects';
import ChatButton from '../components/ChatButton';

export const metadata = {
  title: site.title,
  description: site.footer && site.footer.description,
  icons: { icon: '/img/favicon.ico', apple: '/img/apple-touch-icon.png' },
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
        <Effects />
      </body>
    </html>
  );
}
