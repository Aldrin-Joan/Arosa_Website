# Reference Benchmark & Anti-AI Audit Report

**Reference Site:** `https://www.rajkumarsdentistry.in/#utm_source=Google%20My%20Business&utm_medium=GMB&utm_campaign=GMB&utm_term=Location&utm_content=Location`  
**Local Demos Audited:** `01-architectural-porcelain.html`, `02-clinical-daylight-swiss.html`, `03-obsidian-limestone.html`, `04-approachable-editorial-ivory.html`  
**Audit Date:** 20 Dec 2026  
**Lens:** Independent, skeptical Creative Director, UX Auditor & Anti-AI-Slop Reviewer (`impeccable` · `ui-ux-pro-max` · `taste-skill`)

---

## 1. Executive Verdict

**Direct answer:**  
- **Do our 4 demos beat `rajkumarsdentistry.in` on visual craft, mobile usability, speed, and real booking functionality?** **Yes — decisively.** `rajkumarsdentistry.in` takes **10.36 seconds** to settle in headless Chromium, carries **8 broken images on its homepage** (**50** on its Treatments page), has **33 interactive targets under 24px**, hides no real slot-booking engine behind its `"Book Now"` footer form (`Name` + `Email` only), and overlaps its hero headline with a floating red tooth icon on mobile.
- **Do our 4 demos look *more human* than `rajkumarsdentistry.in` right now?** **No — not yet.** Paradoxically, `rajkumarsdentistry.in` feels *clunkier and older*, yet unmistakably **real** because of its lived-in dental chair photo (with a blue disposable headrest cover, monitor, and wall sockets), its raw patient review grammar (*"Went for my Son , doctor was patiently listened..."*), and its 28-year local credibility badges. All 4 of our demos currently carry **strong AI-template tells**: spotless architectural-magazine interiors, uniform studio doctor portraits, and overly smooth LLM copy (*"Crafted dentistry in quiet light"*, *"unhurried consultations"*, *"calm dental care"*).

### Overall Rankings (All 5 Sites)

| Rank | (a) Best Overall Showcase | (b) Most Human / Least AI | (c) Best GMB Mobile Conversion |
| :--- | :--- | :--- | :--- |
| **1** | **Demo 04 — Approachable Editorial Ivory** *(warmest, clearest hierarchy, clean 44px targets, zero header clutter)* | **`rajkumarsdentistry.in`** *(real lived-in clinic photos + imperfect real patient review voice beat spotless AI placeholders)* | **Demo 04 — Approachable Editorial Ivory** *(44px+ targets, WhatsApp + `tel:` + Maps + sticky Book/Call after hero + 6-step OTP booking)* |
| **2** | **Demo 01 — Architectural Porcelain & Deep Spruce** *(strong specialist authority, cleanest desktop balance)* | **Demo 02 — Clinical Daylight Swiss** *(blunt, schedule-first copy reads the least poetic/AI of our 4 demos)* | **Demo 02 — Clinical Daylight Swiss** *(live hero slots + zero-friction utility, though missing WhatsApp link)* |
| **3** | **Demo 02 — Clinical Daylight Swiss** *(sharpest utility, feels slightly stark on cosmetic care)* | **Demo 01 — Architectural Porcelain** *(refined, but "calm / preservation" tone + sterile photos still read curated-by-AI)* | **Demo 01 — Architectural Porcelain** *(sticky mobile Book CTA + crisp flow, missing direct WhatsApp `wa.me` link)* |
| **4** | **Demo 03 — Obsidian & Limestone** *(dramatic, polarising — risky for everyday family dental care in India)* | **Demo 04 — Approachable Editorial Ivory** *(arch masks & `"unhurried"` / `"thoughtful"` phrasing feel slightly Pinterest/AI-editorial)* | **`rajkumarsdentistry.in`** *(always-on Call & WhatsApp beat static forms, but 10.4s load, overlapping icon & no real slot picker hurt badly)* |
| **5** | **`rajkumarsdentistry.in`** *(dated red template, broken images, heavy script/font load)* | **Demo 03 — Obsidian & Limestone** *(most AI-editorial: `"Crafted dentistry in quiet light"`, moody luxury lounge)* | **Demo 03 — Obsidian & Limestone** *(dark boutique hero can intimidate stressed toothache patients arriving from Google Maps)* |

