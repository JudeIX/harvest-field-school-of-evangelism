# The Harvest Field School of Evangelism — Website

A complete, responsive website built with **React + Vite**, JavaScript, HTML5/CSS3 and Lucide icons, hosted free on **GitHub Pages** with automatic deployment via **GitHub Actions**.

- Repository: https://github.com/JudeIX/harvest-field-school-of-evangelism
- Live site (after the first push + Pages is enabled): https://judeix.github.io/harvest-field-school-of-evangelism/

## 1. Open and edit in VS Code
1. Install Node.js 20+ from https://nodejs.org
2. Clone: `git clone https://github.com/JudeIX/harvest-field-school-of-evangelism.git`
3. Open the folder in VS Code.
4. In the VS Code terminal run: `npm install` then `npm run dev`
5. Open the local address Vite shows (usually http://localhost:5173/harvest-field-school-of-evangelism/)
6. Edit files, save, and the page updates automatically.
7. To publish: `git add .` , `git commit -m "Describe your change"` , `git push` — GitHub Actions then rebuilds and deploys the live site automatically.

## 2. Where things live
- Pages: `src/pages/` (Home, About, Pastor, Courses, Admissions, Apply, Media, Events, Contact, Portal)
- Reusable parts: `src/components/` (Navbar, Footer, Logo, CourseCard, PastorSection)
- Course & event text: `src/data/content.js` — edit this one file to change courses
- Colours & layout: `src/styles/global.css` (navy #061F3A, royal #143652, gold #D7A83F, cream #F5F1E7)
- Photos: `public/images/`
- Deployment: `.github/workflows/deploy.yml`, Vite base path in `vite.config.js`

Navigation uses HashRouter on purpose, so page refreshes and direct links work on GitHub Pages with no extra setup.

## 3. Replace photographs / update content
- **Pastor Orlando:** save his real photo as `public/images/pastor-orlando.jpg`, then uncomment the `<img>` line in `src/components/PastorSection.jsx` (instructions are in that file).
- **His biography / welcome message:** edit the clearly marked placeholders in `src/components/PastorSection.jsx`. Nothing about Pastor Orlando has been invented.
- **Courses:** edit `src/data/content.js`. Courses, durations and instructors are marked provisional until confirmed.
- **Contact details:** edit `src/components/Footer.jsx` and `src/pages/Contact.jsx` (currently placeholders).

## 4. Connect a custom domain later
1. Buy the domain (e.g. at Namecheap).
2. In the repo: Settings → Pages → Custom domain → enter the domain and save (this creates a `CNAME` file).
3. At the domain provider, add the DNS records GitHub shows (A records for an apex domain, or a CNAME record for www).
4. Change `base: '/'` in `vite.config.js`, commit and push.
5. Wait for DNS to settle, then tick "Enforce HTTPS" in Settings → Pages.

## 5. Working features vs placeholders
**Working now:** all pages and navigation, mobile menu, responsive layouts, course cards, FAQ accordions, demonstration forms (they show a confirmation on screen only).

**Placeholders / not yet real:**
- Pastor Orlando photo, biography, welcome message and teaching-ministry description
- Contact email, phone, location and social links
- Course durations, instructors, fees, class/event dates
- Statement of faith and confirmed mission/vision wording
- Application and contact forms do **not** send or store anything yet
- Student portal (`/portal` page) is a design/architecture preview only — no login, database or student records

## 6. Future student portal — what it will need
A secure backend (outside GitHub Pages, which only hosts static sites): an API server, a database, user authentication, and private video hosting. Services such as Supabase or Firebase offer free starting tiers, but they must be set up properly before any real student data is used. Never put passwords, API keys or student information in this repository.

## 7. Test before you publish
Run `npm run build` — it must finish with no errors. Check the site on a phone, tablet and computer, click every menu link, and confirm no images are broken.
