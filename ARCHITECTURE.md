# 🏗️ Architecture & Technical Details

## Tech Stack Overview

```
┌─────────────────────────────────────────┐
│         Next.js 15 App Router           │
│  (React 18.3 + Server Components)       │
├─────────────────────────────────────────┤
│  Styling        │  Tailwind CSS 3.4     │
│  Animations     │  Framer Motion 10     │
│  State          │  Zustand 4.4          │
│  Data Fetching  │  React Query 5        │
│  Icons          │  Lucide React         │
│  Theme          │  next-themes          │
├─────────────────────────────────────────┤
│  Payment        │  Stripe (ready)       │
│  AI             │  Vercel AI (mock)     │
│  Backend        │  JSON (Supabase ready)│
│  PWA            │  next-pwa 5.6         │
│  Analytics      │  Vercel Analytics     │
└─────────────────────────────────────────┘
```

## Directory Structure

```
kierrox-store/
│
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout (providers, header, footer)
│   ├── page.tsx                 # Home page
│   ├── globals.css              # Global styles
│   ├── products/
│   │   └── page.tsx            # Products listing page
│   ├── blogs/
│   │   └── page.tsx            # Blog listing page
│   └── ai-suggester/
│       └── page.tsx            # AI recommendations page
│
├── components/                   # Reusable React components
│   ├── header.tsx               # Navigation + cart toggle
│   ├── footer.tsx               # Footer with links
│   ├── cart-drawer.tsx          # Shopping cart panel
│   ├── wishlist-drawer.tsx      # Wishlist panel
│   ├── product-card.tsx         # Product display card
│   └── providers.tsx            # Context providers
│
├── lib/                         # Utilities & data
│   ├── store.ts                # Zustand state management
│   ├── data.ts                 # Mock products & blogs
│   └── utils.ts                # Helper functions
│
├── public/                      # Static assets
│   ├── manifest.json           # PWA manifest
│   ├── robots.txt              # SEO crawlers
│   └── [icons]                 # App icons
│
└── config files                 # Next.js, Tailwind, TS configs
```

## Data Flow

```
User Interaction
       ↓
┌──────────────┐
│  Component   │
└──────────────┘
       ↓
┌──────────────┐
│ Zustand Store│  (Cart, Wishlist)
└──────────────┘
       ↓
┌──────────────┐
│ localStorage │  (Persistence)
└──────────────┘
```

## State Management

### Zustand Store (`lib/store.ts`)

```typescript
interface StoreState {
  // Cart
  cart: CartItem[]
  addToCart()
  removeFromCart()
  updateQuantity()
  clearCart()
  
  // Wishlist
  wishlist: Product[]
  addToWishlist()
  removeFromWishlist()
  
  // UI State
  isCartOpen: boolean
  isWishlistOpen: boolean
}
```

**Why Zustand?**
- Simple API (no boilerplate)
- TypeScript support
- Persistence middleware
- Small bundle size (~1KB)
- No Provider needed

## Routing Structure

```
/                    → Home page (Hero + Categories)
/products            → Product catalog (with filters)
/blogs               → Blog listing
/ai-suggester        → AI recommendations
```

## Component Architecture

### Atomic Design Pattern

```
Atoms (Smallest)
  └── Buttons, Inputs, Icons
       ↓
Molecules
  └── ProductCard, SearchBar
       ↓
Organisms
  └── Header, Footer, CartDrawer
       ↓
Templates
  └── Page layouts
       ↓
Pages (Largest)
  └── Home, Products, Blogs
```

## Styling Strategy

### Tailwind CSS Utilities

**Custom Classes** (`globals.css`):
- `.text-gradient` - Animated gradient text
- `.glass` - Glassmorphism effect
- `.fabric-card` - Product card style
- `.btn-primary` - Primary button
- `.btn-secondary` - Secondary button

**Custom Animations**:
- `animate-float` - Floating motion
- `animate-pulse-soft` - Subtle pulse
- `animate-shimmer` - Loading effect
- `animate-wiggle` - Playful wiggle
- `animate-bounce-soft` - Gentle bounce

## Performance Optimizations

### Image Optimization
```typescript
// Next.js Image component
- Lazy loading
- AVIF/WebP formats
- Responsive srcsets
- Blur placeholder
- Priority loading for hero images
```

### Code Splitting
```typescript
// Automatic route-based splitting
- Each page = separate bundle
- Dynamic imports for heavy components
- Shared chunks optimization
```

### Caching Strategy
```typescript
// React Query
- Stale-while-revalidate
- Background refetching
- Optimistic updates
- Deduplication
```

## SEO Implementation

### Meta Tags
```typescript
// app/layout.tsx
export const metadata = {
  title: "Textile Treasures",
  description: "...",
  openGraph: {...},
  twitter: {...}
}
```

