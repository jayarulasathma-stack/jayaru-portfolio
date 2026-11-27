# Jayaru — Senior Digital Product Designer & Design Engineer Portfolio

A brutalist, editorial personal portfolio website faithfully created from the Figma design file (`Portfolio Full Website - Free - Community`).

Built with **React 18**, **Vite**, **Tailwind CSS**, and **React Router DOM**.

---

## 🚀 Quick Start

### 1. Run the Development Server
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:3000`.

### 2. Build for Production
```bash
npm run build
```

### 3. Preview Production Build
```bash
npm run preview
```

---

## 🎨 Design System & Highlights

- **Theme Colors:**
  - Background: `#111113` (Deep obsidian dark mode)
  - Accent / Primary: `#FF4F22` (Electric orange)
  - Cards: `#161618` & `#1D1D1F`
  - Subtle Borders: `#1F1F21`
  - Text: `#FFFFFF` (High contrast) & `rgba(255, 255, 255, 0.4)` (Muted)
- **Typography:**
  - Display / Headings: `Oswald` (Google Fonts)
  - Body & UI: `Inter` (Google Fonts)
  - Script accent: `Caveat`
- **Brutalist Elements:**
  - Signature orange corner brackets (`CornerBrackets.jsx`) on cards, hero image, and buttons
  - Background noise texture overlay (`/assets/d0800.png`)
  - Subtle vertical grid lines
  - Marquee ticker banner on footer: "GET IN TOUCH"

---

## 📄 Pages & Routes

1. **Home (`/`)**
   - Hero header with oversized typography, Toronto location pill, and email link
   - Portrait card with brutalist corner brackets and hover contrast
   - Selected client logos (`Remarked.design`, `Shipped`, `RabLab`, `Lumina IVF`, `Clover`)
   - Verified feedback & satisfaction stats (`06+ Years`, `95 Clients`, `14 Awards`, `120 Projects`)
   - Featured works showcase preview
   - Core capabilities & service offerings
   - Marquee ticker and interactive footer

2. **About Me (`/about`)**
   - Editorial headline ("Designer. Thinker. Collaborator.")
   - Full biography and design philosophy
   - Visual photo card
   - Career timeline / work history (`Shiftlane`, `Monolith Labs`, `Studio Form`)
   - Interactive FAQ accordion section

3. **Projects Archive (`/projects`)**
   - Header with archive date span (`2015 – 2025`)
   - Category filter pills (`All`, `SaaS Product`, `Portfolio Website`, `Food App`, `UX Strategy`, `B2B Product`, `UI Design`)
   - Featured Works hero layout
   - Grid of 11 case studies with category tags, metadata, and hover interactions

4. **Project Details (`/projects/:id`)**
   - Deep-dive case study page (e.g. `/projects/kindred-studio`)
   - Metadata strip (Category, Year, Role, Platform)
   - High-resolution hero showcase image
   - Detailed project overview, challenge, and solution breakdown
   - Exploration gallery grid
   - Quantitative impact metrics
   - Next project shortcut

5. **News / Articles (`/articles`)**
   - "Words Behind The Work" editorial layout
   - Featured lead blog post with category pill and read time
   - Curated articles grid

6. **Article Deep-Dive (`/articles/:id`)**
   - Reader layout with blockquote excerpt
   - Multi-section deep-dive content
   - Author bio box with avatar
   - Next article navigation

7. **Contact (`/contact`)**
   - Direct email, phone, studio location, and booking status
   - Interactive project inquiry form with service and budget selectors
   - Instant submission confirmation feedback state
   - Social network links

8. **404 Not Found (`*`)**
   - Brutalist error screen with direct navigation back to home

---

## 📁 Project Structure

```
d:\New folder\
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── public/
│   └── assets/           # 93 downloaded Figma assets (PNGs & SVGs)
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── components/
    │   ├── Navbar.jsx
    │   ├── Footer.jsx
    │   └── CornerBrackets.jsx
    ├── data/
    │   ├── projectsData.js
    │   ├── articlesData.js
    │   └── siteData.js
    └── pages/
        ├── HomePage.jsx
        ├── AboutPage.jsx
        ├── ProjectsPage.jsx
        ├── ProjectDetailPage.jsx
        ├── ArticlesPage.jsx
        ├── ArticleDetailPage.jsx
        ├── ContactPage.jsx
        └── NotFoundPage.jsx
```
