// One-off migration: Squarespace backup (../backup) -> Astro content + public assets.
// Run from the site folder:  node scripts/migrate-squarespace.mjs
import fs from 'node:fs';
import path from 'node:path';
import * as cheerio from 'cheerio';
import TurndownService from 'turndown';

const BACKUP = path.resolve('../backup');
const OUT_BLOG = path.resolve('src/content/blog');
const PUB = path.resolve('public');
fs.mkdirSync(OUT_BLOG, { recursive: true });

const VIDEO_NAMES = {
  'f1c43565-b8b9-4d2f-a5ac-18ba0d9e1ebd': 'blog-enhancing-blender-workflows',
  '115b34f6-1294-45ae-ba5c-3514ab4ddeef': 'blog-3d-ml-workflow',
};
// Old Squarespace slugs that were auto-generated get readable ones.
const RENAME = {
  'ww9jhku5y6eacs4qccpavfx17wuo4p': 'design-ai-whats-next',
  'modelling-tutorial-jg54s': '3d-ml-workflow',
  'blog-post-title-two-6wmw7-wr6yf-n3rs2-5npe5-94s5z-gwst8-h8dy7': 'convergence-ii',
  'blog-post-title-two-6wmw7-wr6yf-n3rs2-5npe5-94s5z-gwst8': 'convergence-i',
  'blog-post-title-two-6wmw7-wr6yf-n3rs2-5npe5-94s5z': 'alignment',
  'blog-post-title-two-6wmw7-wr6yf-n3rs2-5npe5': 'measures-for-success-ii',
  'blog-post-title-two-6wmw7-wr6yf-n3rs2': 'measuring-success-i',
  'blog-post-title-two-6wmw7-wr6yf': 'memorable-voices-ii',
  'blog-post-title-two-6wmw7': 'memorable-voices-i',
  'blog-post-title-one-kgrxm': 'delivering-design',
  'blog-post-title-three-lf73y': 'learning-and-teaching',
  'rethinking-customer-support-triage-with-ai-a-case-study-for-subway-express': 'prototyping-an-ai-support-engine-part-1',
};
// Template placeholder excerpts Squarespace left behind.
const JUNK_EXCERPTS = ['It all begins with an idea.'];

const clean = (s) => decodeURIComponent(s.replace(/\+/g, ' '))
  .toLowerCase().replace(/[^a-z0-9.]+/g, '-').replace(/^-+|-+$/g, '');

function localiseImage(url, slug) {
  url = url.split('?')[0].replace(/\/$/, '');
  let src;
  if (url.includes('images.squarespace-cdn.com/content/')) {
    src = path.join(BACKUP, 'images', url.split('/content/')[1]);
  } else if (url.includes('static1.squarespace.com/static/')) {
    src = path.join(BACKUP, 'files', url.split('/').pop() + '.png');
  }
  if (!src || !fs.existsSync(src)) { console.warn('  missing image', url); return url; }
  const name = clean(path.basename(src));
  const rel = `/images/blog/${slug}/${name}`;
  fs.mkdirSync(path.join(PUB, path.dirname(rel)), { recursive: true });
  fs.copyFileSync(src, path.join(PUB, rel));
  return rel;
}

const td = new TurndownService({ headingStyle: 'atx', bulletListMarker: '-', codeBlockStyle: 'fenced', emDelimiter: '*' });
td.keep(['iframe', 'video']);
td.addRule('embed', {
  filter: (n) => n.nodeName === 'DIV' && n.getAttribute('class') === 'embed',
  replacement: (_c, n) => `\n\n${n.outerHTML}\n\n`,
});

