# Wipe & Wash

Website for **Wipe & Wash**, a solar panel cleaning service in Karachi, Pakistan.
Live address: https://www.wipeandwash.com (hosted on Hostinger). Vercel is only used to show previews to the client.

Built with React 19 and Vite 7. It is a single page with sections, no router and no database.

## Commands

```powershell
npm install        # first time only
npm run dev        # local site at http://localhost:5173
npm run lint       # checks the code for mistakes (should print nothing)
npm run build      # makes the production site in the dist/ folder
npm run preview    # shows the built site locally
npm run images     # makes small WebP pictures from the originals (see "Pictures")
```

## Project structure

```text
index.html                      Page title, description, social preview tags and Google business data (JSON-LD)
public/                         Copied as-is to the live site
  .htaccess                     Hostinger settings: https + www redirect, security headers, caching
  robots.txt, sitemap.xml       For search engines (update the date in sitemap.xml when content changes)
  api/send-quote.php            Sends a backup email of each quote request (Hostinger only, see "Quote form")
  images/                       Pictures
  videos/                       hero.mp4, hero-mobile.mp4 and the four process videos
scripts/optimize-images.mjs     Makes WebP versions of pictures
src/
  main.jsx                      React entry point
  App.jsx                       Order of the page sections
  content.js                    Business details and page text (phone, email, address, hours, steps, results, FAQs)
  areas.js                      List of Karachi areas for the calculator and quote form drop-downs
  icons.jsx                     SVG icons
  index.css                     Site-wide styles
  lib/panelWasher.js            The "wash the panel" canvas game
  components/
    layout/                     Header.jsx, Footer.jsx
    sections/                   Hero, Stats, WashDemo, Process, Impact, Results, WhyChoose, Reviews, ContactSection
    Calculator/                 Solar loss calculator (Calculator.jsx and Calculator.css)
```

Page order (top to bottom): Hero (video), Stats, WashDemo ("Try it yourself"), Process, Calculator, Impact,
Results, Why Choose, Reviews, FAQ + quote form, Footer.

## Where to change things

| I want to change | Edit |
| --- | --- |
| Phone, WhatsApp number, email, address, opening hours, Facebook/Instagram | `src/content.js` (`site`). Also update the same details in `index.html` (JSON-LD) |
| Karachi areas in the drop-downs | `src/areas.js` (sorted automatically; visitors can also pick "Other area in Karachi" and type theirs) |
| Process steps, results (before/after), FAQs | `src/content.js` |
| Reviews widget | `src/components/sections/Reviews.jsx` (`SK` block: embed id from SociableKit) |
| Quote form fields or messages | `src/components/sections/ContactSection.jsx` |
| Calculator numbers (4.65 kWh per kW per day, loss %, default rate) | `src/components/Calculator/Calculator.jsx` |
| Colours, spacing, responsive rules | `src/index.css` (calculator: `Calculator.css`) |
| Page title, description, link preview, schema | `index.html` |

Keep every phone number, email, address and opening hours the same on the page, in `content.js` and in the JSON-LD of `index.html`.

## Pictures and videos

- Put originals in `public/images/` and run `npm run images`. It creates `.webp` files next to them
  (process steps and results at 800/1000 px wide, logos as `logo-600.webp`). Then use the `.webp` names in `content.js`.
- `hero.jpg` stays a JPG (video poster and social preview). `logo.png` stays a PNG (favicon and Google).
- Hero videos: `hero.mp4` (about 720p) for big screens and `hero-mobile.mp4` (about 480p) for phones. Keep them small
  (a few MB). They load only after the page has finished loading.
- Browsers keep pictures for 30 days, so give a picture a new file name when you replace it.

## Quote form

The form always opens WhatsApp first. It also posts a copy to `/api/send-quote.php`, which emails the request.

1. Open `public/api/send-quote.php` and set `TO_EMAIL` and `FROM_EMAIL` (a mailbox on the domain, created in Hostinger hPanel > Emails).
2. After upload, test it:
   ```powershell
   Invoke-RestMethod -Method Post -Uri https://www.wipeandwash.com/api/send-quote.php -ContentType 'application/json' -Body '{"name":"Test","phone":"03201234567","capacity":"10 kW","location":"DHA"}'
   ```
   The answer should be `ok : True` and an email should arrive.

On Vercel previews and on `npm run dev` this script does not exist, so only WhatsApp opens. That is expected.

## Working with Git

1. Make a branch for each change (`feature/...` or `fix/...`).
2. Commit small steps with clear messages, then push. Vercel builds a preview link for the branch.
3. When the client agrees, merge the branch into `main`.

## Putting the site live on Hostinger

1. In Hostinger, make sure the domain has a web hosting plan with PHP, the domain points to it and the free SSL is on.
2. Set `TO_EMAIL` and `FROM_EMAIL` in `public/api/send-quote.php`.
3. Run `npm run build`.
4. Upload the **contents** of the `dist/` folder (not the folder itself) into `public_html`, including the hidden `.htaccess`.
5. Check:
   - `https://www.wipeandwash.com` opens, and `http://wipeandwash.com` redirects to it.
   - The quote form test above works.
   - The Console (F12) shows no red errors. The `Content-Security-Policy-Report-Only` messages tell which sources
     must be allowed before switching to the blocking `Content-Security-Policy`.
   - Add the site in Google Search Console and submit `https://www.wipeandwash.com/sitemap.xml`.
   - Run Google PageSpeed Insights, Google Rich Results Test and securityheaders.com on the live address.

## Before every release

- `npm run lint` prints nothing and `npm run build` finishes without errors.
- Look at the site on a phone-sized window and a desktop window.
- Images have alt text, there is only one H1 on the page, and new sections have a heading.