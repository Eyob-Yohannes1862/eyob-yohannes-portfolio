# Eyob Yohannes Portfolio Website

Production-ready portfolio website for Eyob Yohannes, built with Next.js App Router, TypeScript and Tailwind CSS.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Build

```bash
npm run typecheck
npm run build
```

## Contact Form

The contact API route is intentionally safe by default. Without a configured email provider, submissions return a clear fallback message and direct visitors to `eyobdaman@gmail.com`.

Use `.env.local` for secrets. Do not commit secret values.

## Asset Placement

- Resume: `public/resume/Eyob_Yohannes_Data_Analyst_Resume.pdf`
- Profile photo: `public/images/eyob-yohannes-profile.jpg`
- Dashboard screenshots: `public/project-images/*`

## Vercel Deployment

1. Push the repository to GitHub.
2. Import the repository in Vercel.
3. Set environment variables from `.env.example` if a contact backend is added.
4. Run the default Next.js build command: `npm run build`.
5. Add a custom domain in Vercel Project Settings after DNS is ready.
