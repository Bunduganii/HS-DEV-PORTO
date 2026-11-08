# Hamse Saed — Portfolio

Personal portfolio of **Hamse Saed Abdi Mohamed**, Software Engineer & Full-Stack Developer.
Built with **React + Vite**, plain **CSS variables**, **Framer Motion** and **Lucide** icons.

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build → dist/
npm run preview   # serve the production build
```

## Folder structure (where to look)

```
public/
  images/            your photos (hamse-dark = night, hamse-light = day; .webp + .jpg)
  icons/favicon.svg
  Hamse_Saed_CV.pdf  the CV downloaded by the "Download CV" button
src/
  main.jsx           entry: router + theme provider + global CSS
  App.jsx            layout (navbar / routes / footer) + scroll handling
  config/site.js     ★ YOUR DETAILS: name, email, phone, links, CV path
  data/              ★ CONTENT: projects.js, skills.js, experience.js
  context/ThemeContext.jsx   dark/light state, saved in localStorage
  hooks/
    useTilt.js           3D pointer-tilt effect (cards, photo, terminal)
    useActiveSection.js  highlights the current section in the navbar
  services/contactService.js  sends the contact form + validation
  utils/scroll.js
  styles/
    themes.css       ★ all colours for dark & light (CSS variables)
    global.css       reset, fonts, layout helpers
  components/
    layout/          Navbar, Footer, ScrollProgress
    ui/              Button, SectionHeading, Reveal, ThemeToggle, BrandIcons
    effects/         DotGlobe (canvas 3D globe), ThemePortrait (3D flipping photo)
    projects/        ProjectCard, ProjectPreview (illustrated UI mock-ups)
  sections/          Hero, Projects, About, Skills, Experience, Contact
  pages/             Home, ProjectDetails (/projects/:slug), NotFound
```

Every component keeps its CSS in a file next to it (`Navbar.jsx` + `Navbar.css`).

## Common edits

| Want to…                     | Edit                                   |
|------------------------------|----------------------------------------|
| Change email/phone/links     | `src/config/site.js`                   |
| Add or edit a project        | `src/data/projects.js`                 |
| Add real project screenshots | put images in `public/projects/<slug>/` and list them in that project's `screenshots: [{ src, alt }]` |
| Add repo / live demo link    | set `repo` / `demo` in `projects.js`   |
| Change colours               | `src/styles/themes.css`                |
| Replace the CV               | overwrite `public/Hamse_Saed_CV.pdf`   |

## 3D & animation

- **DotGlobe** draws a rotating 3D point sphere on a canvas with plain math (rotation + perspective projection), so no 3D library is needed. It pauses when it's off-screen.
- **ThemePortrait** is a two-sided card: the night photo is on the front and the day photo is on the back. Switching the theme flips it 180° in 3D.
- **useTilt** makes cards lean toward the mouse with spring physics. Inner layers sit at different `translateZ` depths, which creates parallax.
- Visitors who turn on "reduce motion" in their system settings get these animations turned off.

## Contact form

**Recommended: Web3Forms (no activation step).** Go to https://web3forms.com, enter `hamsessaed@gmail.com` and copy the access key they email you. Put it in `.env` as `VITE_WEB3FORMS_KEY=...` (and in Vercel → Settings → Environment Variables). Every message then goes straight to Gmail.

Without a key, the form falls back to the options below.

It works out of the box through **FormSubmit**, with no account needed.
**The first message sent triggers an activation email to `hamsessaed@gmail.com`. Click "Activate Form" in that email**, and every message after that is delivered.

To use **EmailJS** instead:
1. Create a free account at emailjs.com, add an email service and a template that uses `{{from_name}}`, `{{reply_to}}`, `{{subject}}`, `{{message}}`.
2. Copy `.env.example` → `.env` and fill `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY`.
3. On Vercel, add the same three variables under *Project → Settings → Environment Variables*.

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. On vercel.com → *Add New Project* → import the repo. Vercel detects Vite automatically (build `npm run build`, output `dist`).
3. Deploy. `vercel.json` already routes `/projects/...` URLs to the app.
