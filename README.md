# AgriVision — Smart Agriculture Information Portal

> **Technofest 2026–27 | AI-Powered Web Design & Prompt Engineering Challenge**  
> **Approved Topic 3:** Agriculture Information Portal  
> **Department of Computer Science**, Sangamner Nagarpalika Arts, D. J. Malpani Commerce and B. N. Sarda Science College (Empowered Autonomous), Sangamner, Dist. Ahilyanagar – 422 605 (MS)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/Vanilla_JS-ES6+-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Bilingual](https://img.shields.io/badge/Language-EN_%7C_%E0%A4%AE%E0%A4%B0%E0%A4%BE%E0%A4%A0%E0%A5%80-1E4D36?style=flat-square)
![License](https://img.shields.io/badge/API_Keys-None_Required-success?style=flat-square)

---

## Live Deployment & Repository
- **Live Website URL:** *(Add your GitHub Pages / Netlify / Vercel URL here after deployment)*
- **Public GitHub Repository:** https://github.com/hasesairaj812-rgb/agrivision
- **Student Details:** *(Update with your Name, Class, and Roll No. before submission)*

---

## Overview
**AgriVision** is a responsive, bilingual (**English & मराठी**) agriculture information portal tailored for farmers in **Sangamner & Ahilyanagar (Maharashtra)**. Built with clean semantic **HTML5, CSS3, and Vanilla ES6+ JavaScript**, it delivers practical farm-planning tools, seasonal advisories, market/weather awareness, government scheme discovery, and farmer support without requiring any paid hosting, backend server, or API keys.

---

## Key Features
1. **Regional Crop Guides (9+ Crops):** Searchable and season-filterable (**Kharif / Rabi / Zaid / Perennial**) cards covering Onion, Sugarcane, Pomegranate, Wheat, Tomato, Grapes, Soybean, Bajra, and Cotton with modal playbooks for sowing, soil pH, NPK doses, irrigation, pest remedies, and harvest tips.
2. **Smart Crop Input & Profit Estimator:** Live interactive calculator supporting **Acres, Hectares, and Guntha**, soil compatibility multipliers, and irrigation efficiency (Drip / Sprinkler / Flood / Rainfed) with instant cost-vs-profit bar chart and ROI%.
3. **12-Month Seasonal Farming Calendar:** Click any month (Jan–Dec) to see temperature range, sowing priorities, irrigation tasks, pest watch alerts, and harvest reminders.
4. **Live Weather & Mandi Market Snapshot:** One-click keyless live weather for Sangamner (`19.57°N, 74.21°E`) via **Open-Meteo** with automatic offline fallback, plus regional APMC indicative mandi rates with category filters and **inline SVG 7-day trend sparklines**.
5. **Government Schemes Eligibility Filter:** Filter **PM-KISAN, PMFBY, MahaDBT, Namo Shetkari, KCC, and e-NAM** by farmer category, view required documents, link to official portals, and bookmark schemes.
6. **Farmer Support & Crop Symptom Checker:** Interactive leaf/fruit symptom diagnoser with severity tags and actionable steps, clickable toll-free helplines (`1800-180-1551`, `14447`, `155261`), FAQ accordion, and a local query logger.
7. **Bilingual UI (`EN` / `मराठी`), Dark Mode & Printable Farm Plan:** Toggle languages and light/dark theme anytime; bookmark crops and schemes into a slide-over **My Farm Plan** drawer persisted in `localStorage` with one-click print support.

---

## Technologies Used
- **Structure:** Semantic HTML5 (`index.html`, accessible ARIA attributes, skip link)
- **Styling:** Modern CSS3 with CSS Custom Properties (design tokens), Flexbox/Grid, Dark Mode, responsive breakpoints, Print stylesheet
- **Interactivity:** Modular Vanilla ES6+ JavaScript (`js/i18n.js`, `js/data.js`, `js/app.js`)
- **Charts & Graphics:** Inline SVG sparklines & custom botanical/landscape SVG assets
- **Weather Data:** Keyless [Open-Meteo API](https://open-meteo.com/) with graceful offline demo fallback
- **Persistence:** Browser `localStorage` (theme, language, saved crops, saved schemes, local queries)
- **Typography:** Google Fonts (`Fraunces`, `Plus Jakarta Sans`, `Noto Sans Devanagari`) with system fallbacks

---

## Folder Structure
```text
AGRIVISION/
├── index.html                  # Main semantic portal page
├── css/
│   └── styles.css              # Design tokens, layout, dark mode & responsive styles
├── js/
│   ├── i18n.js                 # English & मराठी UI translation dictionary
│   ├── data.js                 # Crops, calendar, weather fallback, mandi, schemes, FAQs
│   └── app.js                  # Interactive filters, planner math, charts & storage
├── assets/
│   ├── hero-farm.jpg           # Golden-hour terraced farmland hero photo
│   └── crop-*.jpg              # Realistic crop & fruit photographs (9 crops)
├── docs/
│   ├── PROMPT_ENGINEERING_LOG.md
│   ├── prompt-log.html         # Print-ready Prompt Log (Ctrl+P → Save as PDF)
│   ├── AI_USE_DECLARATION.md
│   └── PROJECT_DESCRIPTION.md
├── screenshots/                # Desktop & mobile screenshots for submission
├── .gitignore
└── README.md
```

---

## Run Locally
1. Clone or download this repository.
2. Open `index.html` directly in any modern browser, **or** run a lightweight local server:
   ```bash
   python -m http.server 8000
   ```
3. Visit `http://localhost:8000`.

---

## Free Deployment Options
- **GitHub Pages:** Push to a public GitHub repo → **Settings → Pages → Source: `main` / `/ (root)` → Save**.
- **Netlify:** Drag and drop the `AGRIVISION` folder onto [app.netlify.com/drop](https://app.netlify.com/drop).
- **Vercel:** Import the GitHub repository on [vercel.com](https://vercel.com) (Framework Preset: *Other*, zero build command needed).

---

## Backend & Auth (Dedicated Supabase Project)
**AgriVision** is connected to its own dedicated, isolated **Supabase** Postgres project (`agrivision`, `ap-south-1` Mumbai):
- **Database Tables (with Row Level Security on every table):**
  - `public.crops` (9 regional crops)
  - `public.fertilizers` (8 chemical, complex NPK, organic & micronutrient guides)
  - `public.climate_zones` (4 Sangamner & Ahilyanagar seasonal climate/rainfall profiles)
  - `public.mandi_rates` (8 regional APMC market rates, editable live by Admins)
  - `public.profiles` (linked 1:1 to `auth.users`, stores farmer/admin role safely)
  - `public.farmer_bookmarks` (per-farmer isolated saved farm plan)
  - `public.farmer_queries` (Ask AgriVision questions + Admin expert replies)
- **Authentication:** Real Supabase Auth (`Farmer Login`, `Register`, `Admin Login`). New signups always receive the `farmer` role via trigger (`private.handle_new_user()`).
- **Security Note:** Only the modern **`sb_publishable_*`** browser key is included in `js/supabase-config.js` — **never** a `service_role` or secret key. Every table enforces strict Postgres RLS policies.
- **How to Promote Your Admin Account (1-Time SQL):**
  1. Sign up once via the website's **Login → Register** tab using your email.
  2. Open Supabase Dashboard → **agrivision** → **SQL Editor**, and run:
     ```sql
     update public.profiles
     set role = 'admin'
     where id = (select id from auth.users where email = 'your-email@example.com');
     ```
  3. Sign in via **Admin Login** to reply to farmer queries, update live mandi rates, and add fertilizers!

---

## Disclaimer
No passwords, `service_role` keys, or private credentials are stored anywhere in this repository. Mandi prices, cultivation costs, and offline weather figures are **indicative educational values** — farmers should confirm daily rates at their local APMC / e-NAM portal and consult Krishi Vigyan Kendra (KVK) experts before critical field decisions.

---

## Documentation for Evaluation
- [Prompt Engineering Log (Markdown)](docs/PROMPT_ENGINEERING_LOG.md)
- [Prompt Engineering Log (Printable PDF View)](docs/prompt-log.html)
- [AI-Use Declaration](docs/AI_USE_DECLARATION.md)
- [Project Description & Feature Summary](docs/PROJECT_DESCRIPTION.md)
