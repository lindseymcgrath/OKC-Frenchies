import fs from 'fs';
import path from 'path';

const SITE_URL = 'https://okcfrenchies.com';
const TODAY = new Date().toISOString().slice(0, 10);

const slugify = (s) =>
  String(s || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const STATIC_ROUTES = [
  { path: '/', priority: '1.0', changefreq: 'daily' },
  { path: '/french-bulldog-puppies-for-sale', priority: '0.95', changefreq: 'daily' },
  { path: '/mini-english-bulldog-puppies-for-sale', priority: '0.95', changefreq: 'daily' },
  { path: '/french-bulldog-stud-service', priority: '0.9', changefreq: 'weekly' },
  { path: '/french-bulldog-coat-color-genetics', priority: '0.85', changefreq: 'weekly' },
  { path: '/french-bulldog-breeding-protocol', priority: '0.85', changefreq: 'weekly' },
  { path: '/reproduction', priority: '0.85', changefreq: 'weekly' },
  { path: '/buyer-education', priority: '0.85', changefreq: 'weekly' },
  { path: '/scam-prevention-checklist', priority: '0.85', changefreq: 'monthly' },
  { path: '/french-bulldog-vs-mini-english-bulldog', priority: '0.9', changefreq: 'monthly' },
  { path: '/flight-nanny-delivery', priority: '0.9', changefreq: 'monthly' },
  { path: '/nursery-feed', priority: '0.85', changefreq: 'daily' },
  { path: '/reviews', priority: '0.8', changefreq: 'weekly' },
  { path: '/french-bulldog-breeding-blog', priority: '0.85', changefreq: 'weekly' },
  { path: '/puppy-inquiry-form', priority: '0.8', changefreq: 'monthly' },
  { path: '/application', priority: '0.8', changefreq: 'monthly' }
];

async function generateSitemap() {
  console.log('Generating sitemap.xml...');

  const puppiesDataPath = path.resolve(process.cwd(), 'src/data/puppies.json');
  const studsDataPath = path.resolve(process.cwd(), 'src/data/studs.json');
  const blogDataPath = path.resolve(process.cwd(), 'src/data/blog.json');

  const puppies = fs.existsSync(puppiesDataPath)
    ? JSON.parse(fs.readFileSync(puppiesDataPath, 'utf8'))
    : [];
  const studs = fs.existsSync(studsDataPath)
    ? JSON.parse(fs.readFileSync(studsDataPath, 'utf8'))
    : [];
  const posts = fs.existsSync(blogDataPath)
    ? JSON.parse(fs.readFileSync(blogDataPath, 'utf8'))
    : [];

  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
  xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;

  const pushUrl = (loc, changefreq, priority) => {
    xml += `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${TODAY}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>\n`;
  };

  STATIC_ROUTES.forEach((route) => {
    pushUrl(`${SITE_URL}${route.path}`, route.changefreq, route.priority);
  });

  puppies.forEach((dog) => {
    const slug = slugify(dog.name);
    if (!slug) return;
    const isMini = String(dog.breed || '').toLowerCase().includes('mini');
    const base = isMini
      ? '/mini-english-bulldog-puppies-for-sale'
      : '/french-bulldog-puppies-for-sale';
    const statusLower = String(dog.status || '').toLowerCase();
    const isActive = statusLower === 'available' || statusLower === 'pending';
    pushUrl(`${SITE_URL}${base}/${slug}`, isActive ? 'daily' : 'weekly', isActive ? '0.9' : '0.6');
  });

  studs.forEach((dog) => {
    const slug = slugify(dog.name);
    if (!slug) return;
    pushUrl(`${SITE_URL}/french-bulldog-stud-service/${slug}`, 'weekly', '0.85');
  });

  posts.forEach((post) => {
    const slug = String(post.id || slugify(post.title)).toLowerCase();
    if (!slug) return;
    pushUrl(`${SITE_URL}/french-bulldog-breeding-blog/${encodeURIComponent(slug)}`, 'monthly', '0.8');
  });

  xml += `</urlset>\n`;

  const publicDir = path.join(process.cwd(), 'public');
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  const dest = path.join(publicDir, 'sitemap.xml');
  fs.writeFileSync(dest, xml);
  const totalUrls = STATIC_ROUTES.length + puppies.length + studs.length + posts.length;
  console.log(`Success! Sitemap generated at ${dest} with ${totalUrls} URLs.`);
}

generateSitemap();
