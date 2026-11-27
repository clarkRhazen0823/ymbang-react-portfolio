# Clark Rhazen Ymbang — Portfolio

Personal portfolio website built with React, Vite, and Tailwind CSS.

**Live Demo:** [https://portfolio-v2-six-red-65.vercel.app/](https://portfolio-v2-six-red-65.vercel.app/)

## Tech Stack

- **Framework:** React + Vite
- **Styling:** Tailwind CSS
- **Icons:** `react-icons` (Lucide + brand icon fallbacks)
- **Contact Form:** EmailJS (`@emailjs/browser`)

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Run linter
npm run lint
```

## Environment Variables

To enable the contact form locally, configure the following variables in `.env`:

- `VITE_EMAILJS_SERVICE_ID`
- `VITE_EMAILJS_TEMPLATE_ID`
- `VITE_EMAILJS_AUTOREPLY_ID`
- `VITE_EMAILJS_PUBLIC_KEY`
