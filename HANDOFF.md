# Project Handoff — Meet the Artist + The Handshake

**Artist:** Cesar Biojo  
**Last updated:** May 2026  
**Status:** Phase 1 complete — prototype running locally, ready for server deployment

---

## What this is

A mobile-first web prototype that works as Cesar's personal art sales platform. Two roles share the same app:

- **Visitor / Collector** — discovers artworks, reads about collections, purchases or negotiates
- **Artist (Cesar)** — manages inventory, responds to negotiations, sees studio stats

The prototype is fully clickable. All artwork images are real (from Cesar's Dropbox). Backend persistence does not exist yet — data resets on reload. That's Phase 2.

---

## Tech stack

| Layer | Choice |
|---|---|
| Framework | React 19 + TypeScript |
| Routing | React Router 7 |
| Build tool | Vite 8 |
| Fonts | Cormorant Garamond (Google Fonts) + Helvetica Neue (system) |
| Styling | Inline styles — design tokens in `src/theme.ts` |
| Icons | Custom SVG library in `src/icons.tsx` |
| Data | Static TypeScript file `src/data/artworks.ts` |
| Images | Served from `public/artworks/` |

**Dev server:** `npm run dev` → `http://localhost:5174`  
**Build:** `npm run build` → `dist/` folder (static site, no server needed)

---

## Project structure

```
src/
  theme.ts              ← All design tokens (colors, fonts, typography, buttons)
  icons.tsx             ← SVG stroke icon library + ArtActions component
  data/
    artworks.ts         ← All artwork + collection data
  screens/
    ArtistMainPage.tsx        ← Main artist profile page (visitor + artist views)
    CollectionDetail.tsx      ← Single collection with series browser
    ArtworkDetail.tsx         ← Single artwork with purchase/offer CTAs
    NegotiationInterface.tsx  ← WhatsApp-style negotiation chat
    ConversationsPage.tsx     ← Conversations inbox (artist view)
    ArtistDashboard.tsx       ← Studio: Inventory / Negotiations / History tabs
    AddArtworkModal.tsx       ← Form to add a new artwork
    LoginScreen.tsx           ← Sign in screen
    CartDrawer.tsx            ← Shopping cart
    BuyConfirm.tsx            ← Order confirmation / checkout
    CollectorDashboard.tsx    ← (exists, not yet redesigned)
    InventoryManagement.tsx   ← (exists, not yet redesigned)
  components/
    FlowNavigator.tsx   ← Dev-only nav bar showing all screens by role
    wf.tsx / WireframeBox etc. ← Legacy wireframe components (can be deleted later)

public/
  artworks/
    susanna/01.jpg → 12.jpg
    susanavsthepeople/19.jpg → 24.jpg
```

---

## Design system

All tokens live in `src/theme.ts`. The full palette:

```
bg       #FBF9F4   warm off-white — app background
bgElev   #FFFFFF   elevated surfaces (cards, sheets)
bgDark   #0E0D0B   near-black — all mastheads / headers
bgSoft   #F2EFE8   subtle fill (image containers, thumbnails)
ink      #0A0A0A   primary text + black buttons
ink2     #2B2A27   body text
ink3     #6B6967   captions, secondary labels
ink4     #9C9A96   placeholders, muted text
rule     #E3E0D9   hairlines and borders
warn     #8C6A2A   ochre — gallery inquiries, offers, price savings
```

**Typography rules:**
- Artwork titles → Cormorant Garamond italic (always)
- Artist name in headers → Helvetica Neue bold uppercase (`t.display`)
- All UI labels, captions, prices → Helvetica Neue (`font.sans`)
- Section headers → `t.eyebrow` (10px, uppercase, 0.18em tracking)
- Quotes / statements → Cormorant Garamond regular (not italic)

**Button hierarchy:**
- `btn` — black fill, white text → Purchase, Confirm, primary actions only
- `btnGhost` — transparent, black border + text → secondary (Make an Offer)
- `btnLine` — transparent, rule-color border → tertiary (Continue browsing, Cancel)

---

## Artwork data

**File:** `src/data/artworks.ts`

Two collections currently loaded:

| Collection | ID | Works | Available |
|---|---|---|---|
| Susanna 2.0 | `susanna` | 12 | 7 |
| Susana vs the People | `susanavsthepeople` | 6 | 6 |

**Artwork IDs:** `s-01` through `s-12` and `svtp-19` through `svtp-24`

**⚠️ Prices are placeholders** — Cesar needs to confirm actual prices before going live:

| Work | Current placeholder |
|---|---|
| Susanna 2.0, II–III, V | €2,200 |
| Susanna 2.0, VII | €2,400 |
| Susanna 2.0, VIII | €3,500 |
| Susanna 2.0, X | €3,800 |
| Susanna 2.0, XII | €1,800 |
| Susana vs the People 19, 24 | €2,800 |
| Susana vs the People 20–22 | €2,200 |
| Susana vs the People 23 | €4,500 |

---

## Screen inventory

### ✅ Fully implemented (Claude Design system)

| Screen | Route | Notes |
|---|---|---|
| Artist Main Page | `/artist` | Visitor + artist views via `?view=artist` param |
| Collection Detail | `/collection/:id` | Dark header with large italic collection name |
| Artwork Detail | `/artwork/:id` | Thumbnail strip, purchase + offer CTAs, login sheet |
| Negotiation Interface | `/negotiate/:id` | Chat UI with deal card, offer bubbles, counteroffer sheet |
| Conversations Page | `/conversations` | Inbox with artwork thumbnails, filter tabs |
| Artist Dashboard | `/artist-dashboard` | Inventory grid, negotiations, sales history |
| Add Artwork | `/add-artwork` | Form with availability toggle, collection picker |
| Login Screen | `/login` | Italic serif welcome, black buttons |
| Cart | `/cart` | Real artwork images, 3-button CTA hierarchy |
| Buy Confirm | `/buy-confirm` | Order summary, delivery/payment placeholders |

### ⚠️ Exists but not redesigned

| Screen | Route | Notes |
|---|---|---|
| Collector Dashboard | `/dashboard` | Still uses old wireframe/monospace style |
| Inventory Management | `/inventory` | Still uses old wireframe/monospace style |

---

## Role switching (how it works)

The app uses a single URL query param to switch between artist and collector views:

- **Visitor/Collector:** `/artist`, `/artwork/s-02`, `/collection/susanna`
- **Artist:** `/artist?view=artist`, `/negotiate/1?view=artist`

The `FlowNavigator` bar at the top of the screen (dev-only — not visible in production) makes it easy to jump between all screens and roles. It should be removed or hidden before public launch.

---

## What's been done (this session)

1. **Design system built** — `theme.ts` with exact tokens, `icons.tsx` with stroke SVG icon library
2. **Font** — switched to Cormorant Garamond (Google Fonts) + Helvetica Neue (system)
3. **Real artwork images** — copied from Dropbox to `public/artworks/`, wired into data file
4. **Artist Main Page** — full rewrite: dark masthead, scroll rows with overlay tags, edit chips for artist view, gallery CTA box
5. **Collection Detail** — dark header with large italic serif collection name, stats row, about section
6. **Artwork Detail** — no frame on hero image, eyebrow + roman numeral, purchase + offer buttons, artist card, login bottom sheet
7. **Negotiation Interface** — warm chat background, deal card with real artwork thumbnails, ochre offer bubbles, black/ghost/line reaction buttons
8. **Conversations Page** — dark header, initials avatars, artwork thumbnails per thread, status tags
9. **Artist Dashboard** — dark masthead with stats, inventory grid with real images + quick-edit panel, deal cards with thumbnails, sales history
10. **Add Artwork** — real form (replaces SVG wireframe), availability toggle, collection picker with create-new sub-sheet
11. **Login Screen** — real HTML (replaces SVG wireframe), Cormorant welcome, black buttons
12. **Cart** — real HTML with actual artwork images, three-tier button hierarchy
13. **Buy Confirm** — real HTML with artwork images, order summary, black confirm button
14. **Build verified** — `npm run build` passes with zero TypeScript errors

---

## Remaining / next actions

### Before server deployment (Phase 1 finish)

- [ ] **Confirm prices** — Cesar to review all placeholder prices in `src/data/artworks.ts`
- [ ] **Add remaining artworks** — only 18 works loaded; add full catalogue
- [ ] **Write real artist statements** — `About the work` section in ArtworkDetail uses placeholder quote
- [ ] **Collection statements** — verify/update the two collection statement texts
- [ ] **Artist bio** — "Working between figuration and dissolution…" quote is a placeholder
- [ ] **Redesign CollectorDashboard** (`/dashboard`) — still uses old wireframe style
- [ ] **Redesign InventoryManagement** (`/inventory`) — still uses old wireframe style
- [ ] **Remove FlowNavigator** from production build (or gate it behind a dev param)
- [ ] **Add real video** — `WFVideoBlock` placeholders in "Meet the Artist" and collection About sections need real video or be replaced with a still image
- [ ] **Test on real mobile** — open `http://[server-ip]:5174` on phone, check scrolling, touch targets, font rendering

### Server deployment

The site is a **static build** — no Node.js needed in production.

```bash
# On your machine
npm run build
# Upload the dist/ folder to the server

# On the server — Nginx config:
server {
  listen 80;
  server_name yourdomain.com;
  root /var/www/meet-the-artist/dist;
  index index.html;
  location / {
    try_files $uri $uri/ /index.html;   # ← SPA fallback, required
  }
}
```

**Minimum server specs (static hosting only):**
- Any VPS with 512 MB RAM is sufficient
- 5 GB disk (dist/ is ~1 MB; images are ~30 MB)
- Nginx or Apache
- HTTPS via Let's Encrypt (certbot)

### Phase 2 — Backend + real users

- [ ] **Supabase** for auth (Google + Apple OAuth), database, storage
- [ ] **Real image upload** in AddArtwork — connect to Supabase Storage
- [ ] **Persistent negotiations** — messages, offers, deal state in database
- [ ] **Email notifications** — new offer, accepted, message received
- [ ] **Multi-artist** — generalise data model so other artists can join (10-artist pilot)
- [ ] **Collector accounts** — wishlist, purchase history, saved searches
- [ ] **Payment** — Stripe integration for direct purchase flow

---

## How to continue development

```bash
# Clone / open the project
cd "/Users/cesarbiojo/Documents/proyectos /meet the artist + the handshake"

# Install (first time only)
npm install

# Start dev server
npm run dev
# → http://localhost:5174

# Build for production
npm run build
# → dist/ folder ready to upload
```

**Adding an artwork:**
1. Add image to `public/artworks/[collection-folder]/`
2. Add entry to the relevant `artworks` array in `src/data/artworks.ts`
3. Set `available: true/false` and `price` (or omit price for NFS)

**Adding a collection:**
1. Add a new `Collection` object to the `collections` array in `src/data/artworks.ts`
2. Set `id`, `name`, `statement`, and `artworks`
3. Create a folder in `public/artworks/[new-id]/` and add images

---

## Key files quick reference

| File | What to touch |
|---|---|
| `src/data/artworks.ts` | Add/edit artworks and collections, fix prices |
| `src/theme.ts` | Change any color, font, or button style globally |
| `src/icons.tsx` | Add new SVG icons |
| `src/App.tsx` | Add new routes |
| `src/components/FlowNavigator.tsx` | Add new screens to the dev nav |
| `index.html` | Google Fonts link lives here |
| `public/artworks/` | Drop new artwork images here |
