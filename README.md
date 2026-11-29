# Maru Jobs — Local Job Portal

**Founder:** Ashok Maru  
**Tech Stack:** Static HTML, CSS, Vanilla JavaScript (zero build step, 100% free hosting compatible).

## Pages Included
- `index.html` — Home
- `about.html` — About Us
- `services.html` — Services
- `jobs.html` — Current Jobs (Live from Google Sheets — **no redeploy needed!**)
- `candidate-registration.html` — Candidate Registration (Google Form)
- `employer-request.html` — Employer Hiring Request (Google Form)
- `gallery.html` — Company Gallery
- `contact.html` — Contact Us + Google Maps
- `privacy-policy.html` — Privacy Policy
- `terms.html` — Terms & Conditions
- Floating **WhatsApp Chat Button** on every page

---

## 1. How to Update Current Jobs WITHOUT Redeploying
Your `jobs.html` page can load openings live from a **Google Sheet**:

1. Create a new Google Sheet with this exact header row in Row 1:
   `Title` | `Company` | `Location` | `Type` | `Salary` | `Experience` | `Category` | `Description` | `ApplyLink` | `Status`
2. Add your current job openings starting from Row 2.
   - Set `Status` to `Open` (set to `Closed` to hide a filled job without deleting the row).
   - Leave `ApplyLink` blank to automatically link to `candidate-registration.html`.
3. In Google Sheets, click **File → Share → Publish to web**.
4. Choose **Sheet1** and **Comma-separated values (.csv)**, then click **Publish**.
5. Copy the generated `.csv` link and paste it into `jobsSheetCsvUrl` inside `assets/js/config.js`.

From then on, whenever Ashok Maru adds, edits, or closes a job in Google Sheets, the live website updates automatically within a few minutes—**no code changes or redeploy required**.

---

## 2. Configure Forms, WhatsApp & Google Maps
Edit `assets/js/config.js` once:
- `whatsappNumber`: Your WhatsApp number with country code (e.g., `"919876543210"`).
- `candidateFormEmbedUrl` / `employerFormEmbedUrl`: Open your Google Form → **Send** → **`<>` Embed HTML** → copy the `src="..."` URL.
- `googleMapsEmbedUrl`: Open Google Maps → search your office → **Share → Embed a map** → copy the `src="..."` URL.
- Update `phoneDisplay`, `phoneHref`, `email`, and `address`.

---

## 3. Free Hosting & Free `marujobs.*` Domain Options
Since this is a pure static site, you can host it **100% free** with HTTPS and a free `marujobs.*` subdomain:

| Platform | Free Domain Option | How to Deploy |
|---|---|---|
| **Cloudflare Pages** (Recommended) | `https://marujobs.pages.dev` | Drag-and-drop this folder or connect a GitHub repo. |
| **Netlify** | `https://marujobs.netlify.app` | Drag-and-drop this folder in Netlify Drop. |
| **Vercel** | `https://marujobs.vercel.app` | Import from GitHub or run `npx vercel`. |
| **GitHub Pages** | `https://marujobs.github.io` | Push to a repo named `marujobs.github.io` and enable Pages. |

*(Note: Top-level domains like `.com` or `.in` are paid from registrars, but the `.pages.dev`, `.netlify.app`, `.vercel.app`, and `.github.io` subdomains above are completely free forever.)*
