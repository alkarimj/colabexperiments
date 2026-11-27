// One-off: convert the (password-protected) Squarespace case-study pages saved in ../backup/pages
// into src/content/projects/*.md. Downloads their images into ../backup/images and public/images/work/<slug>/.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import * as cheerio from 'cheerio';
import TurndownService from 'turndown';
import { extract } from './extract-squarespace-page.mjs';

const BACKUP = path.resolve('../backup');
const PROJECTS = [
  { file: 'augment-1', slug: 'alignment', title: 'Alignment', number: '01', order: 1, shape: 'sun', summary: "A unified persona framework for Cloudera's design teams, extended with AI-assisted research synthesis." },
  { file: 'augment', slug: 'augment', title: 'Augment', number: '02', order: 2, shape: 'halftone', summary: "Designing an AI SQL assistant inside HUE, Cloudera's open-source SQL editor." },
  { file: 'new-page-1-2', slug: 'emerging', title: 'Emerging', number: '03', order: 3, shape: 'pearl', summary: "A more approachable way to discover, evaluate and deploy models in Cloudera's machine learning service." },
  { file: 'new-page-1', slug: 'reinvention', title: 'Reinvention', number: '04', order: 4, shape: 'cube', summary: 'Reimagining BMO InvestorLine, the self-directed investing platform, from discovery through launch.' },
  { file: 'new-page', slug: 'discovery', title: 'Discovery', number: '06', order: 6, shape: 'rings', home: false, summary: 'An enterprise image access management feature for Docker Hub, from discovery to delivery.' },
  { file: 'upgrade', slug: 'upgrade', title: 'Upgrade', number: '07', order: 7, shape: 'halftone', home: false, summary: "Concepts and future-state solutions to grow adoption of RBC's wealth experiences." },
];

const td = new TurndownService({ headingStyle: 'atx', bulletListMarker: '-', emDelimiter: '*' });
td.keep(['iframe']);
const clean = (s) => decodeURIComponent(s.replace(/\+/g, ' ')).toLowerCase().replace(/[^a-z0-9.]+/g, '-').replace(/^-+|-+$/g, '');
const yaml = (s) => JSON.stringify(String(s ?? '').trim());
const block = (s) => '|\n' + s.trim().split('\n').map((l) => '  ' + l).join('\n');

function localImage(url, slug) {
  url = url.split('?')[0];
  const rel = url.split('/content/')[1];
  const backupFile = path.join(BACKUP, 'images', rel);
  if (!fs.existsSync(backupFile)) {
    fs.mkdirSync(path.dirname(backupFile), { recursive: true });
    execFileSync('curl', ['-sSfL', '--retry', '3', url, '-o', backupFile]);
  }
  let name = clean(path.basename(backupFile));
  if (!/\.(png|jpe?g|gif|webp|svg)$/i.test(name)) {
    // Some Squarespace uploads have no extension; add one from the file's signature.
    const h = fs.readFileSync(backupFile).subarray(0, 12);
    const ext = h.toString('ascii', 8, 12) === 'WEBP' ? 'webp' : h[0] === 0x89 ? 'png' : h[0] === 0xff ? 'jpg' : h.toString('ascii', 0, 3) === 'GIF' ? 'gif' : 'bin';
    name += '.' + ext;
  }
  const pub = `/images/work/${slug}/${name}`;
  fs.mkdirSync(path.dirname('public' + pub), { recursive: true });
  fs.copyFileSync(backupFile, 'public' + pub);
  return pub;
}

function htmlToMd(html) {
  const $ = cheerio.load(html, null, false);
  let s = $.html().replace(/(?:<br\s*\/?>\s*){1,}(?=\s*<\/p>)/gi, '').replace(/(?:<br\s*\/?>\s*){2,}/gi, '</p><p>');
  return td.turndown(s).replace(/ /g, ' ').replace(/\n{3,}/g, '\n\n').trim();
}

function embedHtml(iframeHtml) {
  const $ = cheerio.load(iframeHtml, null, false);
  let src = $('iframe').attr('src') || '';
  src = src.replace(/[?&]feature=oembed/, '');
  const figma = /figma\.com/.test(src);
  const title = $('iframe').attr('title') || (figma ? 'Figma file' : 'Video');
  return `<div class="embed${figma ? ' embed--figma' : ''}"><iframe src="${src}" title="${title.replace(/"/g, '&quot;')}" loading="lazy" allowfullscreen></iframe></div>`;
}

