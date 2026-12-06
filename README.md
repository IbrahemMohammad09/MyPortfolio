# Ibrahem Mohammad — Portfolio

A personal portfolio website built with React. It introduces the developer, presents skills, projects, and certifications, shares background information, and provides a working contact form.

**Live site:** https://ibrahemmohammad09.github.io/MyPortfolio/

## Features
- **Hero** with a typing effect for roles, a short intro, highlight chips, and a **Download CV** button.
- **Skills** with technology icons, animated count-up stats, tools, and languages.
- **Projects** with a featured card, technology tags, live-demo and source links.
- **About** with a profile, passions, a developer-journey timeline, and certificates.
- **Courses & certifications** with a provider filter and verification links.
- **Contact form** that sends email through EmailJS.
- **Light and dark theme**, saved in `localStorage`.
- **Navbar** that highlights the section in view, plus a scroll-progress bar.
- **Dot-grid background texture** and subtle motion effects. Animations are reduced for visitors who prefer less motion.
- **Accessible and responsive**: landmarks, labelled controls, keyboard focus styles, and layouts checked at phone and desktop sizes.
- **SEO and sharing**: page metadata, a 1200×630 social preview image, an SVG favicon, and a custom 404 page.

## Tech stack
- React 19 and Vite 7
- Tailwind CSS 4 (class-based dark mode)
- Framer Motion
- Lucide React and React Icons
- EmailJS (`@emailjs/browser`)

## Getting started
```bash
git clone https://github.com/IbrahemMohammad09/MyPortfolio.git
cd MyPortfolio
npm install
npm run dev
```

Vite prints the local development URL in the terminal. The site is served under `/MyPortfolio/` because of the `base` setting in `vite.config.js`.

## Available scripts
- `npm run dev` — start the development server.
- `npm run build` — build the production assets into `dist/`.
- `npm run preview` — preview the production build.
- `npm run lint` — run ESLint.

## Updating the content
Almost all content lives in **`src/utils/data.js`**:

| What | Where in `data.js` |
| --- | --- |
| Skills (with icons) | `SKILLS_CATEGORY`, `ADDITIONAL_SKILLS` |
| Languages and stats | `LANGUAGES`, `STATS` |
| Projects | `PROJECTS` |
| Work and education timeline | `JOURNEY_STEPS` |
| Certificates | `COURSES` |
| Passions | `PASSIONS` |
| Social links | `SOCIAL_LINKS` |

**Add a skill:** add a line such as `{ name: "TypeScript", icon: SiTypescript }` to a list, and import the icon from `react-icons/si` at the top of the file.

**Add a project:** add an object to `PROJECTS` (title, description, image, tags, `liveUrl`, `repositoryUrl`, `status`, `category`). The first project is shown as the wide featured card.

**Update the CV:** replace the PDF in `src/assets/cv/`. The hero's Download CV button picks it up automatically, and disappears if the folder has no PDF.

## Configuration
The contact form reads its EmailJS settings from environment variables:

```
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
```

- For local development, copy `.env.example` to `.env` and fill in the values. `.env` is ignored by git.
- For deployment, add the same three names as repository secrets (Settings → Secrets and variables → Actions). The workflow passes them to the build.
- If a variable is empty, the code falls back to the values currently written in `src/components/Sections/ContactSection.jsx`, so the form keeps working. Once the secrets are set you can remove those fallbacks.
- An EmailJS public key is visible in the built site by design. Restrict allowed domains in the EmailJS dashboard to limit abuse. Never commit private credentials.

## Deployment
Every push to `main` runs `.github/workflows/main.yml`, which installs dependencies, builds the site, and publishes `dist/` to **GitHub Pages**.

## Project structure
```
src/
├─ App.jsx                      page layout and providers
├─ index.css                    Tailwind setup, global styles, dot-grid texture
├─ context/ThemeContext.jsx     light/dark theme state
├─ utils/
│  ├─ data.js                   all portfolio content
│  └─ helper.js                 shared animation variants
├─ assets/
│  ├─ images/                   photos, project screenshots, signature
│  └─ cv/                       CV PDF used by the Download CV button
└─ components/
   ├─ Navbar.jsx                navigation, active-section highlight, theme toggle
   ├─ ScrollProgress.jsx        scroll-progress bar
   ├─ SectionHeader.jsx         shared heading used by every section
   ├─ ProjectCard.jsx           project card (featured or regular)
   ├─ Courses.jsx               certificates with provider filter
   ├─ CountUp.jsx               animated number counter
   ├─ Typewriter.jsx            typing effect
   ├─ SuccessModal.jsx          confirmation after the form is sent
   ├─ Input/TextInput.jsx       form field with floating label
   └─ Sections/                 Hero, Skills, Projects, About, Contact, Footer
public/                         favicon, social preview image, 404 page
```

## Notes
- Large images (for example the profile photo and some project screenshots) are heavy. Converting them to WebP is the biggest remaining performance improvement.

## License
No license is specified. Contact the repository owner before reuse or redistribution.
