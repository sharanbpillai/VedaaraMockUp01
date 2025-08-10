const fs = require('fs')
const urls = [
  '/',
  '/products',
  '/about',
  '/export-compliance',
  '/sustainability',
  '/contact'
]
const baseUrl = 'https://www.vedaaraexports.com' // replace with real domain before running

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url>\n    <loc>${baseUrl + u}</loc>\n  </url>`).join('\n')}\n</urlset>`

fs.writeFileSync('public/sitemap.xml', sitemap)
console.log('sitemap.xml generated at public/sitemap.xml')