---

## 2. Verification & Capture Log

- **Plugins & Rules Applied:** `impeccable` (`craft-floor.md`, `mode-persuade.md`, `mode-operate.md`), `ui-ux-pro-max` (`"local business conversion trust signals clinic mobile" --domain ux`), `taste-skill` (`tells.md`, `colour.md`, `app-screens.md`).
- **Context Files Read (Read-Only):** `Doc\clinic_technical_document_updated.md`, `Temp\design-language.md`.
- **Browser Automation:** Headless **Microsoft Edge (Chromium)** over CDP (`demos\_qa\benchmark\benchmark_capture.mjs`).
- **Reference URL Tested:** `https://www.rajkumarsdentistry.in/#utm_source=Google%20My%20Business&utm_medium=GMB&utm_campaign=GMB&utm_term=Location&utm_content=Location`
  - **Hash check:** The `#utm_source=...` fragment stays intact in `location.hash` and does not scroll to a broken anchor or disrupt routing. (Google Tag Manager is present for analytics.)
- **HTTP Response:** `HTTP/1.1 200 OK` (Apache, `text/html; charset=UTF-8`, `72,665` raw HTML bytes).
- **Inner Pages Visited:**
  1. `https://www.rajkumarsdentistry.in/dental-care-surgery-treatment-coimbatore.php` (`50` broken images detected in Chromium!)
  2. `https://www.rajkumarsdentistry.in/teeth-whitening-bleaching-treatment-coimbatore.php` (`11` broken images detected in Chromium!)
- **Console Errors:** `0` JS exceptions recorded on reference homepage and all 4 demos.
- **Limitations:** No real-device mobile network throttling was applied; load time (`10,360 ms`) reflects a desktop connection settling all resources. Local demos ran over `http://127.0.0.1` (and load Google Fonts when online, falling back offline).

---

## 3. Teardown of `rajkumarsdentistry.in`

### Snapshot Profile
- **Apparent Stack:** Custom **PHP** (`index.php` on Apache), jQuery, Elementor-derived CSS classes, Font Awesome 5 Pro, `flaticon_normal-icon`, Google Fonts (`Roboto`, `Quicksand`, `Dancing Script`), Google Tag Manager.
- **Performance & Assets:** `10,360 ms` settle time; `75` `<img>` tags on homepage (`8` broken/unloaded in capture); `1,480` body words; `6,369px` desktop page height.
- **SEO & GMB Readiness:**
  - **Title:** `Best Dental Clinic in Coimbatore With Top Dentists / Doctors`
  - **Meta description:** Present in DOM (`Rajkumar's Dentistry is the best dental clinic in Trichy Road, Ramanthapuram...`) — *note:* raw HTML regex hit an unescaped apostrophe issue on `"Rajkumar's"`.
  - **Canonical:** **Missing** (`""`).
  - **JSON-LD Schema:** **2 blocks** (`MedicalOrganization` + `FAQPage`) — genuinely ahead of our static HTML demos.
  - **Heading Hierarchy:** **2 identical `<h1>` tags** on homepage (*"Best Dental Clinic In Ramanathapuram, Coimbatore"*).
  - **Contact / GMB:** `tel:+919843717662`, `tel:+04222315000`, `wa.me/+919843717662?...` prefilled message, **hours in top bar** (`Mon–Sat 10:00 AM–1:00 PM & 4:30 PM–9:00 PM`), **0 Google Maps links/embeds** found in raw HTML.