function convertBody(html, slug) {
  const $ = cheerio.load(html, null, false);
  $('style, script, noscript').remove();
  // YouTube / Vimeo / other oEmbeds
  $('.sqs-video-wrapper[data-html]').each((_, el) => {
    const inner = cheerio.load($(el).attr('data-html'), null, false);
    const src = inner('iframe').attr('src') || '';
    const title = inner('iframe').attr('title') || 'Video';
    const clean = src.replace(/[?&]feature=oembed/, '');
    $(el).closest('.sqs-block').replaceWith(
      `<div class="embed"><iframe src="${clean}" title="${title.replace(/"/g, '&quot;')}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div>`);
  });
  // Squarespace-hosted video -> local mp4
  $('[data-config-video]').each((_, el) => {
    const cfg = JSON.parse($(el).attr('data-config-video'));
    const name = VIDEO_NAMES[cfg.systemDataId];
    if (!name) { console.warn('  unknown video', cfg.systemDataId); return; }
    fs.mkdirSync(path.join(PUB, 'media'), { recursive: true });
    fs.copyFileSync(path.join(BACKUP, 'videos', name + '.mp4'), path.join(PUB, 'media', name + '.mp4'));
    $(el).closest('.sqs-block').replaceWith(`<div class="embed embed--video"><video src="/media/${name}.mp4" controls playsinline preload="metadata"></video></div>`);
  });
  // Images
  $('img').each((_, el) => {
    const src = $(el).attr('data-src') || $(el).attr('data-image') || $(el).attr('src');
    if (!src || src.startsWith('data:')) { $(el).remove(); return; }
    $(el).replaceWith(`<img src="${localiseImage(src, slug)}" alt="${($(el).attr('alt') || '').replace(/"/g, '&quot;')}">`);
  });
  // Embedly-wrapped iframes -> direct embed
  $('iframe[src*="embedly.com"]').each((_, el) => {
    const u = new URL($(el).attr('src'), 'https://x');
    const src = (u.searchParams.get('src') || '').replace(/[?&]feature=oembed/, '');
    $(el).replaceWith(`<div class="embed"><iframe src="${src}" title="Video" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div>`);
  });
  $('figcaption').each((_, el) => { $(el).replaceWith(`<p><em>${$(el).text().trim()}</em></p>`); });
  // Squarespace stores paragraph breaks as <br><br> inside one <p>.
  const html2 = $.html().replace(/(?:<br\s*\/?>\s*){2,}/gi, '</p><p>');
  let md = td.turndown(html2);
  md = md.replace(/\n{3,}/g, '\n\n').replace(/[ \t]+\n/g, '\n').trim();
  return md;
}

const yaml = (s) => JSON.stringify(String(s ?? '').trim());
const redirects = [];
const list = JSON.parse(fs.readFileSync(path.join(BACKUP, 'pages/blog-1.json'), 'utf8')).items.map((i) => i.urlId);
const files = fs.readdirSync(path.join(BACKUP, 'pages/blog-1')).filter((f) => f.endsWith('.json'));
for (const f of files) {
  const oldSlug = f.replace(/\.json$/, '');
  const item = JSON.parse(fs.readFileSync(path.join(BACKUP, 'pages/blog-1', f), 'utf8')).item;
  const slug = RENAME[oldSlug] || oldSlug;
  console.log(`${oldSlug} -> ${slug}`);
  const date = new Date(item.publishOn || item.addedOn).toISOString().slice(0, 10);
  let excerpt = cheerio.load(item.excerpt || '').text().replace(/\s+/g, ' ').trim();
  if (JUNK_EXCERPTS.includes(excerpt) || /^Photo by/i.test(excerpt)) excerpt = '';
  // static1.squarespace.com asset URLs here are Squarespace's grey stand-in thumbnail, not a real cover.
  const cover = item.assetUrl && !item.assetUrl.includes('static1.squarespace.com') ? localiseImage(item.assetUrl, slug) : '';
  const body = convertBody(item.body || '', slug);
  if (!excerpt) {
    const firstPara = body.split('\n\n').find((p) => /^[A-Za-z"“]/.test(p) && p.length > 60) || '';
    excerpt = firstPara.replace(/[*_`#>\[\]]/g, '').replace(/\(.*?\)/g, '').replace(/\s+/g, ' ').slice(0, 180).replace(/\s\S*$/, '') + '…';
  }
  const fm = [
    '---',
    `title: ${yaml(item.title)}`,
    `date: ${date}`,
    `description: ${yaml(excerpt)}`,
    cover ? `cover: ${yaml(cover)}` : null,
    `draft: ${list.includes(oldSlug) ? 'false' : 'true'}`,
    `legacyUrl: ${yaml('/blog-1/' + oldSlug)}`,
    '---',
  ].filter(Boolean).join('\n');
  fs.writeFileSync(path.join(OUT_BLOG, slug + '.md'), `${fm}\n\n${body}\n`);
  redirects.push({ source: '/blog-1/' + oldSlug, destination: '/blog/' + slug });
}
fs.writeFileSync('scripts/blog-redirects.json', JSON.stringify(redirects, null, 2));
console.log(files.length, 'posts written');
