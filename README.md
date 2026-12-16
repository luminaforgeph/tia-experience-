# Tia Experience — The Art of the Occasion

Responsive editorial event-company website built with Vite and plain HTML, CSS and JavaScript.

## Pages
- `index.html` — brand story, experience overview and consultation form
- `weddings.html` — private celebrations
- `corporate.html` — corporate events
- `styles.css` — responsive visual system
- `script.js` — mobile navigation and enquiry-brief preparation
- `public/assets/` — existing event photography retained from the starter repository

## Confirmed creative direction
- Luxury fashion-editorial atmosphere combined with the clarity of an established event company.
- Light pink is the dominant background; soft champagne is the secondary surface; soft black provides typography and contrast.
- The design focuses on venue, décor, tablescapes, florals, lighting and finer details.
- The existing TIA wordmark is represented typographically in this build. The original supplied logo artwork should replace this wordmark when its approved file is added; no new emblem has been invented.

## Business information and launch checks
- Tia Experience serves private and corporate occasions across Nigeria.
- The consultation form captures event type, date, time, venue/location, indoor/outdoor setting, estimated guest count, theme/colour palette, inspiration, requested service and estimated budget.
- No phone number or email address has been assumed. The form currently prepares and copies the enquiry brief; it does not falsely claim to send it. Connect the approved WhatsApp number or preferred submission channel before launch.
- Current local photographs are demonstration/reference imagery, not represented as Tia Experience client commissions. Replace them with approved brand-owned event photographs for a live portfolio.

## Run and deploy
```bash
npm ci
npm run dev
npm run build
```
Build with Vite. The existing Netlify production site receives the verified static build; the legacy Vercel configuration remains in the repository but is not used for this deployment.


## Motion and mobile refinement
- The existing typographic wordmark receives a brief first-visit reveal; page content reveals on scroll and event imagery settles gently into view.
- Motion is skipped for `prefers-reduced-motion`; no overlay blocks access to the page.
- Mobile navigation supports Escape, focus restoration, inert closed-state links, and scroll locking. Form controls use phone-friendly sizing, and either phone or email is accepted as the response contact.
- The approved TIA logo artwork is not included in this repository. The reveal animates the existing temporary wordmark without changing its design; replace it with the approved artwork when that asset is provided.
- No form backend or direct message delivery was added.
