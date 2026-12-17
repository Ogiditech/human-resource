# PeopleHub — HR Portal + Azure OpenAI Agent

A modern, full-stack HR portal website with an embedded AI chat agent powered by Azure OpenAI. Built with React 18, Vite, TypeScript, and Node/Express.

## Features

- **Dashboard** — Greeting card, leave balance, pending requests, and announcements
- **Leave Management** — Request and track leave with status updates
- **Employee Directory** — Searchable employee list with contact information
- **HR Policies** — Expandable accordion with company policies
- **AI Chat Agent** — Azure OpenAI-powered assistant for HR questions (with mock fallback)
- **Responsive Design** — Mobile-friendly UI with plain CSS modules
- **Netlify Ready** — Serverless deployment with Netlify Functions

## Project Structure

```
hr-portal/
├── frontend/              # React 18 + Vite application
│   ├── src/
│   │   ├── components/    # Dashboard, Leave, Employees, Policies, ChatPopup, Sidebar
│   │   ├── pages/         # Page wrappers for each main section
│   │   ├── styles/        # CSS modules with brand colors
│   │   ├── data/          # Mock data (mockData.json)
│   │   ├── App.tsx        # Main app with routing
│   │   └── main.tsx       # Entry point
│   ├── index.html
│   ├── vite.config.ts
│   ├── tsconfig.json
│   └── package.json
├── backend/               # Express server for chat API
│   ├── src/
│   │   ├── routes/        # Chat endpoint (/chat)
│   │   ├── middleware/    # Error handler
│   │   └── server.ts      # Express app
│   ├── tsconfig.json
│   └── package.json
├── netlify/
│   └── functions/
│       └── chat.ts        # Netlify Function (serverless chat)
├── netlify.toml           # Netlify build & deploy config
├── .gitignore
├── package.json           # Root npm scripts
└── README.md
```

## Quick Start (Local Development)

### Prerequisites
- Node.js 18+ and npm 9+
- Azure OpenAI credentials (optional; mock responses work without it)

### 1. Clone & Install Dependencies

```bash
git clone https://github.com/your-org/hr-portal.git
cd hr-portal
npm run install:all
```

### 2. Set Up Environment Variables

**Frontend** (`frontend/.env`):
```
VITE_API_URL=http://localhost:5000
```

**Backend** (`backend/.env`):
```
AZURE_OPENAI_ENDPOINT=https://your-resource.openai.azure.com/
AZURE_OPENAI_API_KEY=your_api_key_here
AZURE_OPENAI_DEPLOYMENT=gpt-4o
```

If you don't have Azure OpenAI credentials yet, skip this—mock responses will work.

### 3. Run Locally

**Option A: Run Frontend & Backend Separately**
```bash
# Terminal 1 — Frontend (runs on http://localhost:3000)
cd frontend && npm run dev

# Terminal 2 — Backend (runs on http://localhost:5000)
cd backend && npm run dev
```

**Option B: Run Both Together**
```bash
npm run dev:all
```

### 4. Open in Browser
- Navigate to `http://localhost:3000`
- You should see the HR Portal with all 4 pages and the floating "Ask HR" chat button

---

## Brand Colors (CSS Variables)

The following hex values are hardcoded in the CSS:
- **Primary (Navy)**: `#1f3a5f`
- **Accent (Teal)**: `#2e8b76`
- **Background**: `#f5f7fa`
- **Text**: `#1a1a1a`

These are defined in `frontend/src/App.css` as CSS custom properties and used throughout all component stylesheets.

---

## Pages Overview

### 1. Dashboard (`/`)
- Greeting card
- 3 stat tiles: Leave Balance, Pending Requests, Next Payday
- Recent announcements list

### 2. Leave (`/leave`)
- Request Leave form (type, start/end dates, reason)
- Leave requests table with status badges
- Calculates days automatically

### 3. Employees (`/employees`)
- Searchable directory (by name, role, department, email)
- Displays all employees in a table
- Email links for easy contact

### 4. Policies (`/policies`)
- Accordion component with expandable HR policies
- 5 default policies: PTO, Remote Work, Professional Development, Code of Conduct, Payroll Schedule

---

## Chat Agent (Azure OpenAI Integration)

### How It Works

1. **Floating Button** — "Ask HR" button fixed bottom-right on every page
2. **Chat Window** — 380px popup with message history
3. **API Endpoint** — `/api/chat` (POST)
   - Frontend sends: `{ message, history }`
   - Backend returns: `{ reply }`
4. **Azure OpenAI** — Uses the official `@azure/openai` SDK
5. **System Prompt** — HR assistant scoped to leave, payroll, benefits, policies
6. **Fallback** — If Azure vars are missing, returns mock HR responses

### Environment Variables

Required in `backend/.env`:
- `AZURE_OPENAI_ENDPOINT` — Your Azure OpenAI resource URL
- `AZURE_OPENAI_API_KEY` — Your API key
- `AZURE_OPENAI_DEPLOYMENT` — Deployment name (e.g., `gpt-4o`)

### Without Azure Credentials

The chat still works! The agent returns helpful mock responses instead of live AI answers. Perfect for demos and development.

---

## Build for Production

### Frontend Only
```bash
cd frontend && npm run build
# Output: frontend/dist/
```

### Backend Only
```bash
cd backend && npm run build
# Output: backend/dist/
```

### Both
```bash
npm run build
```

---

## Deployment Guide

### Option 1: Netlify (Recommended — Serverless)

