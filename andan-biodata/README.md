# Matrimonial Biodata – Andan

A static website (HTML + CSS + JavaScript) with no backend, no database and no paid services.

## Files

All files sit together in one folder (no sub-folders), so uploading to GitHub is simple:
drag all of them in at once.

- `index.html` – all your details (English + Kannada)
- `style.css` – colours, fonts, layout
- `main.js` – WhatsApp number, photo viewer, PDF download
- `html2pdf.bundle.min.js` – free PDF library
- `photo-main.jpg`, `photo-2.jpg` … `photo-6.jpg` – your photos
- `favicon.svg` – browser-tab icon
- `*.woff2` – fonts (incl. Kannada)

---

## Language dropdown

Visitors choose **English** or **ಕನ್ನಡ** at the top right. The site remembers the choice,
and the PDF downloads in the selected language.

- English link: https://andanm.github.io
- Link that opens in Kannada: https://andanm.github.io/?lang=kn

In `index.html`, each English text is inside `<span class="en">…</span>` with the Kannada
version right after it inside `<span class="kn" lang="kn">…</span>`. Update both when you change a detail.

## 1. Photos

Six of your photos are already in place. To change one later, upload your new photo, keeping these exact names (lower-case, `.jpg`):

| File | What it is |
|---|---|
| `photo-main.jpg` | Primary photo. Shown large on the website and in the PDF. Use a portrait (vertical) photo. |
| `photo-2.jpg` to `photo-6.jpg` | Gallery photos |

Tips:
- Portrait photos at a **4:5 ratio** (for example 1000 × 1250 px) look best. Other sizes are cropped neatly and never stretched.
- Keep each file under about **500 KB** so the site stays fast. The free site https://squoosh.app can shrink them.
- **Fewer photos:** open `index.html`, find the gallery and delete a whole `<figure class="g-item">…</figure>` line.
- **More photos:** copy one of those lines and change the file name, for example to `photo-7.jpg`.
- If you save a photo as `.png` or `.jpeg`, change the file name in `index.html` to match.

## 2. Update your details later

Open `index.html` in any text editor (Notepad, TextEdit or VS Code) and change the text between `<td>` and `</td>`. For example:

```html
<tr><th>Designation</th><td>Lead - Revenue Operations</td></tr>
```

**Kannada:** every detail has a Kannada version right after it, inside `<span class="kn" lang="kn">…</span>`. When you change a detail, update both languages:

```html
<tr><th>Height<span class="kn" lang="kn">ಎತ್ತರ</span></th><td>180 cm<span class="kn" lang="kn">180 ಸೆಂ.ಮೀ.</span></td></tr>
```

If a detail needs no Kannada line (for example a date), leave the span out.

The PDF is built from the website automatically, so you never need to edit it separately.

- **Phone numbers:** change both the visible number and the `tel:` link, for example `href="tel:+918970550550"`.
- **WhatsApp number or message:** edit the top two lines of `main.js`. The number must include the country code and have no `+` or spaces.
- **Colours:** edit the `:root` block at the top of `style.css`.
- After editing, upload the changed files again (see section 3). The live site updates within about a minute.

## 3. Publish the site for free

### Option A: Netlify Drop (easiest, no coding)
1. Go to https://app.netlify.com/drop and create a free account.
2. Drag the whole **`biodata`** folder onto the page.
3. You get a link like `https://random-name.netlify.app`. Under **Site configuration → Change site name** you can rename it, for example to `andan-biodata.netlify.app`.
4. **To update later:** open the site in Netlify, go to **Deploys**, and drag the updated folder in again.

### Option B: GitHub Pages
1. Create a free account at https://github.com.
2. Click **New repository**, name it (for example `andan-biodata`), make it **Public** and click **Create**.
3. Click **uploading an existing file**, then drag in everything **inside** the `biodata` folder. `index.html` must be at the top level. Click **Commit changes**.
4. Open **Settings → Pages**. Under *Build and deployment*, choose **Deploy from a branch**, then select `main` and `/ (root)`. Click **Save**.
5. After 1–2 minutes the site is live at `https://YOUR-USERNAME.github.io/andan-biodata/`.
6. **To update later:** open the file on GitHub, click the ✏️ pencil icon, edit and commit. To change a photo, use **Add file → Upload files** with the same file name.

### After publishing (SEO and link previews)
In `index.html`, replace the three `YOUR-SITE-URL` placeholders with your real address, for example `andan-biodata.netlify.app`. WhatsApp link previews will then show your primary photo.

**Privacy note:** the page shows your phone numbers and birth details publicly. If you don't want it to appear in Google search results, so that only people with the link find it, change
`<meta name="robots" content="index, follow">` to `<meta name="robots" content="noindex, nofollow">`.

## 4. Connect a custom domain (optional and **not free**)

A name like `andanbiodata.in` must be bought from a registrar such as GoDaddy, Namecheap, Hostinger or Cloudflare. It usually costs a few hundred to about ₹1,500 a year, and renewal prices are often higher than the first year. Hosting itself stays free.

**Netlify:** go to **Domain management → Add a domain**, enter your domain, and follow the DNS records Netlify shows you. Usually that is an `A` record pointing to Netlify's load balancer and a `CNAME` for `www`. Add these at your registrar. HTTPS is set up automatically.

**GitHub Pages:** go to **Settings → Pages → Custom domain** and enter the domain. At your registrar, add:
- `A` records for `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
- `CNAME` for `www` → `YOUR-USERNAME.github.io`

Then tick **Enforce HTTPS**. DNS changes can take a few minutes up to 24–48 hours. Check the GitHub and Netlify help pages for the current values before you add them.

## 5. How the PDF button works

- It builds a one-page A4 biodata in the language the visitor selected with your primary photo, all details and both phone numbers, then downloads it as `Andan-M-Gunasagar-Matrimonial-Biodata.pdf`.
- It runs entirely in the visitor's browser, with no server and no API.
- If the PDF library ever fails to load, the button opens the browser's print window instead. Choose **Save as PDF** there.
- On iPhone, the PDF may open in a preview first. Tap **Share → Save to Files**.
- **Test it after publishing.** Photos only appear in the PDF when the site is opened from a web address, not by double-clicking `index.html` on your computer.

## 6. Preview on your computer

Double-clicking `index.html` shows the page. For a full test including the PDF photo, run this inside the folder:

```
python -m http.server 8000
```

Then open http://localhost:8000