- **Accessibility / Mobile:** `0` horizontal overflow at `1440px`, `768px`, and `390px`, **but `33` links/buttons are under `24px` tall** (fails WCAG 2.2 AA `Target Size (Minimum)`).

### Genuine Strengths to Match or Beat
1. **Unmistakably real clinic photography:** The hero dental chair photo (with blue disposable headrest cover, monitor, and room wiring) immediately proves this is a real physical clinic—zero AI sheen.
2. **Always-accessible Indian contact channels:** Both mobile (`+91 98437 17662`) and landline (`+0422 2315000`) plus a prefilled **WhatsApp** link (`Hi Rajkumar Dentistry's, I need more details about your Treatments`) are one tap away from every scroll depth.
3. **Instant trust anchors:** `28+ Years Experience`, `10000+ Surgical Procedures`, `3000+ Dental Implants`, `12000+ Well Smiley Faces Per Year` (even if phrased awkwardly, real proof numbers lower patient anxiety fast).
4. **Authentic, unpolished review voice:** Real patient grammar (*"Went for my Son , doctor was patiently listened to all his narrations..."*) builds far more trust than slick marketing prose.
5. **Deep SEO footprint:** `MedicalOrganization` + `FAQPage` JSON-LD and 18+ dedicated treatment subpages.

### Weaknesses & Opportunities We Beat Decisively
1. **Severe speed & broken-media debt:** `10.4s` load, `8` broken homepage images, `50` broken images on the Treatments page, and a blank grey hero box on tablet (`768px`).
2. **Cluttered, overlapping mobile UI:** Floating red tooth Call button literally covers the mobile hero text (`"Through Science A[CALL]"`).
3. **Aggressive red template styling & awkward type:** Bright red nav bar, low-contrast grey `Make An Appointment` pill button on red, `Dancing Script` red text overlaid across the dental chair arm, and cliché `"Latest Technology / Affordable Treatment"` icon-in-circle cards.
4. **Fake "booking" flow:** `"Make An Appointment"` leads to a static form/footer (`Name` + `Email` only) — no treatment selection, no doctor choice, no real time slots, no confirmation, no reschedule/cancel.
5. **LLM-sounding FAQ prose:** Even the live site already has AI-drafted FAQ copy (*"We specialize in a comprehensive range of dental services... Explore our entire spectrum of specialized services to promote optimal oral health and aesthetic outcomes"*).

---

## 4. Side-by-Side Comparison Matrix

