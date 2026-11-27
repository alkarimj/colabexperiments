# alkarimjadavji.com

A static portfolio built with [Astro](https://astro.build), hosted on Firebase Hosting and edited in [Pages CMS](https://pagescms.org).

## Everyday editing (no code)

1. Go to **https://app.pagescms.org** and sign in with GitHub.
2. Open the `colabexperiments` repository (branch `main`).
3. Use the left sidebar:
   - **Blog posts**: *Add an entry*, fill in title, date, short description, optional cover image and video link, then write the post. Tick **Hide this post** to keep it as a draft.
   - **Case studies**: one entry per page. Sections you leave empty are hidden. Paste a Figma share link into **Figma link** and a YouTube or Vimeo link into **Video**. Under **More sections**, start each section with a *Heading 2*; the six migrated case studies use this. Turn off **Show a card on the home page** to keep a page online by link only (Discovery and Upgrade are set up this way).
   - **Site settings**: name, headline, About text, skills, email, links, portrait, and the **spot colour** (acid green, vermilion, ultramarine, pink, or black and white).
4. Click **Save**. Pages CMS commits the change to GitHub, and the GitHub Action publishes the site in about 2 minutes.

Videos: paste a YouTube, Vimeo or Figma link into any *video* field. To host your own MP4, upload it under **Media → Videos** and use its path, e.g. `/media/my-clip.mp4`.

## One-time setup

1. **Firebase project.** The site deploys to the Firebase project `alkarimjportfolio-90c8f` (set in `site/.firebaserc`). In the [Firebase console](https://console.firebase.google.com), open that project and click **Build → Hosting → Get started** once.
2. **Connect GitHub.** From the `site` folder on a computer with Node.js, run:
   ```
   npm install -g firebase-tools
   firebase login
   firebase init hosting:github
   ```
   Answer: repository `alkarimj/Karim-protfolio`; build script `npm ci && npm run build`; deploy on merge to `main`: **yes**.
   The command adds a secret called `FIREBASE_SERVICE_ACCOUNT_<PROJECT_ID>` to GitHub and writes its own workflow files.
   Keep the two workflows already in `.github/workflows/` (they build from the `site/` folder), and either rename the secret to
   `FIREBASE_SERVICE_ACCOUNT` or change that name in both workflow files. Delete the duplicate workflows the command creates.
3. **Case-study password.** In GitHub, open the repository → **Settings → Secrets and variables → Actions → New repository secret**. Name it `CASE_STUDY_PASSWORD` and enter the password visitors should use. The site won't publish without it, so protected case studies can never go out unencrypted. To change the password later, update the secret and re-run the latest deploy under the **Actions** tab. Visitors then need the new password.
4. **Pages CMS.** At app.pagescms.org, install the Pages CMS GitHub app on this repository. It reads `.pages.yml` at the repo root.
5. **Domain.** In Firebase Hosting, click **Add custom domain**, add `www.alkarimjadavji.com` and `alkarimjadavji.com`, and copy the DNS records it gives you into your domain registrar.
6. **Contact form.** Create a free form at formspree.io (sign up with the email you want messages sent to), copy the form's endpoint (looks like `https://formspree.io/f/abcdwxyz`), and paste it into **Site settings → Contact form endpoint**. Your email address never appears on the site; until this is set, the form tells visitors to use LinkedIn.

## Password-protected case studies

Each case study has a **Password protected** switch, which is on by default and off for Motion & AI. On protected pages, everything below the title is encrypted when the site is built (AES-256, key derived from the password). The browser asks for the password and decrypts the page, and remembers it on that device. Protected pages are also hidden from search engines. This protects the text and the links to images. The image files themselves are public if someone already knows their exact address.

## Old URLs

`firebase.json` sends every old Squarespace address to its new page with a 301 redirect (for example `/blog-1/...` → `/blog/...`, `/augment-1` → `/work/alignment`, `/resume-download` → the résumé on Google Drive). Every old public URL has been checked against the Firebase emulator.

## For developers

```
cd site
npm install
npm run dev      # http://localhost:4321
CASE_STUDY_PASSWORD='…' npm run build    # outputs to dist/ (the password is required)
firebase emulators:start --only hosting --project demo-site   # test redirects locally
```

- Content: `src/content/blog/*.md`, `src/content/projects/*.md`, `src/data/settings.json`
- Design tokens and the halftone technique: `src/styles/global.css`. The spot colour comes from `data-spot` on `<html>`.
- `scripts/migrate-squarespace.mjs` (blog) and `scripts/migrate-case-studies.mjs` (case studies) converted the Squarespace backup (`../backup`) into markdown. They were run once and are kept for reference; running them again overwrites the content files.