### Sitemap (To Add)
```xml
<!-- public/sitemap.xml -->
- Homepage
- Product categories
- Individual products
- Blog posts
```

## Accessibility Features

### ARIA Implementation
```typescript
// All interactive elements have:
- aria-label
- aria-describedby
- aria-expanded
- role attributes
```

### Keyboard Navigation
```typescript
- Tab order optimized
- Focus indicators visible
- Escape closes modals
- Enter/Space for buttons
```

## PWA Architecture

### Service Worker
```javascript
// next-pwa config
- Cache strategies
- Offline fallback
- Background sync (ready)
- Push notifications (ready)
```

### Manifest
```json
{
  "name": "Textile Treasures",
  "display": "standalone",
  "theme_color": "#FF3D68",
  // ...
}
```

## API Integration Points

### Stripe Checkout
```typescript
// Ready to implement
app/api/checkout/route.ts
- Create checkout session
- Handle webhooks
- Process payments
```

### AI Suggester
```typescript
// Mock implementation included
// Replace with Vercel AI SDK:
import { OpenAIStream } from 'ai'
```

### Backend (Supabase)
```typescript
// Data structure ready
// Replace mock data with:
import { createClient } from '@supabase/supabase-js'
```

## Build Process

```bash
Next.js Build Pipeline
       ↓
1. Type Check (TypeScript)
       ↓
2. Lint (ESLint)
       ↓
3. Compile (SWC)
       ↓
4. Bundle (Webpack)
       ↓
5. Optimize (Terser)
       ↓
6. Generate Static (SSG)
       ↓
7. Create Manifests
       ↓
Output: /.next
```

## Deployment Architecture

### Vercel (Recommended)
```
GitHub Push
    ↓
Vercel Build
    ↓
Edge Network
    ↓
Global CDN
    ↓
User's Browser
```

### Edge Functions (Ready)
```typescript
// Can add edge middleware for:
- Geolocation
- A/B testing
- Authentication
- Rate limiting
```

## Security Measures

### Environment Variables
```typescript
// Never committed to git
STRIPE_SECRET_KEY
OPENAI_API_KEY
DATABASE_URL
```

### Content Security Policy
```typescript
// next.config.js
headers: [{
  source: '/(.*)',
  headers: [
    { key: 'X-Content-Type-Options', value: 'nosniff' },
    { key: 'X-Frame-Options', value: 'DENY' },
    // ...
  ]
}]
```

## Testing Strategy (Recommended)

### Unit Tests
```typescript
// Tools: Vitest + React Testing Library
- Components
- Utilities
- Store actions
```

### E2E Tests
```typescript
// Tools: Playwright / Cypress
- Shopping flow
- Checkout process
- Navigation
```

### Visual Tests
```typescript
// Tools: Chromatic / Percy
- Component snapshots
- Responsive layouts
```

## Monitoring (Production)

### Vercel Analytics
```typescript
- Page views
- Unique visitors
- Web Vitals (LCP, FID, CLS)
- Custom events
```

### Error Tracking (To Add)
```typescript
// Sentry integration
import * as Sentry from '@sentry/nextjs'
```

## Scalability Considerations

### Current State
- ✅ Mock data (fast development)
- ✅ Client-side state
- ✅ Static generation

### For Scale (To Add)
- 🔄 Database (Supabase/PostgreSQL)
- 🔄 CDN for images
- 🔄 Redis caching
- 🔄 Load balancing
- 🔄 Rate limiting
- 🔄 Analytics tracking

## Development Workflow

```bash
# Local Development
npm run dev

# Build & Test
npm run build
npm start

# Lint & Format
npm run lint
npm run format (if added)

# Deploy
git push origin main
# Vercel auto-deploys
```

## Code Quality Standards

### TypeScript
- Strict mode enabled
- No implicit any
- Type inference utilized

### Component Structure
```typescript
// Consistent pattern:
'use client' // if needed
imports
types
component
export
```

### Naming Conventions
- Components: PascalCase
- Files: kebab-case
- Functions: camelCase
- Constants: UPPER_CASE

## Browser Compatibility

### Target Browsers
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- iOS Safari 14+
- Chrome Android 90+

### Polyfills
- Not needed (modern browsers only)
- Can add via next.config.js if needed

## Future Enhancements

### Phase 2 (Recommended)
- [ ] User authentication (NextAuth.js)
- [ ] Product reviews & ratings
- [ ] Advanced search (Algolia)
- [ ] Email notifications (Resend)
- [ ] Admin dashboard

### Phase 3 (Optional)
- [ ] Multi-language (i18n)
- [ ] Multi-currency
- [ ] Inventory management
- [ ] Order tracking
- [ ] Customer accounts

---

This architecture is production-ready and scalable! 🚀