| Criterion | `rajkumarsdentistry.in` | Demo 01 (Porcelain) | Demo 02 (Swiss) | Demo 03 (Obsidian) | Demo 04 (Ivory) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **First-Impression Visual Craft** | Dated red template; poor text-over-chair legibility | Calm, balanced specialist editorial (`Newsreader`) | Crisp, ultra-clear utility (`Figtree` + live slots) | Dramatic dark gallery, polarizing for family care | Warmest & most cohesive (`Playfair` + arch masks) |
| **"Does Not Look AI" Authenticity** | **Best (wins today):** real chair photo & raw review voice | Reads curated/AI-smooth (spotless room + stocky copy) | Least poetic copy of our 4, still looks too sterile | **Most AI-looking:** moody lounge + `"quiet light"` copy | Polished Pinterest/AI-editorial risk (`"unhurried"`) |
| **Local Patient Trust & Warmth (GMB)** | Strong hours, real stats, prefilled WhatsApp, landline | Strong calm tone, lacks real clinic stats & WhatsApp link | Punctual & transparent, lacks warmth & WhatsApp link | Too boutique/exclusive for urgent toothache patients | Warmest welcome + WhatsApp `wa.me` + Maps + hours |
| **Mobile Ergonomics & Action Speed** | Call/WhatsApp always visible, **but** overlaps hero text; 33 targets `<24px` | Sticky Book bar after hero, 0 overflow, 8 targets `<24px` | Fastest slot access, 0 overflow, 12 targets `<24px` | Dark hero + no sticky Book on top, 1 target `<24px` | **Best:** 44px nav/footer targets, Book/Call bar after hero, hidden on booking |
| **Interactive Booking & Staff Ops** | Lead form only (`Name` + `Email`); no real slots or dashboards | Full 4-step OTP booking, conflict recovery, Open Plane staff portal | Full 5-step OTP booking, live hero slots, 4-col timetable | Full light-stone booking & staff portal | **Best:** 6-step Quiet Minimal, single-field OTP + timer, `.ics` download |
| **SEO / Schema / Performance** | **Ahead on Schema** (2 JSON-LD blocks), **worse on speed** (`10.4s`, broken imgs) | Fast (`0` broken imgs), static demo lacks meta desc & JSON-LD | Fastest single-font demo, lacks meta desc & JSON-LD | Fast, dual-polarity CSS, lacks meta desc & JSON-LD | Fast, clean H1s, lacks meta desc & JSON-LD (Next.js build will add) |
| **Visual Asset Realism** | **Real** (though unevenly shot, some broken) | AI-generated placeholder assets (disclosed) | AI-generated placeholder assets (disclosed) | AI-generated placeholder assets (disclosed) | AI-generated placeholder assets (disclosed) |
| **Verdict vs. Reference** | Baseline benchmark (wins on authenticity & SEO schema) | **Beats on UX/craft**, loses on lived-in warmth | **Beats on speed/booking**, feels slightly clinical | **Beats on polish**, wrong emotional fit for GMB | **Strongest replacement** once real photos & copy land |

---

## 5. Individual Demo Audit

### Demo 01 — `01-architectural-porcelain.html`
- **Can it beat `rajkumarsdentistry.in`?** **Yes on UX, design craft, speed, and booking — not yet on lived-in warmth.**
- **Anti-AI Verdict:** Strong composition, but reads mildly AI-editorial because of phrases like *"Calm dental care for lasting teeth"*, *"Treatments designed around preservation"*, and *"Four specialists, one shared record"*. Zero eyebrow kickers, clean layout.
- **Biggest Win vs. Reference:** Transforms a noisy red template into a calm specialist practice with a working Realtime-simulated doctor portal.
- **Biggest Risk vs. Reference:** Missing a direct `wa.me` WhatsApp link (`whatsapps: []` in `metrics.json`) — a critical miss for Indian GMB patients.
- **Specific Fixes:** Add prefilled WhatsApp `wa.me` button, pad `.brand` (`22px` → `44px`) and nav links (`28px` → `44px`), add real stats strip (years/cases once client confirms).

### Demo 02 — `02-clinical-daylight-swiss.html`
- **Can it beat `rajkumarsdentistry.in`?** **Yes decisively on booking speed and mobile utility.**
- **Anti-AI Verdict:** **Least poetic/AI copy** among our 4 demos (*"Dental care built on clear schedules"*, *"Treatments & durations"*). Risk is looking slightly like a SaaS dashboard/diagnostic lab rather than a warm family clinic.
- **Biggest Win vs. Reference:** Embedded **live open slots right inside the hero** + crisp 4-column multi-doctor timetable.
- **Biggest Risk vs. Reference:** Missing WhatsApp link (`whatsapps: []`), `12` small targets `<24px` (including `.brand` at `18px`), and slightly austere visual warmth for cosmetic patients.
- **Specific Fixes:** Add WhatsApp button, pad `.brand` and footer links to `44px`, soften copy with real doctor warmth once supplied.

