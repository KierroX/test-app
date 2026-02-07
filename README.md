# 🎨 KierroX - E-Commerce Starter

A beautiful, production-ready e-commerce website for women's and kids' textiles built with Next.js 15, featuring vibrant design, smooth animations, and AI-powered recommendations.

![Next.js](https://img.shields.io/badge/Next.js-15-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

### 🎯 Core Features
- **Next.js 15 App Router** - Latest React Server Components
- **Vibrant UI/UX** - Joyful color palette perfect for women & kids
- **Smooth Animations** - Framer Motion throughout
- **Shopping Cart & Wishlist** - Persistent state with Zustand
- **AI Fabric Suggester** - Intelligent product recommendations
- **Blog System** - Content marketing ready
- **PWA Support** - Install as mobile app
- **Dark Mode** - Beautiful theme switching
- **Mobile-First** - Responsive on all devices
- **Accessibility** - ARIA labels, keyboard navigation

### 🚀 Performance
- **Lazy Loading** - Optimized images with Next.js Image
- **Code Splitting** - Automatic route-based splitting
- **Sub-2s Load** - Optimized for fast initial load
- **SEO Optimized** - Meta tags, Open Graph, Twitter Cards

### 🎨 Design
- **Custom Font Stack** - DM Serif Display, Plus Jakarta Sans, Caveat
- **Gradient Meshes** - Beautiful background effects
- **Glass Morphism** - Modern frosted glass UI
- **Fabric Textures** - SVG pattern backgrounds
- **Color System** - Primary (Pink), Secondary (Yellow), Accent (Blue), Nature (Green)

## 📦 Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **State Management:** Zustand
- **Data Fetching:** React Query
- **Payment:** Payment Gateway (ready to integrate)
- **AI:** Vercel AI SDK (mock implementation included)
- **PWA:** next-pwa
- **Analytics:** Vercel Analytics

## 🏗️ Project Structure

```
textile-store/
├── app/
│   ├── layout.tsx              # Root layout with providers
│   ├── page.tsx                # Home page (hero + categories)
│   ├── products/
│   │   └── page.tsx           # Products grid with filters
│   ├── blogs/
│   │   └── page.tsx           # Blog listing
│   ├── ai-suggester/
│   │   └── page.tsx           # AI-powered recommendations
│   └── globals.css            # Global styles & utilities
├── components/
│   ├── header.tsx             # Navigation & cart toggle
│   ├── footer.tsx             # Footer with links & newsletter
│   ├── cart-drawer.tsx        # Sliding cart panel
│   ├── wishlist-drawer.tsx    # Wishlist panel
│   ├── product-card.tsx       # Product display card
│   └── providers.tsx          # React Query & Theme providers
├── lib/
│   ├── store.ts               # Zustand store (cart/wishlist)
│   ├── data.ts                # Mock product & blog data
│   └── utils.ts               # Helper functions
├── public/
│   ├── manifest.json          # PWA manifest
│   └── [icons]                # App icons
├── tailwind.config.js         # Custom theme & animations
└── next.config.js             # Next.js + PWA config
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm/yarn/pnpm
- Git

### Installation

1. **Clone or extract the project**
```bash
cd textile-store
```

2. **Install dependencies**
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. **Run development server**
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. **Open browser**
Navigate to `http://localhost:3000`

## 📱 PWA Features

The app includes Progressive Web App support:
- **Installable** on mobile devices
- **Offline capable** with service workers
- **App-like experience** with fullscreen mode
- **Fast caching** for repeat visits

To test PWA:
1. Build the production version: `npm run build`
2. Start production server: `npm start`
3. Open in mobile browser
4. Use "Add to Home Screen"

## 🎨 Customization

### Colors
Edit `tailwind.config.js` to change the color scheme:
```javascript
colors: {
  primary: { ... },    // Pink tones
  secondary: { ... },  // Yellow tones
  accent: { ... },     // Blue tones
  nature: { ... },     // Green tones
}
```

### Fonts
Update in `app/globals.css`:
```css
@import url('your-google-fonts-url');
```

### Products
Modify `lib/data.ts` to add/edit products:
```typescript
export const products: Product[] = [
  {
    id: 'unique-id',
    name: 'Product Name',
    price: 59.99,
    // ... more fields
  }
]
```

### Categories
Edit categories in `lib/data.ts`:
```typescript
export const categories = [
  {
    id: 'category-slug',
    name: 'Display Name',
    // ... more fields
  }
]
```

## 🔌 API Integration

### Payment Gateway Payment
1. Install Payment Gateway: Already included in `package.json`
2. Add environment variables:
```env
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
```
3. Implement checkout in cart component

### Vercel AI SDK
1. Add API key:
```env
OPENAI_API_KEY=sk-...
```
2. Update `app/ai-suggester/page.tsx` to use real AI

### Supabase Backend
1. Create Supabase project
2. Add environment variables:
```env
NEXT_PUBLIC_SUPABASE_URL=https://...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
```
3. Replace mock data with Supabase queries

## 🚀 Deployment to Vercel

### One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone)

### Manual Deploy

1. **Push to GitHub**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin your-repo-url
git push -u origin main
```

2. **Import to Vercel**
- Go to [vercel.com](https://vercel.com)
- Click "New Project"
- Import your GitHub repository
- Deploy!

3. **Environment Variables** (if using APIs)
Add in Vercel dashboard:
- `STRIPE_SECRET_KEY`
- `OPENAI_API_KEY`
- `NEXT_PUBLIC_SUPABASE_URL`
- etc.

### Build Settings
Vercel auto-detects Next.js. Default settings work:
- **Framework:** Next.js
- **Build Command:** `next build`
- **Output Directory:** `.next`
- **Install Command:** `npm install`

## 📊 Performance Optimization

### Images
- All images use Next.js `<Image>` component
- Lazy loading enabled
- AVIF/WebP format support
- Responsive srcsets

### Code Splitting
- Automatic route-based splitting
- Dynamic imports for heavy components
- React Server Components where possible

### Caching
- Static assets cached indefinitely
- API responses cached with React Query
- Service worker caching for PWA

## ♿ Accessibility

- **ARIA labels** on all interactive elements
- **Keyboard navigation** fully supported
- **Focus indicators** visible
- **Color contrast** WCAG AA compliant
- **Screen reader** friendly
- **Semantic HTML** throughout

## 🧪 Testing Checklist

Before deployment:
- [ ] All pages load without errors
- [ ] Cart add/remove works
- [ ] Wishlist add/remove works
- [ ] Filters on products page work
- [ ] Search functionality works
- [ ] Dark mode toggle works
- [ ] Mobile menu works
- [ ] Forms submit correctly
- [ ] Images load lazily
- [ ] PWA installs correctly
- [ ] Lighthouse score > 90

## 🐛 Common Issues

### Build Errors
```bash
# Clear cache and reinstall
rm -rf .next node_modules package-lock.json
npm install
npm run build
```

### PWA Not Working
- PWA is disabled in development mode
- Build production version: `npm run build && npm start`
- Use HTTPS or localhost

### Images Not Loading
- Check image URLs in `lib/data.ts`
- Verify domains in `next.config.js`
- Use placeholder images if needed

## 📝 Environment Variables

Create `.env.local` for local development:
```env
# Payment Gateway
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...

# OpenAI (for AI Suggester)
OPENAI_API_KEY=sk-...

# Supabase (optional)
NEXT_PUBLIC_SUPABASE_URL=https://...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...

# Analytics
NEXT_PUBLIC_VERCEL_ANALYTICS_ID=...
```

## 🔒 Security

- **No hardcoded secrets** - Use environment variables
- **HTTPS only** in production
- **Content Security Policy** headers
- **XSS protection** via React
- **CSRF tokens** for forms
- **Rate limiting** on API routes

## 📈 Analytics

Vercel Analytics is pre-configured:
```typescript
import { Analytics } from '@vercel/analytics/react';
// Already in layout.tsx
```

## 🤝 Contributing

Contributions welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

MIT License - feel free to use for personal or commercial projects.

## 🎉 Credits

- **Design System:** Custom built with Tailwind CSS
- **Icons:** Lucide React
- **Images:** Unsplash (replace with your own)
- **Fonts:** Google Fonts

## 🆘 Support

Need help? Check:
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Framer Motion Docs](https://www.framer.com/motion/)
- [Vercel Support](https://vercel.com/support)

## 🚀 What's Next?

Enhance your store with:
- [ ] User authentication (NextAuth.js)
- [ ] Order management system
- [ ] Email notifications
- [ ] Product reviews & ratings
- [ ] Advanced search & filters
- [ ] Multi-language support
- [ ] Currency conversion
- [ ] Inventory management
- [ ] Admin dashboard
- [ ] Real-time chat support

---

**Built with ❤️ for the textile community**

Happy selling! 🎨✨
"# test-app" 
