import rss from '@astrojs/rss';
import { client } from '../lib/microcms';

export async function GET() {
  const news = await client.getAllContents({
    endpoint: 'news',
  });

  news.sort(
    (a, b) =>
      new Date(b.date).getTime() -
      new Date(a.date).getTime()
  );

  return rss({
    title: 'AWA CYCLOCROSS NEWS',
    description: '阿波シクロクロス公式サイトの最新情報',
    site: 'https://awa-cyclocross.jp',
    items: news.map((item) => ({
      title: item.title,
      pubDate: new Date(item.date),
      link: `/news/${item.id}/`,
    })),
    customData: '<language>ja</language>',
  });
}