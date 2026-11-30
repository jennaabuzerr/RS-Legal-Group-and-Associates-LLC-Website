# Launch checklist

Work through this top to bottom before the site goes live. **Owner** says who does it: **Firm** (the attorneys), **Jenna**, or **Both**.

## 1. Accounts the firm must own

Every account below should be registered to a **firm email address**, with the firm as the owner and Jenna added as a collaborator. If Jenna ever steps away, the firm keeps everything.

| Account | What it's for | Owner |
|---|---|---|
| Domain registrar (e.g. Cloudflare, Namecheap, Squarespace Domains) | The web address | Firm |
| Vercel | Hosting | Firm (Jenna invited as a member) |
| GitHub | The site's code | Firm (repo transferred from Jenna, see step 9) |
| Web3Forms | Delivers contact form emails | Firm (key is tied to the firm's inbox) |
| Google Business Profile | Maps listing and reviews | Firm (already exists) |
| Google Search Console | Search performance and sitemap | Firm |
| Analytics (if added later) | Visitor stats | Firm |

Keep the logins in the firm's password manager, not only in someone's personal email.

## 2. Domain

- [ ] **Firm:** pick the domain name. Short, easy to say over the phone, ideally `.com`.
- [ ] **Firm:** buy it **in the firm's name and account**, with auto-renew on and WHOIS privacy on.
- [ ] **Both:** decide whether the main address is `www.` or the bare domain. We recommend `www.yourdomain.com`, with the bare domain redirecting to it.

## 3. Hosting (Vercel)

- [ ] **Jenna:** create the Vercel project from the GitHub repo. It reads `vercel.json`, so no build settings are needed.
- [ ] **Jenna:** add these environment variables for Production (see `.env.example`):
  - `VITE_WEB3FORMS_KEY`: the firm's Web3Forms key
  - `VITE_SITE_URL`: e.g. `https://www.yourdomain.com` (no trailing slash)
- [ ] **Jenna:** redeploy after adding them, because the variables are baked in at build time.

## 4. DNS and SSL

- [ ] **Jenna:** in Vercel, open Project → Settings → Domains and add both `yourdomain.com` and `www.yourdomain.com`.
- [ ] **Firm or Jenna:** at the registrar, add the DNS records Vercel shows on that screen. They are usually an `A` record for the bare domain and a `CNAME` for `www`. Copy them exactly from Vercel.
- [ ] **Jenna:** set the bare domain to **redirect** to `www`, using Vercel's redirect option on that domain.
- [ ] **Jenna:** wait for Vercel to show both domains as valid. SSL (the padlock) is issued automatically, usually within minutes, though DNS can take up to 48 hours.
- [ ] **Jenna:** check that `http://`, `https://`, bare and `www` all end up at `https://www.yourdomain.com`.

## 5. Content sweep

- [ ] **Jenna:** search the content for leftover placeholders. Anything in `[square brackets]` is unfinished:
  ```bash
  grep -rn "\[" src/content/*.json | grep -v _help
  ```
- [ ] **Firm:** send the headshots, attorney emails, Raed's education, the hero photo and the text for each practice area page.
- [ ] **Jenna:** add `public/images/og-default.jpg`, the image shown when the site is shared (1200 × 630 px, e.g. the logo on navy).
- [ ] **Jenna:** fill in `serviceArea` and the trust bar items in `site.json`, or remove the trust bar items the firm doesn't want.
- [ ] **Firm:** provide the footer attorney-advertising text (`footerDisclaimer` in `site.json`).

## 6. Attorney review (required)

- [ ] **Firm:** read **every page** and approve the wording.
- [ ] **Firm:** approve the Privacy Policy and Disclaimer, fill in the responsible attorney (Illinois Rule 7.2), and set the "Last updated" dates.
- [ ] **Firm:** approve the Google reviews shown on Home against Illinois Rule 7.1. Every review must be real and not misleading, and the disclaimer stays.
- [ ] **Firm:** confirm the facts in both bios, and that the Super Lawyers Rising Stars mention follows Super Lawyers' display rules.
- [ ] **Firm:** confirm nothing implies "specialist" or "expert" (Illinois Rule 7.4) and nothing promises results.

## 7. Contact form test

- [ ] **Jenna:** on the live site, submit the form with a real test message.
- [ ] **Firm:** confirm it arrived in the firm's inbox (check spam the first time) and mark it "not spam".
- [ ] **Jenna:** confirm the thank-you page shows "We will get back to you within 7 business days."
- [ ] **Jenna:** test once on a phone.
- [ ] **Firm:** decide who checks website inquiries daily. Later, these can feed into Clio.

## 8. Google

- [ ] **Firm:** in **Google Business Profile**, set the website link to the new domain.
  - Note: the listing's name is "Raed Shalabi Ltd" but the site says "RS Legal Group and Associates". Google ranks local businesses best when the name, address and phone match everywhere. Decide whether to update the listing name. That needs to reflect the firm's real legal or trade name.
- [ ] **Firm:** check that the address, phone and hours on the listing match the site exactly.
- [ ] **Jenna:** add the domain in **Google Search Console** (DNS verification) and submit `https://www.yourdomain.com/sitemap.xml`.
- [ ] **Jenna:** set `reviews.link.url` in `reviews.json` to the Google reviews link from the Business Profile, so the "Read more reviews on Google" button shows.

## 9. Final checks

- [ ] **Jenna:** run Lighthouse in Chrome DevTools on Home, Contact and one practice area page. Aim for 90+ in every category.
- [ ] **Jenna:** tab through the Home and Contact pages with the keyboard only. Everything should be reachable with a visible focus ring.
- [ ] **Jenna:** check that the 404 page works (visit `/does-not-exist`).
- [ ] **Jenna:** check share previews with a link-preview tool once `og-default.jpg` is in.
- [ ] **Jenna:** (optional, later) add analytics, and update the Privacy Policy when you do.
- [ ] **Jenna:** **transfer the GitHub repo to the firm**: GitHub → Settings → Danger Zone → Transfer ownership. Then reconnect it in Vercel if asked.

## After launch

- [ ] **Firm:** update the reviews and the rating in `reviews.json` every few months.
- [ ] **Firm:** keep hours in `site.json` and the Google Business Profile in sync.
- [ ] **Firm:** renew the domain. Auto-renew should handle it, but keep the card on file current.