for (const p of PROJECTS) {
  const blocks = extract(path.join(BACKUP, 'pages', p.file + '.html'));
  const meta = {};
  const sections = [];           // { heading, parts: [] }
  let current = null;
  let pendingImages = [];        // images waiting to be grouped
  const flushImages = () => {
    if (pendingImages.length && current) current.parts.push(pendingImages.join('\n'));
    pendingImages = [];
  };
  let first = true;
  for (const b of blocks) {
    if (b.type === 'html') {
      const $ = cheerio.load(b.html, null, false);
      const text = $.root().text().replace(/\s+/g, ' ').trim();
      if (first) { first = false; if (text.length < 40) continue; }   // page title
      if (/^(Project Length|Role|Year|Related Links)/i.test(text)) {
        // meta block: <p><strong>Label</strong><br>value</p>
        $('p').each((_, el) => {
          const label = $(el).find('strong').first().text().replace(/\s+/g, ' ').trim().toLowerCase();
          $(el).find('strong').first().remove();
          const valueHtml = ($(el).html() || '').replace(/^\s*(<br\s*\/?>\s*)+/i, '');
          if (!label) return;
          if (label === 'related links') meta[label] = [htmlToMd(`<p>${valueHtml.replace(/<br\s*\/?>/gi, ' · ')}</p>`).replace(/[\s·]+$/, '')];
          else meta[label] = [cheerio.load(valueHtml, null, false).root().text().replace(/\s+/g, ' ').trim()];
        });
        continue;
      }
      const h = $('h1, h2, h3, h4').first();
      const isSectionStart = b.col <= 4 && h.length && $.root().children().first().is(h);
      if (isSectionStart) {
        flushImages();
        const heading = h.text().replace(/\s+/g, ' ').trim();
        h.remove();
        current = { heading, parts: [htmlToMd($.html())] };
        sections.push(current);
      } else {
        // caption / side text: "Title - text" -> **Title** — text
        let md = htmlToMd(b.html);
        md = md.replace(/^(?:\*\*)?([^*\n]{2,60}?)(?:\*\*)?\s+[-–]\s+/, '**$1** — ');
        flushImages();
        current?.parts.push(md);
      }
    } else if (b.type === 'image') {
      let alt = (b.alt || '').replace(/[\[\]]/g, '').trim();
      if (/\.(png|jpe?g|gif|webp)$/i.test(alt) || /^[\w+()-]+$/.test(alt) && alt.includes('+')) alt = '';
      const src = localImage(b.src, p.slug);
      if (b.gallery && alt.length > 40) {
        // Gallery slide with a caption: show the caption under the image.
        flushImages();
        const m = alt.match(/^(.{2,60}?)\s+[-–]\s+(.*)$/);
        const short = m ? m[1] : '';
        current?.parts.push(`![${short || alt.slice(0, 80)}](${src})\n\n${m ? `***${m[1]} —*** *${m[2]}*` : `*${alt}*`}`);
      } else {
        pendingImages.push(`![${alt}](${src})`);
      }
    } else if (b.type === 'embed' || b.type === 'oembed') {
      flushImages();
      current?.parts.push(embedHtml(b.html));
    } else if (b.type === 'button' && b.href) {
      flushImages();
      current?.parts.push(`[${b.text || 'View'} ↗](${b.href})`);
    }
  }
  flushImages();

  // Squarespace sometimes repeats a section (same heading); merge any new parts into the first copy.
  for (let i = sections.length - 1; i > 0; i--) {
    const prev = sections.slice(0, i).find((o) => o.heading.toLowerCase() === sections[i].heading.toLowerCase());
    if (!prev) continue;
    for (const part of sections[i].parts) if (part && !prev.parts.includes(part)) prev.parts.push(part);
    sections.splice(i, 1);
  }
  const overviewIdx = sections.findIndex((s) => /^overview$/i.test(s.heading));
  const overview = overviewIdx >= 0 ? sections.splice(overviewIdx, 1)[0] : null;
  const overviewMd = overview ? overview.parts.filter(Boolean).join('\n\n') : '';
  const firstSentence = (overviewMd.split('\n\n')[0] || '').replace(/[*_\[\]]/g, '').match(/^.*?[.!?](\s|$)/)?.[0].trim() || '';
  const year = (meta.year || [])[0];
  const length = (meta['project length'] || [])[0];
  const links = (meta['related links'] || []).filter((l) => !/^n\/?a$/i.test(l));
  const body = sections.map((s) => `## ${s.heading}\n\n${s.parts.filter(Boolean).join('\n\n')}`).join('\n\n');
  const fm = [
    '---',
    `title: ${yaml(p.title)}`,
    `number: ${yaml(p.number)}`,
    `order: ${p.order}`,
    `shape: ${p.shape}`,
    `showOnHome: ${p.home === false ? 'false' : 'true'}`,
    `summary: ${yaml(p.summary || firstSentence)}`,
    meta.role ? `role: ${yaml(meta.role.join(' '))}` : null,
    (year || length) ? `timeline: ${yaml([year, length].filter(Boolean).join(' · '))}` : null,
    `overview: ${block(overviewMd + (links.length ? `\n\n**Related links:** ${links.join(' · ')}` : ''))}`,
    'metrics: []',
    'draft: false',
    `legacyUrl: ${yaml('/' + p.file)}`,
    '---',
  ].filter(Boolean).join('\n');
  fs.writeFileSync(`src/content/projects/${p.slug}.md`, `${fm}\n\n${body.trim()}\n`);
  console.log(p.slug, '|', sections.length + (overview ? 1 : 0), 'sections |', Object.keys(meta).join(', '));
}