### Demo 03 — `03-obsidian-limestone.html`
- **Can it beat `rajkumarsdentistry.in`?** **Partially.** Visually dramatic, but risky for everyday Google Maps traffic.
- **Anti-AI Verdict:** **Highest AI-tell risk of all 4.** Headline *"Crafted dentistry in quiet light"* (uses *"crafted"*), `"Atelier"` nav label, `"Patient reflections"`, and moody architectural lounge feel like an AI-generated luxury perfume ad rather than an Indian family dentist.
- **Biggest Win vs. Reference:** Unforgettable visual differentiation for high-ticket cosmetic dentistry (veneers, smile design).
- **Biggest Risk vs. Reference:** A stressed patient with a toothache clicking from Google Maps may assume this clinic is ultra-expensive or closed to walk-ins; missing direct WhatsApp `wa.me` link.
- **Specific Fixes:** Drop from default family-clinic pitch unless the client explicitly positions as boutique cosmetic-only.

### Demo 04 — `04-approachable-editorial-ivory.html`
- **Can it beat `rajkumarsdentistry.in`?** **Yes — strongest overall candidate.**
- **Anti-AI Verdict:** Mostly clean and human-scale; minor AI-editorial softness in *"Calm dental care, clearly planned"* and *"Treatments planned for comfort"*. The arched portraits and 2 subtle blobs stay strictly disciplined, and **Quiet Minimal** booking strips all ornament.
- **Biggest Win vs. Reference:** Matches the reference site's **local Indian contact strengths** (`tel:`, **working `wa.me` WhatsApp link**, Google Maps link, clinic hours) while delivering **far superior typography, zero broken images, `44px` tap targets, and a real 6-step OTP booking + `.ics` calendar download**.
- **Biggest Risk vs. Reference:** Placeholder reviews sound slightly too polished compared to the raw real Google reviews on `rajkumarsdentistry.in`; `Staff Portal` sits cleanly in the footer now, but production should move it to a separate `/staff` route.
- **Specific Fixes:** Replace placeholder copy with plain, grounded clinic specifics; add a concise **trust-facts line** (e.g., years in practice, real equipment, parking/landmark) once the client supplies facts; add `meta description`, canonical URL, and `Dentist` + `FAQPage` JSON-LD in the Next.js build.

---

## 6. Gap Classification

### Category A — Placeholder Asset Gaps *(Will resolve naturally with real client assets)*
- AI-generated spotless clinic interiors (all 4 demos) vs. `rajkumarsdentistry.in`'s real lived-in dental chair photo.
- Uniform studio-generated doctor portraits (same lighting/backdrop across all 4 doctors).
- Smooth, overly symmetrical sample reviews (vs. authentic imperfect patient reviews on Google).
- Illustrative before/after smile diptychs (require real same-angle, same-lighting cases with **written patient consent**).
- Missing real clinic milestones/equipment facts (e.g., years established, number of chairs, landmark near clinic).

### Category B — Structural, Visual, UX & Copy-Voice Flaws *(Will STILL look AI or lose to the reference even after real photos)*
- **Poetic LLM headlines & labels:** Demo 03's *"Crafted dentistry in quiet light"*, *"Atelier"*, *"Patient reflections"*; Demo 01's *"Treatments designed around preservation"*. Rewrite into plain spoken English (*"Our dentists"*, *"Treatments"*, *"What patients say"*).
- **Missing WhatsApp links in Demos 01, 02, and 03:** Indian GMB patients expect one-tap WhatsApp alongside `tel:`. Only **Demo 04** currently matches `rajkumarsdentistry.in` here.
- **Small tap targets in Demos 01–03:** Demo 01 (`8` under `24px`), Demo 02 (`12` under `24px`), Demo 03 (`1` under `24px`) — Demo 04 already fixed its header/brand/footer to `44px`.
- **Missing SEO metadata & JSON-LD schema** across all 4 static HTML demos (`meta description`, `canonical`, `Dentist`/`MedicalOrganization` + `FAQPage` schema) — must be built into Next.js from day one.
- **Duplicate `<h1>` tags** inside hidden SPA tab panels (`view-book`, `view-appointments`, `view-dashboard`) in all 4 demos — fine for single-file demo, but in Next.js App Router each route gets its own single `<h1>`.

