# Ajay Kumar Prasad — Portfolio

A responsive multi-page portfolio built with Next.js App Router, TypeScript, Tailwind CSS v4, Framer Motion and Lucide icons.

## Run locally
1. Install Node.js (20.9+ recommended).
2. Open this folder in VS Code.
3. Run `npm install`
4. Run `npm run dev`
5. Visit http://localhost:3000

## Before publishing
- Replace the profile placeholder in `src/app/about/page.tsx` with your own photo.
- Add your CV as `public/resume/ajay-kumar-prasad-cv.pdf`.
- Update `src/data/site.ts` with your actual email, phone, WhatsApp and social links.
- Update project URLs and screenshots in `src/data/projects.ts`. Demo entries are clearly marked as placeholders.
- The contact form currently opens the visitor's email app using a `mailto:` link. Connect an email API/backend before production if you want server-side delivery.
- Replace sample testimonials with approved real client feedback.

## Build
`npm run build`
`npm start`

## Pages
Home `/`, About `/about`, Services `/services`, Experience `/experience`, Projects `/projects`, Contact `/contact`.
