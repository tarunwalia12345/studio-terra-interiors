# Studio Terra Interiors
A fictional Dubai interior design portfolio built with Next.js 15, TypeScript, Tailwind CSS, shadcn-style Radix primitives, React Hook Form, Zod, Framer Motion and Resend.

## Local development
Requires Node.js 20 or newer. Run `npm install`, copy `.env.example` to `.env.local`, then `npm run dev`. Open http://localhost:3000. Google fonts are downloaded by Next.js during build.

## Email
Create a Resend API key and verify your sending domain. Set RESEND_API_KEY, CONSULTATION_FROM_EMAIL (e.g. Studio Terra <consultations@your-verified-domain.com>), and CONSULTATION_TO_EMAIL (your actual inbox). Never expose the API key using NEXT_PUBLIC_. Without credentials the form correctly reports an error, not a fake success. Add durable rate limiting and bot protection before a public launch; the included honeypot and input validation are only basic safeguards.

## Deploy
Push the entire folder to a GitHub repository (not node_modules or .env.local). Import it in Vercel, select Next.js, add the three environment variables, and deploy. Run npm run typecheck and npm run build locally before publishing. Replace fictional projects, testimonials, address and social link with verified business information; add a privacy notice appropriate to the real business. No actual Instagram account is assumed.

## Interactions
Filter projects, open a project, close with Escape or outside click; use the before/after range with touch, mouse, or arrows; complete the four-question quiz and prefill the form. Quiz ties use the first matching style in the defined order. SVG illustrations are original procedural concept art, not photographs.
