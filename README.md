# Gaurav Kardam — Personal Portfolio
# Gaurav Kardam — Portfolio

My personal portfolio website built using Next.js, React and TypeScript.

## Live Website

[Visit My Portfolio](https://gaurav-portfolio-hackode2.vercel.app/)

## GitHub

[View My GitHub Profile](https://github.com/gauravkardam9286-gif)

A clean, white-theme personal engineering portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, and a lightweight **Three.js 3D VLSI microchip** hero visual.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Adding Your Real Assets

1. **Profile Photograph (Hero Section)**
   Place your actual LinkedIn profile photo at:
   ```
   public/images/gaurav-profile.jpg
   ```
   (`.jpeg`, `.png`, and `.webp` are also auto-detected.)

2. **Resume PDF (Download Resume Button)**
   Place your resume PDF at:
   ```
   public/resume/Gaurav-Kardam-Resume.pdf
   ```
   Until added, the **Download Resume** button opens a clean notice dialog instead of serving a placeholder or broken file.

## Contact Form Backend

The contact form currently validates inputs on the client side and displays an honest preview notice. Connect `src/components/ContactSection.tsx` to a backend email provider (e.g., **Resend**, **Formspree**, or **EmailJS**) to send live messages.

## Scripts

- `npm run dev` — Start the development server
- `npm run build` — Build for production
- `npm run start` — Run the production server
- `npm run typecheck` — Check TypeScript types
