# Sheltr — Risk Assessment & Insurance Guidance for Nigerian SMEs

A production-grade web application that helps Nigerian small business owners understand their business risks and find the right insurance coverage in under 3 minutes.

## Features

- ✅ **No Sign-up Required** — Instant access, zero friction entry
- ✅ **Warm, Human Design** — Built with the Nigerian SME owner in mind
- ✅ **Smart Risk Assessment** — 7 simple questions → comprehensive risk profile
- ✅ **Insurance Matching** — Connect risks to actual insurance types
- ✅ **Provider Directory** — Real Nigerian insurers with direct contact info
- ✅ **Offline-First** — All data stored locally (localStorage)
- ✅ **Mobile-Optimized** — Built for Android/smartphone first
- ✅ **Share & Save** — Export results to WhatsApp or save to device

## Tech Stack

- **Framework:** React 18 (Vite)
- **Styling:** Tailwind CSS + CSS Variables
- **Routing:** React Router v6 (HashRouter for static hosting)
- **State:** React Context + useReducer
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Storage:** localStorage (client-side only)
- **Fonts:** Google Fonts (DM Serif Display + Plus Jakarta Sans)

## Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

   The app will open at `http://localhost:3000`

### Building for Production

```bash
npm run build
```

This creates a static build in the `dist/` folder ready for deployment to Vercel, Netlify, or any static host.

## Project Structure

```
src/
├── components/
│   ├── layout/              # Header, Footer, ProgressBar
│   ├── ui/                  # Button, Card, Badge, RiskMeter, InsuranceCard, ProviderCard
│   └── steps/               # Welcome, Profiler, RiskSummary, InsuranceMatch, ProviderGuide, SaveProfile
├── data/
│   ├── questions.js         # Profiler questions & options
│   ├── riskLogic.js         # Risk calculation engine
│   ├── insuranceTypes.js    # Insurance product definitions
│   └── providers.js         # Nigerian insurance provider directory
├── context/
│   └── ProfilerContext.jsx  # Global state management
├── hooks/
│   └── useProfiler.js       # Custom hook for accessing context
├── pages/
│   ├── Home.jsx             # Welcome screen
│   └── Results.jsx          # Results dashboard (risk + insurance + providers)
├── utils/
│   └── storage.js           # localStorage utilities & share text
├── App.jsx                  # Main app & routing
└── index.css                # Global styles & Tailwind
```

## User Flow

1. **Welcome Screen** (`/`) — Hero section with CTA
2. **Profiler** (`/profiler`) — 7-question assessment
3. **Results** (`/results`) — Risk summary + insurance matches + providers
4. **Save Profile** — Store results on device or share via WhatsApp

## Data Files

### Inside `src/data/`

- **questions.js** — 7 profiler questions with icons and options
- **riskLogic.js** — Rule-based engine that maps answers → risk types → insurance needs
- **insuranceTypes.js** — 6 insurance products with plain-language descriptions
- **providers.js** — 4-5 trusted Nigerian insurers with contact details

## Styling

### Color System

```css
--brand-green:   #1A5C38    (Primary)
--mid-green:     #2E7D52    (Secondary)
--light-green:   #E8F5EE    (Backgrounds)
--cream:         #FAFAF7    (Page background)
--amber:         #E8A020    (CTAs & highlights)
--dark:          #1A1A1A    (Text)
--gray:          #888888    (Muted text)
```

### Responsive Design

- **Mobile:** < 640px (primary design target)
- **Tablet:** 640–1024px
- **Desktop:** > 1024px (max-width: 1200px, centered)

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import repository on Vercel
3. Set build command: `npm run build`
4. Set output directory: `dist`
5. Deploy

### Netlify

1. Connect GitHub repository
2. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
3. Deploy

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+

## Performance

- Lighthouse Score: ≥90 (mobile)
- No external API calls
- ~200KB gzipped bundle
- Fast first contentful paint

## Accessibility

- WCAG 2.1 AA compliant
- Keyboard navigation throughout
- ARIA labels on custom components
- Color contrast ≥ 4.5:1

## Notes

- **Do not modify** questions, risk logic, provider data without testing the full flow
- Use `localStorage` only for user profiles (no sensitive data)
- All links to insurers open in new tabs with `rel="noopener noreferrer"`
- The "Share" feature generates plain text only (no external SDKs)
- Mobile-first design philosophy

## License

Personal Use — © 2026 Sheltr

---

**Sheltr** — Protecting Nigerian businesses, one roof at a time.
