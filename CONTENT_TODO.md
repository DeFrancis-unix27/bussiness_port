# Content TODO

Things that must be confirmed by Francis before they are published, changed or promised. Nothing in this file should be treated as live copy.

## 1. Contact details

- [ ] **Confirm the public email address.** `src/config.ts` uses `prevailfrancis@gmail.com`, taken from the public profile card. Confirm this inbox is monitored before launch. // TODO
- [ ] **Confirm the final site URL.** `NEXT_PUBLIC_SITE_URL` currently defaults to `https://francis-business-site.vercel.app`. Set the real Vercel URL after the first deployment. // TODO
- [ ] **Confirm the phone number and WhatsApp number** are correct and monitored:
  - Phone: 07043118841
  - WhatsApp: 2347043118841
- [ ] Confirm whether the phone number should be displayed with spaces (`0704 311 8841`) or exactly as stored.
- [ ] Confirm the name to use everywhere: **Francis Prevail David**. It is now the canonical name in `src/config.ts`, metadata and JSON-LD.

## 2. Pricing

- [ ] **Confirm the Starter package inclusions.** The current fallback lists: website design, website development, first-year domain, first-year hosting, WhatsApp/call buttons and mobile-friendly pages. Confirm whether all of these are included. // TODO
- [ ] **Confirm the renewal cost after the first year.** The site says the first year of domain and hosting is included, but it does not say who pays after that or how much it costs. // TODO
- [ ] Confirm the currency and whether ₦150,000 is a one-time price. The site currently presents it as a starting price and does not state payment terms.
- [ ] Confirm the Custom quote card wording.

## 3. Turnaround time

- [ ] **Decide whether to publish a turnaround time.** No timeline is on the site. If one is added, make it a realistic range and state what can affect it. // TODO

## 4. Payment terms

- [ ] **Decide whether to publish payment terms.** Nothing about deposits, instalments, balances or refunds is on the site. If added, write the exact terms in plain English. // TODO

## 5. Support after launch

- [ ] **Decide what “support” includes.** The site does not promise support duration or coverage. Confirm:
  - How long support lasts after launch
  - What is covered (fixes, content changes, hosting, domain, training)
  - What is not covered
  - How support requests should be sent
  - Whether support is included or paid
  // TODO

## 6. Projects

The projects are now curated in `src/content/projects.ts` and built statically. They are **not** loaded from a backend.

- [ ] **Confirm every project is yours to publish.** Each entry links to a live deployment; most also link to a public repository:
  - De Vibes Venture — `devibeventure.vercel.app` (live site only; repository not public)
  - TestPrep — `testpreps.vercel.app` / `CBT-Innovation`
  - Food Menu — `food-menu-flame-two.vercel.app` / `food-menu-`
  - WizardZ — `wizard-z-blush.vercel.app` / `WizardZ`
  - Claire Portfolio — `potential-fishstick-phi.vercel.app` / `potential-fishstick`
- [ ] **Confirm none of these are client work.** Every entry is currently `kind: "personal"`. If any project was paid client work, change its `kind` and get written permission before publishing. De Vibes Venture is a live business site, so confirm this before launch.
- [ ] Confirm the descriptions, “why I built it”, “what it does” and “what I would change” notes are accurate.
- [ ] Confirm which three projects stay `featured` (currently De Vibes Venture, TestPrep and Food Menu).
- [ ] The Claire Portfolio page contains placeholder testimonials. The project copy says they are not real reviews. Do not present them as real.
- [ ] All five projects now use real screenshots in `public/images/projects/`. Replace a screenshot if the live site changes.

## 7. Social links and proof

- [ ] Confirm the GitHub username: `DeFrancis-unix27`.
- [ ] Confirm the LinkedIn URL: `https://www.linkedin.com/in/francis-david-7code`.
- [ ] Confirm the X URL: `https://x.com/CodeWithFrancis`.
- [ ] Confirm the YouTube URL: `https://www.youtube.com/@codesmith_dev`.
- [ ] Confirm the portfolio URL: `https://francisdave.vercel.app`.
- [ ] **Decide whether to keep the hosting dashboard links.** Both are private:
  - Vercel — `https://vercel.com/francis-projects-e5d509a6`
  - Render — `https://dashboard.render.com/project/prj-d1jc7je3jp1c73a08oo0`

  They may return a login or 404 for visitors. The site currently shows them as chips with a “may require sign-in” note. Remove either one if you prefer not to share it.
- [ ] Confirm the proof section may show live GitHub repository and follower counts. They show `—` when the API is unavailable.

## 8. Blog feeds

- [ ] Confirm the four feeds are acceptable to display:
  - TechCabal — `https://techcabal.com/feed/`
  - Techpoint Africa — `https://techpoint.africa/feed/`
  - TechCrunch — `https://techcrunch.com/feed/`
  - TechCity NG — `https://www.techcityng.com/feed/`
- [ ] Technext was excluded because its feed returned HTTP 403. Confirm if you want it added later.
- [ ] The blog shows **headlines, source, date and an outbound link only**. No article text is copied. Confirm this is acceptable.
- [ ] If a feed changes or blocks requests, the page shows the remaining sources or the empty state. Check `/blog` after launch.

## 9. Concept demos

- [ ] Confirm the fictional names are acceptable:
  - Sample Specialist Hospital
  - Sample International School
  - Sample Motor Parts & Auto Care
  - Sample Kitchen & Grill
  - Sample Law Chambers
  - Dr. Ada Sample
  - Dr. Ben Demo
  - Dr. Chioma Example
- [ ] Confirm the fictional opening hours, prices and programmes are clearly marked as concept content.
- [ ] The demo pages are currently `noindex`. Confirm if you want them indexed instead.
- [ ] The demo forms simulate a reference number (`APT-####` / `ADM-####` / `PRT-####`) in the browser and state that nothing was booked or ordered. Confirm this is acceptable.

## 10. About page

- [ ] Confirm the first-person story is accurate.
- [ ] Confirm the skills list is accurate.
- [ ] Confirm the statement that all listed projects are personal builds.

## 11. Legal and business details

- [ ] Confirm whether a registered business name, address or other legal details should appear in the footer or contact page.
- [ ] Confirm whether a privacy note is needed for enquiry data. The site does not collect or store form data, but the contact form does open WhatsApp with the visitor's details.

## 12. Launch checklist

- [ ] Confirm `npm run lint`, `npm run typecheck` and `npm run build` pass.
- [ ] Set `NEXT_PUBLIC_SITE_URL` to the real domain and redeploy.
- [ ] Test every project link, social chip and feed source.
- [ ] Test the contact form on a phone: it should open WhatsApp, not claim to send by itself.
- [ ] Test the demo forms: they should show a simulated reference and a concept-demo note.
- [ ] Check `/blog` after deployment. Feed access can differ between your machine and Vercel.

## 13. Things intentionally not on the site

These are not guesses. They are simply not published until confirmed:

- Years of experience
- Number of clients
- Client names or logos
- Statistics, results or awards
- Guaranteed Google rankings
- Guaranteed speed scores
- Turnaround times
- Payment terms
- Support scope
- Testimonials or reviews
- Client project claims
