# React Router + Hono + Cloudflare Workers Template

A minimal starter template for building full-stack apps with React Router 7, Hono, and Cloudflare Workers.

## Stack

- **React 19** + **React Router 7** (SSR)
- **Hono** server adapter
- **Vite 7** bundler
- **Tailwind CSS 4** + **DaisyUI 5**
- **Cloudflare Workers** deployment

## Getting Started

```bash
pnpm install
pnpm run dev
```

## Scripts

| Script | Description |
|---|---|
| `pnpm run dev` | Start dev server with hot reload |
| `pnpm run build` | Production build (React Router + Vite) |
| `pnpm run minify-server` | Minify the server bundle with Terser post-build |
| `pnpm run start` | Run with wrangler (Cloudflare Workers dev) |
| `pnpm run deploy` | Build and deploy to Cloudflare Workers |
| `pnpm run typecheck` | Type-check with tsc |

> **Note:** The `minify-server` script runs Terser on the server bundle as a separate post-build step rather than using Vite's built-in minification. This is necessary because enabling server minification through Vite conflicts with the Wrangler CLI in the current version of `react-router-hono-server`.

## Project Structure

```
app/
  app.css             # Tailwind + DaisyUI setup + prose typography utilities
  entry.client.tsx    # Client hydration
  entry.server.tsx    # SSR streaming
  root.tsx            # Root layout
  routes.ts           # Route config
  routes/
    home.tsx          # Index route
  components/
    nav.tsx           # Navbar
    footer.tsx        # Footer
  server/
    index.ts          # Hono server setup
```

## Deployment

Configure your worker name and custom domains in `wrangler.toml`, then:

```bash
pnpm run deploy
```
