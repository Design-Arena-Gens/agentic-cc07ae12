## Developer Portfolio

A production-ready portfolio for a senior full stack engineer. It highlights experience, selected projects, writing, testimonials, and provides a contact workflow powered by a typed API endpoint.

### Features

- Hero detailing positioning, availability, and impact metrics
- Curated project case studies with dedicated detail pages
- Career timeline, skills matrix, and testimonials for social proof
- Blog section with markdown-powered articles and dedicated routes
- Contact form backed by a webhook-capable API (`/api/contact`)
- Dark-mode friendly design with glassmorphism accents and animations

### Tech Stack

- Next.js App Router (TypeScript) with Tailwind CSS v4
- Framer Motion, Lucide icons, React Markdown, and Zod validation
- Optional webhook integration via `CONTACT_WEBHOOK` environment variable

### Running Locally

```bash
npm install
npm run dev
```

Visit `http://localhost:3000` to explore the site.

### Deployment

Build the production bundle with `npm run build` and deploy to your preferred platform (Vercel recommended). The contact endpoint can forward submissions to any service by setting `CONTACT_WEBHOOK` to an HTTPS endpoint.
