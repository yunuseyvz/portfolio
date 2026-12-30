<div align="center">
<img alt="Portfolio" src="public/preview.png" width="90%">
</div>

# Portfolio

Personal portfolio and resume site — live at [yuemya.de](https://yuemya.de). Built with [Next.js](https://nextjs.org/) and self-hosted.

## Features

- **Resume-style home page** — experience, freelance clients, and education rendered from the data files, with a link to the CV as a PDF
- **On-demand LaTeX CV generation** — the [`/api/generate-cv`](app/api/generate-cv/route.ts) route compiles the LaTeX sources in `data/cv/` with [tectonic](https://tectonic-typesetting.github.io/).
- **Projects page** — searchable, filterable showcase split into client work, software projects, and design & research, plus a short homelab list
- **Project detail pages** — static generation with image collages that keep every image uncropped

## Tech Stack

- [Next.js](https://nextjs.org/) 16 + [React](https://react.dev/) 19 + [TypeScript](https://www.typescriptlang.org/) + [Tailwind CSS](https://tailwindcss.com/)
- [tectonic](https://tectonic-typesetting.github.io/) for LaTeX CV compilation
- [Docker](https://www.docker.com/) multi-stage build, deployed with [Coolify](https://coolify.io/)


## Getting Started Locally

1. Clone this repository:

   ```bash
   git clone https://github.com/yunuseyvz/portfolio
   cd portfolio
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the dev server:

   ```bash
   npm run dev
   ```

4. Open [data/resume.tsx](./data/resume.tsx) and make changes — the site is fully driven by the data files in [`data/`](./data/).

## License

Licensed under the [MIT license](./LICENSE).
