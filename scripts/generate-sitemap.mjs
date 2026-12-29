import { writeFile } from 'node:fs/promises'
import { blogPosts } from '../src/data/blogPosts.js'

const siteUrl = 'https://sophiapro.store'
const currentDate = new Date().toISOString().slice(0, 10)

const staticPages = [
  { path: '/', lastmod: currentDate, changefreq: 'weekly', priority: '1.0' },
  { path: '/pricing', lastmod: currentDate, changefreq: 'weekly', priority: '0.9' },
  { path: '/setup', lastmod: currentDate, changefreq: 'monthly', priority: '0.8' },
  { path: '/blog', lastmod: currentDate, changefreq: 'weekly', priority: '0.8' },
  { path: '/faq', lastmod: currentDate, changefreq: 'monthly', priority: '0.7' },
  { path: '/contact', lastmod: currentDate, changefreq: 'monthly', priority: '0.7' },
  { path: '/about', lastmod: currentDate, changefreq: 'monthly', priority: '0.5' },
  { path: '/terms', lastmod: currentDate, changefreq: 'yearly', priority: '0.4' },
  { path: '/privacy', lastmod: currentDate, changefreq: 'yearly', priority: '0.4' },
]

const urls = [
  ...staticPages,
  ...blogPosts.map((post) => ({
    path: `/blog/${post.slug}`,
    lastmod: post.date,
    changefreq: 'monthly',
    priority: '0.7',
  })),
]

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    ({ path, lastmod, changefreq, priority }) =>
      `  <url>
    <loc>${siteUrl}${path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`

await writeFile(new URL('../public/sitemap.xml', import.meta.url), xml, 'utf8')
console.log(`Generated sitemap.xml with ${urls.length} URLs`)
