# Imran Khan – Frontend Developer portfolio

My personal portfolio, built with **Next.js, TypeScript and Tailwind CSS**.

I'm a Frontend Developer student at Futuregames in Stockholm, looking for a **LIA internship from 4 January to 21 May 2027**.

- **Live site:** https://imrankhan-dev.vercel.app
- **CV:** [Imran_Khan_CV.pdf](public/Imran_Khan_CV.pdf)

## What's on the site

- **Selected projects:** SmartHome (my graduation project with Supabase), HSS Scout (4-person team, client brief) and Recipe Finder, each with screenshots, live demo and code links.
- **About me:** a clickable "My path" timeline from my Computer Science degree through restaurant leadership to Futuregames.
- **Skills:** my core stack (React, Next.js, TypeScript, Supabase). Click a skill to see the projects where I used it.

## Tech

- Next.js (App Router) and React
- TypeScript
- Tailwind CSS 4
- Self-hosted fonts (Inter, Space Grotesk)
- Deployed on Vercel

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Project structure

```
app/          layout, page and global styles
components/   Header, Hero, Projects, About, Skills, Contact
data/site.ts  all text, projects, path steps and skills in one place
public/       photo, project screenshots and CV
```

To update the content, edit `data/site.ts`.
