# Zerodha Clone — SapphireIQ Internship

**Student:** Rudra Bhullar  
**Domain:** Frontend  
**Project type:** Educational landing-page recreation

## Overview

A responsive React recreation of a stockbroker/investing-platform landing page. The project demonstrates component composition, responsive navigation, reusable content sections, CSS layout, accessibility basics and a GitHub Pages deployment workflow. It is a frontend demonstration only; it does not provide brokerage, trading, account or investment services.

## Tech stack

- React 19
- Vite 6
- JavaScript (ES modules)
- CSS
- GitHub Actions and GitHub Pages workflow

## Features implemented

- Sticky navigation with responsive mobile menu and accessible expanded state
- Hero section with responsive layout and custom HTML/SVG market dashboard illustration
- Reusable product cards, statistics, platform highlights and call-to-action section
- Responsive multi-column footer with legal/educational disclaimer
- Keyboard focus styles and reduced-motion support
- Page metadata and social preview metadata

## Project structure

```text
.
├── .github/workflows/deploy.yml
├── .gitignore
├── index.html
├── package.json
├── README.md
└── src/
    ├── components/
    │   ├── Footer.jsx
    │   ├── Hero.jsx
    │   ├── Navbar.jsx
    │   └── Sections.jsx
    ├── App.jsx
    ├── index.css
    └── main.jsx
```

## Getting started

Prerequisites: Node.js 20.19+ or 22.12+, and npm.

```bash
git clone https://github.com/rudraism19/Zerodha-Clone-Sapphire-IQ.git
cd Zerodha-Clone-Sapphire-IQ
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

## Build, lint and preview

```bash
npm run lint
npm run build
npm run preview
```

## Module breakdown

1. **Setup and layout foundations:** Vite/React entry point, base CSS reset and Navbar/Hero/Sections/Footer component hierarchy.
2. **Hero and navigation:** sticky header, responsive mobile navigation, hero copy, call to action and SVG dashboard illustration.
3. **Feature and content sections:** reusable section headings, product cards, statistics, platform highlights and responsive grids.
4. **Footer, polish and deployment:** responsive footer, disclaimer, metadata, focus/reduced-motion styles and GitHub Pages workflow.

## Environment variables

No environment variables are currently required.

## API reference

Not applicable. This is a static frontend project and does not expose or consume a project API.

## Tests and quality checks

No automated unit or browser tests are currently included. Run the lint and production build commands above before submission. Responsive visual checks at 375px, 768px and desktop widths, plus keyboard navigation, still need to be completed and recorded.

## Deployment

The repository includes `.github/workflows/deploy.yml`, which builds and deploys to GitHub Pages. Enable **Settings → Pages → Build and deployment → GitHub Actions**, then inspect the Actions run.

**Live URL:** Not verified. Add the actual GitHub Pages URL here after a successful deployment; do not submit an untested URL.

## Screenshots

Screenshots are not currently stored in this repository. Capture the running application at mobile, tablet and desktop widths and add the images to a `screenshots/` folder before final submission.

## Known limitations

- Sign-in, sign-up, product and support links are visual/navigation examples; there is no authentication or brokerage backend.
- The project is not affiliated with or endorsed by Zerodha.
- GitHub Pages configuration and the deployed live URL must be verified by the repository owner.
- No automated test suite is included.

## License and attribution

This is an educational student project. Zerodha names and trademarks belong to their respective owners. No financial or investment advice is provided.
