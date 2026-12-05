# RohitFlix — Developer Portfolio

A cinematic, Netflix-inspired independent portfolio for Rohit Roy. Built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion and Lucide React.

## Local development

Use a Node.js version supported by the installed Next.js version.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Run `npm run build` to verify the production build, and `npm start` to serve it locally.

## Features

- Project collection and case studies, search and recently viewed projects
- Recruiter, developer and explorer modes
- Public GitHub profile statistics with an unavailable-data fallback
- Experience, skills, education, achievements and resume
- Local generated artwork, responsive layout and keyboard navigation

## Deployment

Import this repository in Vercel, select the Next.js preset, and deploy the main branch. No API secrets are needed for the public GitHub profile request. After obtaining the public URL, configure metadataBase and canonical URL in the root layout for absolute social preview URLs. Review the public resume for personal information before deployment.

## Maintenance

Portfolio content lives in `src/app/page.tsx`, styles in `src/app/globals.css`, metadata in `src/app/layout.tsx`, and assets in `public/`. Artwork is illustrative, not actual project screenshots. This project is not affiliated with Netflix.
