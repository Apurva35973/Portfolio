<<<<<<< HEAD
# Apurva Rajiv Shinde — Backend Developer Portfolio

A high-craft, animated personal portfolio built with **React 18, TypeScript, Vite, Tailwind CSS, Framer Motion, Lenis, and React Three Fiber**, featuring an embedded **Gemini AI assistant** backed by a secure `/api/chat` proxy.

## Visual Direction

**Obsidian Glass + Electric Violet**: deep `#07080d` obsidian canvas, frosted glass panels, electric violet (`#8b5cf6`) and cyan (`#22d3ee`) accents, `Space Grotesk` + `Plus Jakarta Sans` + `JetBrains Mono` typography, lazy-loaded 3D hero element with aurora fallback, and circular dark/light theme transition.

## Folder Structure

```text
.
├── index.html                        # Vite entry, SEO meta, JSON-LD Person schema, CSP
├── vite.config.ts                    # Vite build + dev-only /api/chat middleware (.env)
├── tailwind.config.js                # Custom typography, colors, shadows, radii
├── public/assets/                    # Resume PDF, avatar photo, favicon, project SVGs
├── proxy/
│   ├── cloudflare-worker.js          # Production Cloudflare Worker proxy for GitHub Pages
│   └── wrangler.toml                 # Worker config (ALLOWED_ORIGIN)
├── src/
│   ├── App.tsx                       # Lenis smooth scroll, MotionConfig, lazy chatbot
│   ├── index.css                     # CSS design tokens (dark/light), noise & marquee
│   ├── data/portfolio.ts             # Single source of truth for all portfolio content
│   ├── lib/
│   │   ├── animations.ts             # Shared Framer Motion variants
│   │   └── sanitize.ts               # DOMPurify-sanitized markdown-lite renderer
│   ├── hooks/
│   │   ├── useTheme.ts               # Dark/light toggle + circular View Transition
│   │   ├── useGitHub.ts              # Public GitHub REST API + language breakdown
│   │   └── useGemini.ts              # /api/chat SSE client, 10-turn cap, cooldown
│   ├── components/
│   │   ├── Preloader.tsx             # Skippable once-per-session intro counter
│   │   ├── CustomCursor.tsx          # Desktop dot + trailing spring ring
│   │   ├── MagneticButton.tsx        # GPU-accelerated magnetic CTA wrapper
│   │   ├── Navbar.tsx                # Scroll progress, hide-on-scroll, active pill
│   │   ├── Hero3DBackground.tsx      # Lazy-loaded R3F 3D mesh + WebGL fallback
│   │   └── Chatbot/ChatbotWidget.tsx # Glassmorphic Gemini chat UI + mobile sheet
│   └── sections/                     # Hero, About, Skills, Experience, Projects, GitHub, Certifications, Contact, Footer
├── .env.example                      # Template for local GEMINI_API_KEY & VITE_CHAT_API_URL
└── .gitignore                        # Ignores .env, .env.local, .dev.vars, dist, node_modules
```

## Quick Start (Local Development)

1. Install dependencies:
   ```powershell
   npm install
   ```
2. Ensure your Gemini API key is in `.env` or `.env.local` (already git-ignored):
   ```env
   GEMINI_API_KEY=your_google_ai_studio_key
   ```
   > **Security**: `vite.config.ts` loads `GEMINI_API_KEY` strictly on the Node dev server via `/api/chat` middleware. Never rename it to `VITE_GEMINI_API_KEY`, or Vite will bundle it into browser JavaScript.
3. Start the dev server:
   ```powershell
   npm run dev
   ```

## Editing Portfolio Content

- Update `src/data/portfolio.ts` to edit bio, skills, internship bullets, projects, live/repo URLs, or certifications.
- Replace `public/assets/project-*.svg` with real screenshots and `public/assets/resume.pdf` whenever updating your CV.

## Deploying to GitHub Pages + Cloudflare Worker

Because GitHub Pages hosts static files only, deploy `proxy/cloudflare-worker.js` to hold `GEMINI_API_KEY` safely server-side:

1. Deploy the Cloudflare Worker:
   ```powershell
   cd proxy
   npx wrangler login
   npx wrangler secret put GEMINI_API_KEY
   npx wrangler deploy
   ```
2. Set `ALLOWED_ORIGIN` in `proxy/wrangler.toml` to `https://apurva35973.github.io`.
3. Build the static bundle with your deployed Worker URL:
   ```powershell
   $env:VITE_CHAT_API_URL="https://apurva-portfolio-gemini-proxy.<subdomain>.workers.dev"
   npm run build
   ```
4. Publish the `dist/` directory to GitHub Pages (e.g. via GitHub Actions `actions/deploy-pages`).

### API Key Hardening Reminder

In **Google AI Studio / Google Cloud Console**:
- Restrict the key strictly to the **Generative Language API**.
- Set daily and per-minute **quota caps** to prevent unexpected billing or abuse.
=======
# Portfolio
Personal portfolio built with React, Tailwind CSS and Framer Motion, featuring smooth animations and a Gemini-powered AI chatbot.
>>>>>>> e759fa1e7486b7174a667e37e051c806afaa70b7
