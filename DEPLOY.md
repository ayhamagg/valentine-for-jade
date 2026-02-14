# Putting your Valentine site online

You want a link Jade can open from her laptop or phone. Here are the **easiest and cheapest** options.

---

## Option A: Free hosting + optional custom domain (recommended)

### 1. Host for free

**Vercel** (easiest):

1. Go to [vercel.com](https://vercel.com) and sign up (free, with GitHub or email).
2. Click **Add New → Project** and import your folder (or push the `valentine-for-jade` folder to a GitHub repo and import that).
3. Leave settings as default. Deploy.
4. You get a free URL like: `valentine-for-jade-xxx.vercel.app`. Share that link with Jade.

**Netlify** (alternative):

1. Go to [netlify.com](https://netlify.com), sign up.
2. Drag and drop your **entire** `valentine-for-jade` folder (with `index.html` inside) into the Netlify dashboard.
3. You get a URL like: `random-name-123.netlify.app`. Share it.

No code changes needed. Both work great on desktop and phone.

### 2. Custom domain (~$10–12/year, optional)

If you want something like `forjade.com` or `valentines-for-jade.com`:

1. Buy a domain from **Namecheap**, **Google Domains**, or **Cloudflare** (about $10–12/year).
2. In Vercel or Netlify, open your project → **Settings → Domains** → add your domain and follow the instructions (add the DNS records they show you at your domain registrar).
3. After DNS updates (often 5–30 minutes), your site will open at your custom domain.

---

## Option B: GitHub Pages (free, no account beyond GitHub)

1. Create a new repo on GitHub (e.g. `valentine-for-jade`).
2. Upload all the files from your folder (index.html, styles.css, script.js, and the audio, images, video folders with your files).
3. Go to the repo **Settings → Pages** → Source: **Deploy from a branch** → branch: `main` (or `master`) → folder: **/ (root)** → Save.
4. Your site will be at: `https://yourusername.github.io/valentine-for-jade/`.

---

## Checklist before you share the link

- [ ] Add your **music** in the `audio` folder (e.g. `playlist.mp3` or multiple tracks).
- [ ] Add your **photos** in `images` and update `index.html` gallery if you use more than 3.
- [ ] Edit the **love letter** text in `index.html` to your own words.
- [ ] Set the **countdown** date in `script.js` (line with `countdownTarget`) to when you’ll see her next.
- [ ] Optionally add a **video** in the `video` folder or use a YouTube embed (see comments in `index.html`).
- [ ] Optionally add more **reveal messages** and **quiz questions** in `index.html`.

Once that’s done, deploy with Vercel or Netlify and send Jade the link. She can open it from her laptop or phone.
