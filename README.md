# Zerodha Clone

A responsive stockbroker landing-page clone built with React.js and CSS as a frontend learning project.

> **Project brief:** SapphireIQ Student Project Guide  
> **Current stage:** All four modules implemented — deployment workflow added

## Overview

The goal is to recreate the landing-page structure of the Zerodha website using React, reusable components, and responsive CSS. This is an educational frontend project only.

## Technology

- **React 19** — component-based UI
- **Vite 6** — development server and production build tooling
- **CSS** — reset, base styles, and page styling

## Getting started

### Prerequisites

- Node.js 20.19+ or 22.12+
- npm

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

Open the local URL printed by Vite in your terminal (usually `http://localhost:5173`).

### Create a production build

```bash
npm run build
```

### Preview the production build

```bash
npm run preview
```

## Project structure

```text
zerodha-clone-sapphire-iq/
├── index.html
├── package.json
├── .gitignore
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    └── components/
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── Sections.jsx
        └── Footer.jsx
```

## Module roadmap

### Module 1 — Project Setup & Layout Foundations

**PRD objectives**
- Initialize the React project and folder structure.
- Set up a CSS reset/base stylesheet for consistent rendering.
- Break the page into a component hierarchy: Navbar, Hero, Sections, Footer.

**Implemented**
- Vite + React project scaffold and npm scripts.
- HTML entry point and React mounting file.
- CSS reset and base stylesheet.
- Root `App` component composing Navbar, Hero, Sections, and Footer.
- Placeholder components for each page region.
- `.gitignore` for dependencies, build output, and environment files.

**Checkpoint:** Run `npm install` and `npm run dev`; confirm that the page loads and displays all four placeholder regions. The initial placeholders were replaced as the subsequent modules were completed.

### Module 2 — Hero Section & Navigation

**PRD objectives**
- Build a responsive navigation bar with logo and links.
- Build the hero section with heading, subtext, and call-to-action buttons.
- Make the navigation sticky on scroll.

**Implemented**
- Sticky header with Zerodha-style wordmark, navigation links, and sign-in/sign-up actions.
- Responsive mobile navigation with an accessible toggle and close-on-link behavior.
- Hero copy using the current official homepage headline and supporting description.
- Primary sign-up call to action.
- Responsive CSS layout and a custom dashboard/chart illustration built with HTML and SVG.

**Checkpoint:** Verify the navigation remains visible while scrolling, the mobile menu opens/closes, and the hero adapts to desktop and mobile widths.

### Module 3 — Feature & Content Sections

**PRD objectives**
- Build reusable section components for features and stats.
- Populate them with realistic stockbroker-site content.
- Arrange content in a responsive grid.

**Implemented**
- Reusable `SectionHeading` and `ProductCard` components.
- Product cards and highlight cards rendered from JavaScript data arrays.
- Statistics area, product ecosystem, platform highlights and CTA section.
- Responsive CSS Grid layouts for desktop, tablet and mobile.

**Checkpoint:** Product and highlight cards are generated from data arrays rather than repeated hardcoded markup.

### Module 4 — Footer, Polish & Deployment

**PRD objectives**
- Build a responsive footer with links and legal text.
- Test and fix layout issues across mobile, tablet and desktop widths.
- Deploy the finished site.

**Implemented**
- Responsive multi-column footer with company, support and account links.
- Educational-project disclaimer and trademark/financial-advice clarification.
- Responsive breakpoints, keyboard focus styles and reduced-motion support.
- Page metadata and social preview tags.
- GitHub Actions workflow to build and deploy the Vite site to GitHub Pages.

**Deployment activation:** In the repository, open **Settings → Pages**, set the build and deployment source to **GitHub Actions**, then push to `main` or run the workflow from the Actions tab. The workflow builds the site with the repository subpath and publishes the `dist` folder.

## Learning outcomes

- Plan a component tree from a visual design.
- Build reusable React components.
- Establish a consistent CSS baseline.
- Develop and build a React application with Vite.

## Project status

- [x] Module 1 scaffold and component placeholders added.
- [ ] Module 1 local run/build verification.
- [x] Module 2 implementation committed to GitHub.
- [ ] Module 2 local responsive and sticky-navigation verification.
- [x] Module 3 — Feature & Content Sections implemented and committed.
- [x] Module 4 — Footer, responsive polish and deployment workflow committed.
- [ ] GitHub Pages source enabled in repository settings.
- [ ] GitHub Actions deployment run and live URL verified.
- [ ] Local production build and cross-device browser checks.

## Disclaimer

This is an educational frontend recreation project. It is not affiliated with, endorsed by, or connected to Zerodha. It does not provide brokerage, trading, investment, or financial services. Brand names and references belong to their respective owners.
