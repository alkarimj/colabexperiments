// Build step: encrypt the protected part of case-study pages.
// The password comes from the CASE_STUDY_PASSWORD environment variable (a GitHub secret in CI)
// and is never written to the output. Content is encrypted with AES-256-GCM using a key derived
// from the password (PBKDF2-SHA256); the browser decrypts it after the visitor enters the password.
import fs from 'node:fs';
import path from 'node:path';
import { webcrypto as crypto } from 'node:crypto';
import { fileURLToPath } from 'node:url';

export const START = '<i hidden data-protect="start"></i>';
export const END = '<i hidden data-protect="end"></i>';
const ITERATIONS = 310000;
const b64 = (buf) => Buffer.from(buf).toString('base64');

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(path.join(dir, e.name)) : e.name.endsWith('.html') ? [path.join(dir, e.name)] : []);
}

export default function protect() {
  return {
    name: 'protect-case-studies',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const files = walk(root).filter((f) => fs.readFileSync(f, 'utf8').includes(START));
        if (!files.length) return;
        const password = process.env.CASE_STUDY_PASSWORD;
        if (!password) {
          throw new Error(
            'CASE_STUDY_PASSWORD is not set, so the protected case studies would be published unencrypted. ' +
            'Set it as a GitHub Actions secret (or an environment variable when building locally).');
        }
        const salt = crypto.getRandomValues(new Uint8Array(16));
        const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveKey']);
        const key = await crypto.subtle.deriveKey(
          { name: 'PBKDF2', salt, iterations: ITERATIONS, hash: 'SHA-256' }, base,
          { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
        for (const file of files) {
          const html = fs.readFileSync(file, 'utf8');
          const a = html.indexOf(START), b = html.indexOf(END);
          if (a < 0 || b < a) throw new Error(`Protect markers broken in ${file}`);
          const secret = html.slice(a + START.length, b);
          const iv = crypto.getRandomValues(new Uint8Array(12));
          const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(secret));
          const payload = JSON.stringify({ v: 1, salt: b64(salt), iter: ITERATIONS, iv: b64(iv), ct: b64(ct) });
          const out = html.slice(0, a) + `<script type="application/json" id="cs-payload">${payload}</script>` + html.slice(b + END.length);
          fs.writeFileSync(file, out);
        }
        logger.info(`Encrypted ${files.length} protected page(s).`);
      },
    },
  };
}
