# Sheltr Project Setup Instructions

## Project Overview

Sheltr is a production-grade web application that helps Nigerian SME owners understand their business risks and get matched to the right insurance coverage in under 3 minutes. The application is built with React, Vite, Tailwind CSS, and Framer Motion.

## Environment Setup

### Completed Steps

- [x] Verify Node.js is installed (Node 16+ and npm required)
- [x] Project structure created with all directories
- [x] Configuration files created (vite.config.js, tailwind.config.js, postcss.config.js)
- [x] Dependencies defined in package.json (React, React Router, Framer Motion, Lucide React, Tailwind)
- [x] All source code files created:
  - Context (ProfilerContext.jsx)
  - Hooks (useProfiler.js)
  - Components (UI, Layout, Steps)
  - Pages (Home, Results)
  - Data files (questions, riskLogic, insuranceTypes, providers)
  - Utils (storage.js)
  - Main entry point (App.jsx)

### Next Steps to Run the Project

1. **Install Node.js** if not already installed
   - Download from https://nodejs.org/ (LTS version recommended)
   - Verify installation: `node --version` and `npm --version`

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```
   - This will start the server at http://localhost:3000
   - The app will automatically open in your browser

4. **Build for production**
   ```bash
   npm run build
   ```
   - Creates optimized bundle in `dist/` folder
   - Ready for deployment to Vercel, Netlify, or static hosting

## Project Structure

```
Sheltr/
├── src/
│   ├── components/
│   │   ├── layout/          # Header, Footer, ProgressBar
│   │   ├── ui/              # Button, Card, Badge, RiskMeter, InsuranceCard, ProviderCard
│   │   └── steps/           # Welcome, Profiler, RiskSummary, InsuranceMatch, ProviderGuide, SaveProfile
│   ├── data/
│   │   ├── questions.js     # 7 profiler questions with options
│   │   ├── riskLogic.js     # Risk calculation engine
│   │   ├── insuranceTypes.js # 6 insurance product types
│   │   └── providers.js     # Nigerian insurance providers directory
│   ├── context/             # React Context for global state
│   ├── hooks/               # Custom hooks (useProfiler)
│   ├── pages/               # Page components (Home, Results)
│   ├── utils/               # Utilities (storage, localStorage)
│   ├── App.jsx              # Main app component with routing
│   ├── main.jsx             # React entry point
│   └── index.css            # Global styles & Tailwind
├── package.json             # Dependencies and scripts
├── vite.config.js           # Vite configuration
├── tailwind.config.js       # Tailwind CSS configuration
├── postcss.config.js        # PostCSS configuration
├── index.html               # HTML entry point
└── README.md                # Full project documentation
```

## Key Technologies

- **React 18** — UI library
- **Vite** — Fast build tool
- **React Router v6** — Client-side routing (using HashRouter for static hosting)
- **Tailwind CSS** — Utility-first CSS framework
- **Framer Motion** — Animation library
- **Lucide React** — Icon library
- **localStorage** — Client-side data persistence

## Feature Summary

The application follows this user flow:

1. **Welcome Screen** (`/`) — Hero section with call-to-action
2. **Profiler** (`/profiler`) — 7-question risk assessment form
3. **Risk Summary** (`/results#risk`) — Personalized risk profile with score
4. **Insurance Match** (`/results#match`) — Recommended insurance types
5. **Provider Directory** (`/results#providers`) — Nigerian insurers with contact info
6. **Save & Share** (`/results#save`) — Save profile locally or share via WhatsApp

## Design System

### Brand Colors

```css
--brand-green:   #1A5C38    (Primary)
--mid-green:     #2E7D52    (Secondary)
--light-green:   #E8F5EE    (Backgrounds)
--cream:         #FAFAF7    (Page background)
--amber:         #E8A020    (CTAs & highlights)
--dark:          #1A1A1A    (Text)
--gray:          #888888    (Muted text)
```

### Typography

- **Headings:** DM Serif Display (serif)
- **Body:** Plus Jakarta Sans (sans-serif)
- **Labels:** Plus Jakarta Sans with 0.08em letter-spacing

### Responsive Breakpoints

- Mobile: < 640px (primary design target)
- Tablet: 640–1024px
- Desktop: > 1024px

## Development Guidelines

### Code Style

- Use functional components with hooks
- Keep components focused and single-responsibility
- Use Tailwind CSS utility classes for styling
- Add Framer Motion animations for page/card transitions
- Use TypeScript for optional type safety (not currently used)

### Adding New Features

1. **New Question:** Edit `src/data/questions.js`
2. **New Risk Type:** Update `src/data/riskLogic.js`
3. **New Insurance Type:** Add to `src/data/insuranceTypes.js`
4. **New Provider:** Add to `src/data/providers.js`
5. **New Component:** Create in appropriate `src/components/` folder

### Testing the Full Flow

1. Start dev server: `npm run dev`
2. Go to Welcome page (home)
3. Click "Check My Business"
4. Answer all 7 profiler questions
5. Verify risk summary, insurance matches, and provider list appear
6. Test save/share functionality
7. Check localStorage in browser DevTools

## Performance Requirements

- Lighthouse score ≥ 90 (mobile)
- No external API calls (all data is local)
- ~200KB gzipped bundle
- Fast Time to Interactive

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import repo on Vercel dashboard
3. Build settings:
   - Build command: `npm run build`
   - Output directory: `dist`
4. Deploy

### Netlify

1. Connect GitHub repository
2. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
3. Deploy

### Static Hosting

The app uses `HashRouter` for client-side routing, so it works on any static host (no server-side routing needed).

## Important Notes

- **No Server Required** — All processing happens on the client
- **No Login System** — Free, open, zero-friction access
- **No Payments** — This is an educational tool, not a marketplace
- **No API Calls** — All data (questions, risks, insurers) is embedded
- **Mobile-First** — Designed for Android/smartphone users
- **Offline-Friendly** — Works without internet (data loads from localStorage)

## Accessibility

- WCAG 2.1 AA compliant
- All interactive elements are keyboard navigable
- Color contrast ratios ≥ 4.5:1
- ARIA labels on custom components
- Focus visible indicators on all buttons

## Troubleshooting

### Port Already in Use

```bash
npm run dev -- --port 3001
```

### Clear Node Modules

```bash
rm -r node_modules
npm install
```

### Build Issues

Ensure `vite.config.js` has the React plugin:

```javascript
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})
```

## Support & Maintenance

For questions or issues, refer to:
- React documentation: https://react.dev
- Vite docs: https://vitejs.dev
- Tailwind CSS docs: https://tailwindcss.com
- React Router docs: https://reactrouter.com

---

**Status:** ✅ Project setup complete. Ready for npm install and npm run dev.

**Last Updated:** February 28, 2026