---

## 7. Recommended Action Plan Before Client Sign-Off

### Decisive #1 Recommendation: Lead with **Demo 04 — Approachable Editorial Ivory**
- **Keep as backup:** **Demo 02 — Clinical Daylight Swiss** (if the client prefers faster, more utilitarian scheduling clarity).
- **Drop from primary pitch:** **Demo 03 — Obsidian & Limestone** (highest AI/luxury-intimidation risk for everyday GMB patients).

### Prioritized Next Steps (for Next.js Production Build)
1. **Swap real clinic assets early:** Shoot genuine daylight interior/exterior photos, real 4-doctor portraits, and real consent-backed before/after cases (don't keep generated imagery).
2. **De-AI the microcopy:** Keep plain spoken English (landmark directions, emergency/same-day visit policy, languages spoken, real Google review text verbatim).
3. **Preserve Indian GMB conversion hooks:** Keep `tel:`, prefilled `wa.me` WhatsApp link, Google Maps directions, split `IST` hours, and sticky mobile `Book` / `Call` (only after scrolling past the hero, never inside `/book`).
4. **Match & beat the reference site's SEO:** Add `<meta name="description">`, canonical URLs, sitemap, `Dentist` / `MedicalClinic` JSON-LD, `FAQPage` JSON-LD, and dedicated pages per treatment (with `next/image` so zero images break and load time stays under `2.5s` LCP).
5. **Confirm Section 12 decisions:** Family vs. cosmetic mix, real logo/brand colours, prices shown or hidden (currently hidden), and written patient consent for the gallery.

### Client Pitch Framing (Respectful & Practical)
- *"Your friend's site gets the basics right for local patients: real clinic photos, clear hours, and instant phone and WhatsApp buttons."*
- *"Where our new build moves ahead is **speed, reliability, and actual online booking**: zero broken images, fast loading on Indian mobile data, and a real 4-doctor schedule where patients pick a treatment, doctor, and time slot right away instead of filling out a callback form."*
- *"We also stripped out visual clutter so the clinic name, doctors, treatments, and Call/Book buttons stay crisp on phones without overlapping text."*
- *"Once we drop in your real clinic photos, Google reviews, and landmarks, this will feel completely grounded and unmistakably yours."*

---

## 8. Screenshot Index (`D:\PROG\DentistClinic\demos\_qa\benchmark\`)

- **Reference (`rajkumarsdentistry.in`):**
  - `reference/desktop-hero.png`
  - `reference/desktop-mid.png`
  - `reference/desktop-lower.png`
  - `reference/desktop-footer.png`
  - `reference/tablet-hero.png`
  - `reference/mobile-hero.png`
  - `reference/mobile-mid.png`
  - `reference/mobile-footer.png`
  - `reference/inner-1.png` *(Treatments page)*
  - `reference/inner-2.png` *(Teeth Whitening page)*
- **Demo 01 (`01-architectural-porcelain.html`):**
  - `demo-01/desktop-hero.png`, `demo-01/desktop-team.png`, `demo-01/desktop-footer.png`, `demo-01/mobile-hero.png`
- **Demo 02 (`02-clinical-daylight-swiss.html`):**
  - `demo-02/desktop-hero.png`, `demo-02/desktop-team.png`, `demo-02/desktop-footer.png`, `demo-02/mobile-hero.png`
- **Demo 03 (`03-obsidian-limestone.html`):**
  - `demo-03/desktop-hero.png`, `demo-03/desktop-team.png`, `demo-03/desktop-footer.png`, `demo-03/mobile-hero.png`
- **Demo 04 (`04-approachable-editorial-ivory.html`):**
  - `demo-04/desktop-hero.png`, `demo-04/desktop-team.png`, `demo-04/desktop-footer.png`, `demo-04/mobile-hero.png`
- **Raw Metrics JSON:**
  - `metrics.json`
