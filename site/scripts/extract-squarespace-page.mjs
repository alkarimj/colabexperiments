// Extract the blocks of a Squarespace 7.1 (Fluid Engine) page in visual order.
// Usage: node scripts/extract-squarespace-page.mjs ../backup/pages/augment-1.html  -> JSON on stdout
import fs from 'node:fs';
import * as cheerio from 'cheerio';

export function extract(file) {
  const raw = fs.readFileSync(file, 'utf8');
  const $ = cheerio.load(raw);
  // Desktop grid positions from the inline CSS: .fe-block-<id> { grid-area: r1/c1/r2/c2 }
  const pos = {};
  const css = $('style').map((_, s) => $(s).html()).get().join('\n');
  for (const m of css.matchAll(/\.fe-block-([A-Za-z0-9_-]+)\s*\{[^}]*?grid-area:\s*(\d+)\s*\/\s*(\d+)/g)) {
    const media = css.lastIndexOf('@media', m.index);
    if (/^@media \(min-width: 768px\)/.test(css.slice(media, media + 30))) pos[m[1]] = [+m[2], +m[3]]; // last rule wins
  }
  const out = [];
  $('section.page-section').each((si, sec) => {
    if ($(sec).hasClass('gallery-section')) {
      $(sec).find('img').each((_, im) => {
        const src = $(im).attr('data-src') || $(im).attr('src');
        if (src && !out.some((o) => o.src === src)) out.push({ section: si, row: 0, col: 0, type: 'image', src, alt: $(im).attr('alt') || '', gallery: true });
      });
      return;
    }
    const blocks = [];
    $(sec).find('.fe-block').each((_, el) => {
      const cls = $(el).attr('class') || '';
      const id = (cls.match(/fe-block-([A-Za-z0-9_-]+)/) || [])[1];
      const [row, col] = pos[id] || [9999, 0];
      blocks.push({ row, col, el });
    });
    blocks.sort((a, b) => a.row - b.row || a.col - b.col);
    for (const { row, col, el } of blocks) {
      const b = $(el);
      const item = { section: si, row, col };
      const img = b.find('img').first();
      const vid = b.find('.sqs-video-wrapper[data-html]').first();
      const embed = b.find('.sqs-block-embed, [data-block-type="22"]').first();
      const native = b.find('[data-config-video]').first();
      if (b.find('.sqs-html-content').length) { item.type = 'html'; item.html = b.find('.sqs-html-content').first().html(); }
      else if (vid.length) { item.type = 'oembed'; item.html = vid.attr('data-html'); }
      else if (native.length) { item.type = 'video'; item.config = JSON.parse(native.attr('data-config-video')); }
      else if (img.length) { item.type = 'image'; item.src = img.attr('data-src') || img.attr('src'); item.alt = img.attr('alt') || ''; item.caption = b.find('figcaption').text().trim(); }
      else if (embed.length || b.find('iframe').length) { item.type = 'embed'; const d = embed.attr('data-block-json'); item.html = b.find('iframe').length ? $.html(b.find('iframe').first()) : (d ? JSON.parse(d).html : ''); }
      else if (b.find('a.sqs-block-button-element, .sqs-button-element--primary').length) { const a = b.find('a').first(); item.type = 'button'; item.text = a.text().trim(); item.href = a.attr('href'); }
      else { item.type = 'other'; item.text = b.text().replace(/\s+/g, ' ').trim().slice(0, 80); }
      out.push(item);
    }
  });
  return out;
}

if (import.meta.url === `file://${process.argv[1]}`) console.log(JSON.stringify(extract(process.argv[2]), null, 1));
