# PathIQ v4 — Intelligent Route Intelligence

> A full-stack India route-finding system with real-time risk intelligence, edge-colored risk visualization, traffic animation, and a heuristic decision engine. Built with Node.js + HTML/CSS/JS Canvas.

[![Live Demo](https://img.shields.io/badge/Live-Demo-00e5ff?style=flat-square)](https://your-deploy-url.com)
[![Algorithm](https://img.shields.io/badge/Algorithm-A*%20%2B%20Dijkstra-7c3aed?style=flat-square)]()
[![PWA](https://img.shields.io/badge/PWA-Offline%20Ready-10b981?style=flat-square)]()

---

## What's New in v4 (vs v3)

| Feature | v3 | v4 |
|---|---|---|
| Edge Risk Coloring | ❌ nodes only | ✅ **Full edge color: Green/Yellow/Red** |
| Traffic Animation | ❌ | ✅ **Moving dots on live edges** |
| Smooth Route Transitions | ❌ sudden change | ✅ **Fade old path → draw new** |
| Enhanced Node Popup | Basic | ✅ **Risk + Traffic + Road Quality + Why Risky** |
| India Map Outline | ❌ | ✅ **Faint SVG-style polygon background** |
| Segment Breakdown | ❌ | ✅ **Per-segment risk + road quality table** |
| Compare Table (Clickable) | Hidden | ✅ **Full modal with BEST badge + click-to-route** |
| Auto Demo Mode | ❌ | ✅ **One-click: route → spike → re-route** |
| Heuristic Decision Engine | "AI Recommendation" | ✅ **Rule-based engine with time + profile** |
| Weather affects routing | Display only | ✅ **Rain/storm adds risk delta to weights** |
| UI Aesthetic | Generic | ✅ **Dark terminal-style, Syne + Space Mono** |

---

## Features

### Edge Risk Coloring (Visual Intelligence)
Every road segment on the map is colored by risk:
- 🟢 **Green** — Safe (risk 1–2)
- 🟡 **Yellow** — Moderate (risk 3)
- 🔴 **Red** — High Risk (risk 4–5)

Selected route glows with full-opacity colored segments + directional arrows.

**Interview line:** "Risk isn't just a number — I mapped it spatially so users can see danger zones instantly without reading any text."

### Traffic Animation (Feels Real)
Moving dots travel along every edge in real-time using `requestAnimationFrame`. Dot color matches the edge risk level. No libraries — pure canvas geometry.

**Interview line:** "Linear interpolation along edge vectors — same technique used in Google Maps vehicle tracking."

### Smooth Route Transitions
When re-routing, the old path fades out (alpha decrement loop) while the new path draws in. Professional UX pattern used in production navigation apps.

### A* vs Dijkstra (Live Toggle)
Toggle between algorithms. A* uses haversine distance as admissible heuristic. Status bar shows nodes explored — proving A* is more efficient.

**Interview line:** "A* reduces explored nodes from O(V) toward O(√V) with an admissible heuristic. I added a live visualizer to prove it."

### Algorithm Visualizer (Step-by-step)
- Gray = unvisited, Yellow = frontier, Purple = visited, Colored = final path
- Step manually or Auto playback
- Shows step count, visited count, frontier size live

### Mode Comparison Table (Clickable)
Compare FAST / SAFE / BALANCED / ECO side-by-side with distance, time, and risk. Click any row to instantly re-route with that mode.

### Segment Breakdown
After routing, every segment shows:
- City A → City B
- Distance (km)
- Risk classification (High/Moderate/Safe)
- Road quality (Good/Moderate/Poor)

### Heuristic Decision Engine
Rule-based deterministic engine — not a black box:
- Night (8pm–6am) → SAFE mode (risk weight 1.8×)
- Morning rush → BALANCED
- Delivery profile → FAST (low traffic)

**Interview line:** "I deliberately kept it rule-based and explainable — a recruiter asked me why not ML, and I explained: deterministic systems are auditable and predictable for safety-critical routing."

### Live Weather Risk (OpenMeteo API)
- Free API, no key needed
- Fetches precipitation, wind, weather code for origin city
- Rain → risk +1, Thunderstorm → risk +2, Snow → risk +2
- Actually modifies edge weights, not just display

### Auto Demo Mode
One click:
1. Computes Delhi → Chennai route
2. Triggers traffic spike mid-route
3. System auto re-routes
4. Replays new optimal path

**Interview line:** "I built this specifically for live demos — shows the full real-time adaptation loop in under 8 seconds."

### Offline-First PWA
- Service worker caches all assets
- Full fallback graph embedded → routes work offline
- Visual badge shows online/offline status

---

## Setup

```bash
# Backend
cd backend
npm install
node server.js
# → http://localhost:3001

# Frontend
cd frontend
npx live-server .
# OR just open index.html
```

---

## Structure

```
pathiq-v4/
├── README.md
├── .gitignore
├── backend/
│   ├── package.json
│   └── server.js
└── frontend/
    ├── index.html        ← Full app (all features)
    ├── manifest.json     ← PWA manifest
    └── sw.js             ← Service worker
```

---

## Deploy (Free)

```bash
# Frontend → GitHub Pages or Vercel
# Push frontend/ to GitHub repo → enable Pages in Settings

# Backend → Railway
# Connect repo, set root = backend/, auto-detects Node
# Add env var: PORT=3001
```

Live URL in README = single biggest resume signal. Recruiters click it.

---

## Interview Talking Points

1. **Edge risk coloring** — "Risk mapping was a design decision: color encodes meaning spatially. A red edge tells the driver more in 50ms than a table ever could."
2. **Traffic animation** — "Linear interpolation: `x = sx + (tx-sx)*progress`. Same math as Google Maps vehicle markers. No library needed."
3. **Smooth transitions** — "Fading old path uses `alpha -= 0.04` per frame in a `requestAnimationFrame` loop. Standard technique for perceived performance."
4. **A* heuristic** — "Haversine is admissible because great-circle distance ≤ road distance. This is the formal proof the algorithm is optimal."
5. **Algorithm Visualizer** — "I built this to prove I understand frontier expansion, not just the output. Every node color has semantic meaning."
6. **Segment breakdown** — "Systems thinking: users need to know *why* a route was chosen, not just the path. This builds trust."
7. **Heuristic Decision Engine** — "I named it correctly. It's not AI — it's a deterministic rule system. Naming matters in production systems."
8. **Weather integration** — "External API pipeline: OpenMeteo → parse code/precip → map to risk delta → inject into edge weight calculation → re-run algorithm."
9. **Auto Demo** — "Designed for interviews. Shows: compute → anomaly detection → re-route → replay in one click."
10. **PWA + Offline** — "Service worker intercepts `fetch`, serves cached assets. Relevant for NH highways with poor connectivity."

---

## Resume Bullets (Copy These)

```
• Built PathIQ v4, a full-stack India route intelligence system with A*/Dijkstra toggle,
  edge-level risk coloring, and real-time traffic animation using canvas linear interpolation

• Implemented smooth route transition UX (fade-in/fade-out via requestAnimationFrame),
  live weather risk injection via OpenMeteo API, and step-by-step algorithm visualizer

• Designed a rule-based Heuristic Decision Engine for mode auto-selection based on time-of-day
  multipliers (Morning Rush 1.8×, Evening Rush 2.0×) and user profile signals

• Deployed as an offline-first PWA with Service Worker caching and full graph fallback,
  supporting low-connectivity India highway routing scenarios
```
