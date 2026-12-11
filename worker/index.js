// Точный счётчик посещений: каждый заход на страницу пишется в Cloudflare Analytics Engine,
// дальше отдаём статику сайта как обычно. Ботов и превью ссылок не считаем.
const BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|whatsapp|telegram|vkshare|embedly|headless|lighthouse|pingdom|uptime/i;

export default {
  async fetch(request, env, ctx) {
    try {
      const url = new URL(request.url);
      const ua = request.headers.get('user-agent') || '';
      const accept = request.headers.get('accept') || '';
      const isPage = request.method === 'GET' && accept.includes('text/html') && !/\.[a-z0-9]{2,5}$/i.test(url.pathname);
      if (isPage && !BOT.test(ua) && env.VISITS) {
        let ref = '';
        try { ref = new URL(request.headers.get('referer') || '').hostname; } catch (e) {}
        if (ref === url.hostname) ref = '(внутри сайта)';
        const device = /mobile|iphone|android/i.test(ua) ? 'mobile' : 'desktop';
        const app = /Instagram/i.test(ua) ? 'Instagram' : /FBAN|FBAV/i.test(ua) ? 'Facebook' : /Telegram/i.test(ua) ? 'Telegram' : '';
        env.VISITS.writeDataPoint({
          blobs: [url.pathname, ref, (request.cf && request.cf.country) || '', device, url.searchParams.get('src') || '', app],
          doubles: [1],
          indexes: [url.pathname.slice(0, 32)],
        });
      }
    } catch (e) {}
    const res = await env.ASSETS.fetch(request);
    const out = new Response(res.body, res);
    out.headers.set('x-visit-counter', 'on');
    return out;
  },
};