#### Step 1: Create GitHub Repository
```bash
# In project root
git init
git add .
git commit -m "Initial commit: HR Portal"
git remote add origin https://github.com/your-org/hr-portal.git
git push -u origin main
```

#### Step 2: Connect to Netlify
1. Go to [netlify.com](https://netlify.com)
2. Click **"Add new site"** → **"Import an existing project"**
3. Select GitHub and authorize
4. Choose your `hr-portal` repo
5. Build settings should auto-fill:
   - **Build command**: `cd frontend && npm install && npm run build`
   - **Publish directory**: `frontend/dist`
   - **Functions directory**: `netlify/functions`
6. Click **"Deploy site"**

#### Step 3: Set Environment Variables
1. Go to **Site settings** → **Build & deploy** → **Environment**
2. Add these environment variables:
   ```
   AZURE_OPENAI_ENDPOINT=https://your-resource.openai.azure.com/
   AZURE_OPENAI_API_KEY=your_api_key_here
   AZURE_OPENAI_DEPLOYMENT=gpt-4o
   ```
3. Redeploy: **Deploys** → **Trigger deploy** → **Deploy site**

#### How It Works
- **Frontend** is deployed to Netlify's CDN as static files
- **Chat API** runs as a Netlify Function at `/.netlify/functions/chat`
- All requests to `/api/chat` are routed to the serverless function via `netlify.toml`
- No server to manage—automatically scales

---

### Option 2: Traditional Server Deployment (Heroku, Railway, etc.)

#### Step 1: Build Both Apps
```bash
npm run build
```

#### Step 2: Start Backend
```bash
npm run start:backend
# Runs backend on PORT (default 5000)
```

#### Step 3: Serve Frontend
Option A: Use a static host (Vercel, GitHub Pages) for frontend, point to your backend
Option B: Serve frontend from backend:
```bash
# In backend, add:
app.use(express.static('../frontend/dist'));
```

---

## File Tree Overview

### Frontend Key Files
- `src/App.tsx` — Main router with sidebar and pages
- `src/components/ChatPopup.tsx` — Azure OpenAI chat integration
- `src/data/mockData.json` — Realistic seed data (employees, policies, etc.)
- `src/styles/*.module.css` — Plain CSS with brand colors
- `vite.config.ts` — Dev server proxy to backend `/api`

### Backend Key Files
- `src/server.ts` — Express app with CORS and middleware
- `src/routes/chat.ts` — `/chat` endpoint, Azure OpenAI logic
- `src/middleware/errorHandler.ts` — Error handling

### Netlify Key Files
- `netlify/functions/chat.ts` — Serverless version of chat endpoint
- `netlify.toml` — Build config, redirects, and security headers

---

## Precision Controls — What to Verify First

✅ **Brand Colors**
- [ ] Header sidebar is navy (#1f3a5f)
- [ ] Chat button is teal (#2e8b76)
- [ ] Background is light gray (#f5f7fa)
- [ ] Text is dark gray (#1a1a1a)

✅ **Header & Text**
- [ ] Sidebar title reads exactly "PeopleHub — HR Portal"
- [ ] Chat button label reads exactly "Ask HR"
- [ ] Chat initial message reads "Hi, I'm your HR assistant. Ask me about leave, payroll, or policies."

✅ **Pages (4 Total)**
- [ ] Dashboard with greeting + 3 stat tiles + announcements
- [ ] Leave with form + table
- [ ] Employees with search + directory
- [ ] Policies with accordion

✅ **Chat Feature**
- [ ] Floating button bottom-right (every page)
- [ ] 380px window opens/closes
- [ ] Enter-to-send
- [ ] Typing indicator while waiting
- [ ] Mock responses work without Azure

✅ **Deployment**
- [ ] `.gitignore` excludes `.env` and `node_modules`
- [ ] `.env.example` documents all required vars
- [ ] Netlify Functions chat endpoint is callable
- [ ] Frontend build outputs to `dist/`

---

## Troubleshooting

### Chat Not Working Locally
- Check backend is running on port 5000: `curl http://localhost:5000/health`
- Check frontend proxy in `vite.config.ts` points to `http://localhost:5000`
- Check browser console for CORS errors
- If Azure env vars missing, mock responses should still work

### Build Fails on Netlify
- Check `node_modules` is in `.gitignore` (don't commit it)
- Verify `netlify.toml` build command matches your setup
- Check environment variables are set in Netlify UI

### Chat Button Not Appearing
- Check `ChatPopup.tsx` is imported in `App.tsx`
- Check CSS z-index (should be 999+)
- Check browser console for errors

---

## Tech Stack Summary

| Layer | Technology |
|-------|------------|
| Frontend | React 18, Vite, TypeScript, React Router, CSS Modules |
| Backend | Node.js, Express, TypeScript |
| AI | Azure OpenAI (@azure/openai SDK) |
| Deployment | Netlify (serverless) or traditional server |
| Database | Mock JSON (no database) |

---

## Next Steps

1. **Customize Mock Data** — Update `frontend/src/data/mockData.json` with real employee info
2. **Connect Real Database** — Replace mock data with API calls
3. **Add Authentication** — Implement login with role-based access
4. **Extend Chat Agent** — Add custom knowledge base or fine-tune system prompt
5. **Analytics** — Track chat interactions and user behavior

---

## License

MIT

---

## Support

For issues or questions, contact the development team or open an issue on GitHub.

**Created with 💙 by the HR Tech Team**
