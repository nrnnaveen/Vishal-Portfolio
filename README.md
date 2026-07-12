# Vishal M — Chemical Engineering Portfolio

A premium, industry-styled portfolio site for a Chemical Engineering undergraduate,
built with React + Vite, Tailwind CSS, and Framer Motion. Visual language borrows from
P&ID (piping & instrumentation) schematics, blueprint grids, and instrument tags to
speak directly to a chemical/process-engineering audience rather than a generic
developer template.

## Tech Stack

- **React 19** + **Vite** — build tooling
- **Tailwind CSS 3** — styling, with a custom design-token theme in `tailwind.config.js`
- **Framer Motion** — scroll-reveal and micro-interaction animations
- **lucide-react** — icon set

## Project Structure

```
vishal-portfolio/
├── public/
│   ├── favicon.svg
│   └── Vishal_M_Resume.pdf      # downloadable resume (wired to "Download Resume" buttons)
├── src/
│   ├── components/
│   │   ├── Nav.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── EducationTimeline.jsx
│   │   ├── FocusAreas.jsx
│   │   ├── FeaturedProject.jsx
│   │   ├── FieldExposure.jsx
│   │   ├── CertificationsRoles.jsx
│   │   ├── CareerJourney.jsx     # signature process-flow diagram
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   ├── SectionHeading.jsx
│   │   └── BlueprintBackground.jsx
│   ├── data.js                  # ALL resume content lives here — edit this file to update the site
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── package.json
```



