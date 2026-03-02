# Indresh Tomar - AI-Focused Full Stack Engineer Portfolio

A production-grade, AI-focused portfolio built with Next.js, Tailwind CSS, and Framer Motion. This project follows strict layout guidelines and a premium dark design system.

## Project Architecture

This application acts as a high-performance modern web app showcasing system design and implementation skills:
- **Framework:** Next.js (App Router)
- **Styling:** Tailwind CSS (v4 standard native CSS setup)
- **Animations:** Framer Motion (subtle scroll-linked and fade-up animations)
- **Icons:** Lucide React
- **Typography:** Inter (via `next/font/google`)

### Principles Adhered To:
- **Stateless APIs & Scalability:** Designed to be stateless, lightweight, and deployable to edge environments.
- **Strict Layout Design:** Custom spacing tokens, consistent padding (`py-24`, max width containers `max-w-6xl`) enforce a disciplined visual hierarchy.
- **Aesthetic Guidelines:** Uses a pure `#0B0F19` background and `#111827` cards with subtle white borders (`border-white/10`) to eliminate visual clutter and ensure an airy, minimal, and highly professional engineering presence.

## Deployment Instructions

### Local Development

1. Clone the repository and navigate into the project root.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

### Vercel Deployment

1. **Push to GitHub**: Make sure the repository is pushed to a Git provider (e.g., GitHub, GitLab).
2. **Import Project**: Log in to [Vercel](https://vercel.com/) and click **Add New Project**.
3. **Select Repository**: Select the repository you just pushed.
4. **Configure Project**:
   - Framework Preset should automatically be detected as **Next.js**.
   - Root Directory should be left as default unless specified.
   - Build Command: `npm run build`
   - Output Directory: `.next`
5. **Deploy**: Click the **Deploy** button. Vercel will build the Tailwind variables natively and deploy as an optimized edge application.

## System Design Considerations

As highlighted in the system design section of the application, building AI systems usually requires:
- Streaming text endpoints to relay API results directly to clients without timing out.
- A strong caching layer (like Redis) separating the ML inference layer and the fast delivery layer.
- Persistence mechanisms (MongoDB) to maintain operational history securely.

These scalable principles are the backbone for transitioning proof-of-concept AI apps into robust production systems.
