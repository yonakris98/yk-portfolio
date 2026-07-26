# Yonatan Kristanto — Enterprise Cybersecurity Portfolio

Premium portfolio template built with React + Vite + Tailwind CSS.

Features
- Dark glassmorphism UI, premium enterprise feel
- Framer Motion animations (fade, slide, stagger, floating)
- Mouse parallax (hero), animated counters, scroll progress
- Responsive (desktop / tablet / mobile)
- Accessibility considerations (aria labels, keyboard focus)
- SEO basics: meta, OG, Twitter card, favicon, robots, sitemap
- Production-ready Tailwind config

Tech
- React 18
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React, React Icons
- React Scroll
- GSAP available (already in package.json)

Getting started (local)
1. Install
   npm install

2. Run dev
   npm run dev
   open http://localhost:5173

3. Build
   npm run build
   npm run preview

Netlify deployment
1. Create a new site on Netlify (drag & drop or link your GitHub repo).
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Environment: set NODE_VERSION if needed (recommended >= 18).
5. Optionally set redirects, headers.

Performance tips
- Keep images (if added) optimized and lazy-loaded.
- Avoid heavy runtime libraries; prefer Framer Motion over GSAP unless needed for complex timelines.
- Use Lighthouse and check accessibility and performance suggestions.

Accessibility & SEO
- Add real resume PDF at `/public/resume.pdf`.
- Update meta tags and OG image.
- Ensure proper color contrast if you change palette.

Customize
- Edit src/utils/data.js to match your resume, case studies, and contact details.
- Replace favicon and og-image in public/.

License
- MIT — adapt and use as you like.
