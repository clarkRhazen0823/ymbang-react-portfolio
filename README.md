# Clark Rhazen Ymbang — Personal Portfolio

> A modern, responsive developer portfolio built with React and Vite, showcasing my projects, skills, and background as a first-year BSIT student.

**🌐 Live Demo:** [https://react-portfolio-silk-three.vercel.app](https://react-portfolio-silk-three.vercel.app)

---

## Overview & Purpose

This portfolio serves as my personal online presence as a first-year Bachelor of Science in Information Technology (BSIT) student based in Santa Barbara, Iloilo, Philippines. Its purpose is to:

- Present who I am, my background, and my goals as a developer.
- Showcase real academic and personal projects with descriptions, tags, and source links.
- Provide a direct contact channel through a fully functional contact form powered by EmailJS.
- Demonstrate my current front-end development skills through the design and code of the site itself.

---

## Tech Stack

| Category | Technologies |
| --- | --- |
| **Framework** | React 19 + Vite |
| **Styling** | Tailwind CSS v4 (`@tailwindcss/vite`) |
| **Typography** | Inter · Playfair Display Variable (`@fontsource`) |
| **Icons** | `react-icons` — Lucide (`lu`) with brand fallbacks (`fa6`, `si`, `di`, `vsc`) |
| **Email Service** | `@emailjs/browser` |
| **Deployment** | Vercel |
| **Linting / Formatting** | ESLint + Prettier |

---

## Key Features

- **Glassmorphic Design System** — dark-themed UI (`#12100f` base) with translucent glass cards, orange accent (`#ff6d1f`), glow borders, and floating particles.
- **Fixed Responsive Navbar** — desktop pill navigation + mobile slide-down menu with smooth scroll, auto-hide on open link, and scroll-aware glass blur.
- **Hero Section** — headline, CTA buttons (Contact Me / Download CV), animated social links, and an infinite marquee of tech & tool icons.
- **About Section** — personal bio, a highlight grid (Web Development, Java & Core Programming, Hands-On Projects, Continuous Learning), and a quote card.
- **Projects Section** — card grid with cover images, tech tag pills, hover-revealed overlay links for Live Demo and GitHub, and a graceful "unavailable" dialog for work-in-progress links.
- **Contact Section** — form with Name, Email, Phone, Subject, and Message fields; sends the inquiry to my inbox and an auto-reply to the sender via two independent EmailJS calls; top-right snackbar notification with 5-second auto-dismiss.
- **EmailJS HTML Templates** — two responsive table-based email templates (`src/assets/`) styled to match the portfolio theme for both the contact notification and client auto-reply.
- **Footer** — navigation links and social icon links (GitHub, LinkedIn, Twitter) using Lucide icons.

---

## Project Showcase

### Click to Vote

A digital election system built for the Iloilo National High School SHS Learner Government elections. Features role-based access, real-time vote monitoring, automated tallying, and audit trails. Evaluated "Excellent" under ISO/IEC 25010 and "Acceptable" (SUS 92.50).

**Stack:** HTML · CSS · JavaScript · PHP · Supabase

---

### PAPSI School Website *(Ongoing)*

A responsive 5-page institutional website prototype for Philippine American Progress School, Inc. — centralizing school history, academic tracks, faculty directory, and campus inquiries. A Phase 2 full-stack upgrade is planned.

**Stack:** HTML · CSS

---

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the project root:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_contact_template_id
VITE_EMAILJS_AUTOREPLY_ID=your_autoreply_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

> Responsive HTML email templates are in `src/assets/contact-email-template.html` and `src/assets/autoreply-email-template.html`.

### 3. Run Locally

```bash
npm run dev
```

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the production bundle |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the project |
| `npm run format` | Format all files with Prettier |
| `npm run format:check` | Check formatting without writing |

---

## Project Structure

```text
src/
├── assets/               # Email HTML templates
├── components/           # Reusable UI components (Button, AnimatedBorderButton, etc.)
├── layout/               # Navbar, Footer
├── sections/             # Hero, About, Projects, Contact
├── App.jsx
├── index.css             # Tailwind theme + global styles
└── main.jsx
public/
├── projects/             # Project cover images
├── hero-bg.jpg
└── profile-photo.jpg
```
