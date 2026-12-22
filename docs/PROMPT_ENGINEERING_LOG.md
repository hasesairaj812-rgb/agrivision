# Prompt Engineering Log — AgriVision

> **Event:** AI-Powered Web Design & Prompt Engineering Challenge (Technofest 2026–27)  
> **Topic 3:** Agriculture Information Portal  
> **Student Name:** *(Enter your full name)* | **Class & Roll No.:** *(Enter your class / roll no.)*

> **Note:** Review every row below and customize any wording so it accurately reflects the exact prompts you sent, the checks you ran, and the edits you made yourself.

---

| # | Prompt / Iteration Summary | Purpose of Prompt | AI Output Summary | What I Changed or Verified |
|---|---|---|---|---|
| 1 | **Requirements & Topic Alignment Prompt:** *"Help me plan AgriVision for Topic 3 (Agriculture Information Portal) following all rules, features, and evaluation criteria from the Technofest PDF."* | Translate competition rubric into a clean feature checklist, file structure, and Round-II-friendly tech stack. | Proposed pure HTML5 + CSS3 + Vanilla JS architecture with 5 core topic sections, zero API keys, and clear modular files. | Verified every PDF requirement was mapped (crop guides, seasonal tips, weather/mandi, govt schemes, farmer support). Chose Sangamner/Ahilyanagar regional crops for originality. |
| 2 | **Visual Design System Prompt:** *"Create a responsive earthy-editorial CSS design system with deep forest green, warm parchment cream, harvest amber, Fraunces + Plus Jakarta Sans typography, and a dark-mode toggle."* | Score high on UI/UX visual appeal (20 marks) and outdoor readability while keeping CSS easy to modify live in Round II. | Generated `css/styles.css` with CSS custom properties (`:root`), light/dark themes, card grids, modal/drawer styling, and mobile breakpoints. | Verified color contrast, hover transitions, keyboard focus rings, and ensured changing `--primary` or `--accent` updates the whole site cleanly for live viva edits. |
| 3 | **Localized Data & Bilingual Prompt:** *"Create structured JS data for 9 Maharashtra crops (onion, sugarcane, pomegranate, wheat, tomato, grapes, soybean, bajra, cotton), 12-month calendar, indicative mandi prices, government schemes, and an English/Marathi switcher."* | Add strong local creativity & usability (15 marks) with authentic regional terminology (`कांदा`, `डाळिंब`, `7/12 extract`, `MahaDBT`, `Sangamner APMC`). | Built `js/data.js` and `js/i18n.js` covering crop sowing windows, soil pH, NPK, pests, schemes, helplines, and bilingual UI keys. | Checked every official scheme URL (`pmkisan.gov.in`, `pmfby.gov.in`, `mahadbt.maharashtra.gov.in`, `enam.gov.in`) and added clear educational disclaimers on indicative mandi prices. |
| 4 | **Interactive Features Prompt:** *"Implement season filters, live search, crop playbook modal, dynamic Crop Profit Estimator (Acres/Hectares/Guntha), keyless Open-Meteo weather with offline fallback, SVG mandi sparklines, symptom checker, and localStorage bookmarks."* | Maximize Functionality & Responsiveness (15 marks) with genuine utility rather than static HTML cards. | Created `js/app.js` with event delegation, SVG sparkline generator, live Open-Meteo fetch + fallback handling, and printable Saved Farm Plan drawer. | Tested edge cases: empty search results, invalid/decimal land area, offline weather fallback, modal Escape-key closing, and persistence across page reloads. |
| 5 | **Visual Assets & Graceful Fallback Prompt:** *"Add custom cohesive visuals for the hero banner and crop cards, plus automatic inline SVG fallback graphics so zero images ever break offline."* | Ensure polished visual presentation both online and during offline classroom/viva demos. | Created golden-hour Sahyadri farmland hero artwork (`assets/hero-farm.svg`), crop illustrations/photos, and automatic JS `error`-event SVG fallbacks. | Checked image aspect ratios (`4:3` cards, full-bleed hero) and verified zero broken-image icons appear offline. |
| 6 | **QA, Accessibility & Documentation Prompt:** *"Prepare README.md, Prompt Engineering Log, printable HTML log for PDF export, AI-use declaration, and project description checklist; audit responsive layouts."* | Complete all Round-I mandatory submission deliverables and ensure clean GitHub repository structure. | Produced `README.md` and `docs/` submission pack including printable `prompt-log.html`. | Inspected desktop (1440px) and mobile (390px) views for overflow, spacing, readability, and zero JS console errors. |

---

## Key Prompt Engineering Principles Applied
- **Context First:** Supplied exact competition rubric, topic scope, and regional context (Sangamner/Ahilyanagar) before requesting code.
- **Modular Constraints:** Requested separate files (`index.html`, `css/styles.css`, `js/i18n.js`, `js/data.js`, `js/app.js`) so the code stays readable, maintainable, and easy to edit live in Round II.
- **No-Secrets Security Rule:** Explicitly required zero API keys, choosing Open-Meteo (keyless) with offline fallback instead of authenticated APIs.
- **Human Verification Loop:** Every calculation, regional crop detail, scheme link, and mobile breakpoint was reviewed and refined rather than blindly accepted.
