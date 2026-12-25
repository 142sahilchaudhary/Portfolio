# Sahil Kumar — Full Stack Developer Portfolio

**Live Website:** https://sahilportfolio-opal.vercel.app/

A modern, dark-themed, responsive full-stack developer portfolio built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and an **Express.js** backend API for secure contact form handling.

---

## Key Features

- **Centralized Editing**
  - All personal information, skills, navigation, hero copy, education placeholders, resume summary, and social links live in [`frontend/src/data/config.js`](frontend/src/data/config.js).
  - All project cards live in [`frontend/src/data/projects.js`](frontend/src/data/projects.js).
- **Premium Design & UX**
  - Obsidian / deep navy dark theme with purple and electric blue gradients.
  - Glassmorphism cards, subtle ambient gradient orbs, grid backdrop, and responsive mobile-first layouts.
  - **Light / Dark mode toggle** persisted in `localStorage`.
  - Smooth scroll reveals, typing animation, brief loading screen, desktop-only custom cursor glow, and back-to-top button.
  - Accessible navigation, focus rings, ARIA attributes, skip-to-content link, and `prefers-reduced-motion` support.
  - Custom **404 Not Found** page via React Router.
- **Truthful Resume & Project Placeholders**
  - No invented experience, testimonials, certifications, or fake skill percentages.
  - Empty project/social URLs trigger helpful placeholder notices instead of broken links.
  - Drop your real PDF at `frontend/public/resume.pdf` anytime to enable live PDF preview & downloads.
- **Secure Express.js Contact Backend**
  - Strict input validation on both frontend and backend.
  - Hidden honeypot field against spam bots.
  - `helmet` security headers, configurable CORS allowlist, and `express-rate-limit`.
  - Honest delivery status: sends via **SMTP** when configured, or persists to `backend/data/messages.jsonl` locally when `ALLOW_FILE_STORAGE=true`, returning a real confirmation reference ID (or `503` if neither is enabled).

---

## Folder Structure

```text
Portfolio/
├── frontend/
│   ├── public/
│   │   ├── favicon.svg
│   │   └── README-RESUME.txt
│   ├── src/
│   │   ├── assets/                 # Optimized project preview images
│   │   ├── components/             # Navbar, Footer, Modals, ThemeToggle, Toast, etc.
│   │   ├── data/
│   │   │   ├── config.js           # SINGLE centralized personal config file
│   │   │   └── projects.js         # Centralized project showcase data
│   │   ├── hooks/                  # useTheme, useTypingEffect, useActiveSection, etc.
│   │   ├── pages/                  # Home.jsx, NotFound.jsx
│   │   ├── sections/               # Hero, About, Skills, Projects, Education, Resume, Contact
│   │   ├── styles/index.css        # Tailwind layers & custom utility styles
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   └── vite.config.js
├── backend/
│   ├── config/env.js               # Environment & CORS parser
│   ├── controllers/                # health.controller.js, contact.controller.js
│   ├── middleware/                 # validateContact, rateLimiter, errorHandler
│   ├── models/                     # contactMessage.model.js
│   ├── routes/                     # health.routes.js, contact.routes.js
│   ├── services/                   # mail.service.js (SMTP), storage.service.js (JSONL)
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── package.json
├── .gitignore
└── README.md
```

---

## Getting Started (macOS Terminal)

### Prerequisites
- Node.js **18+** (`node -v`)
- npm **9+** (`npm -v`)

### 1. Install Dependencies

From the project root (`Portfolio/`):

```bash
cd backend && npm install
cd ../frontend && npm install
cd ..
```

*(Or simply run `npm run install:all` from the root directory.)*

### 2. Configure Environment Variables

Copy the example env files:

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

#### Backend (`backend/.env`)
- `PORT`: Defaults to `5001` (avoids macOS AirPlay Receiver conflict on port `5000`).
- `CLIENT_ORIGINS`: Comma-separated allowed origins (e.g. `http://localhost:5173,http://127.0.0.1:5173`).
- `ALLOW_FILE_STORAGE`: Defaults to `true` so contact messages are genuinely saved to `backend/data/messages.jsonl` during local dev even without SMTP credentials.
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`, `CONTACT_TO_EMAIL`: Optional. When all required values are set, the API sends real emails via Nodemailer instead of only writing to disk.

#### Frontend (`frontend/.env`)
- Leave `VITE_API_BASE_URL` empty in local development so Vite proxies `/api` directly to `http://localhost:5001`.
- In production (Vercel), set `VITE_API_BASE_URL` to your deployed backend URL (e.g. `https://your-api.onrender.com`).

### 3. Run Locally

Open two terminal tabs from the project root:

**Terminal 1 — Backend API (`http://localhost:5001`):**
```bash
cd backend
npm run dev
```

**Terminal 2 — Frontend App (`http://localhost:5173`):**
```bash
cd frontend
npm run dev
```

Check backend health:
```bash
curl http://localhost:5001/api/health
```

### 4. Production Build Check

```bash
cd frontend
npm run build
npm run preview
```

---

## How to Customize

1. **Personal details, links, education & resume summary:** edit `frontend/src/data/config.js`.
2. **Project cards, live URLs & GitHub URLs:** edit `frontend/src/data/projects.js`.
3. **Add your resume PDF:** save your file to `frontend/public/resume.pdf`. The app automatically detects the PDF and enables direct viewing & downloading.
4. **Add social profile URLs:** fill in `github`, `linkedin`, `email`, and `twitter` inside `siteConfig.socials` in `frontend/src/data/config.js`.

---

## Deployment

### Deploy Backend on Render
1. Push this repository to GitHub.
2. On [Render](https://render.com), click **New → Web Service** and select your repo.
3. Configure:
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
4. Add environment variables in Render:
   - `NODE_ENV=production`
   - `TRUST_PROXY=1`
   - `CLIENT_ORIGINS=https://your-frontend.vercel.app`
   - `ALLOW_FILE_STORAGE=false` (recommended in production when SMTP is configured)
   - `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`, `CONTACT_TO_EMAIL`
5. Verify `https://your-backend.onrender.com/api/health` returns `{ "status": "ok" }`.

### Deploy Frontend on Vercel
1. On [Vercel](https://vercel.com), import your GitHub repository.
2. Configure:
   - **Root Directory:** `frontend`
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. Add environment variable:
   - `VITE_API_BASE_URL=https://your-backend.onrender.com` (no trailing slash)
4. Deploy. Because this app uses React Router for the custom 404 page, Vercel supports SPA routing automatically if you add a `vercel.json` rewrite when needed:
   ```json
   {
     "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
   }
   ```
5. Update `CLIENT_ORIGINS` on Render to match your final Vercel domain.

---

## API Reference

| Method | Endpoint | Description |
| ------ | -------- | ----------- |
| `GET` | `/api/health` | Service status, uptime, and active contact delivery mode (`smtp`, `file`, or `unconfigured`). |
| `POST` | `/api/contact` | Validates `{ name, email, subject, message }` and sends via SMTP or stores locally. Rate-limited. |

---

## License

MIT — feel free to adapt and customize this portfolio for your own use.
