# 🚀 Deployment Guide

## Deploying to Vercel (Recommended)

Vercel is the easiest way to deploy your Next.js application. It's created by the same team that built Next.js.

### Method 1: One-Click Deploy

1. Click this button: [![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone)
2. Connect your GitHub account
3. Configure environment variables (if needed)
4. Click "Deploy"
5. Your site will be live at `your-project.vercel.app`

### Method 2: Deploy via GitHub

1. **Push to GitHub:**
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/textile-treasures.git
git push -u origin main
```

2. **Import to Vercel:**
- Go to [vercel.com](https://vercel.com)
- Sign up/login with GitHub
- Click "New Project"
- Import your repository
- Vercel auto-detects Next.js settings
- Add environment variables (optional)
- Click "Deploy"

3. **Custom Domain (Optional):**
- Go to Project Settings > Domains
- Add your custom domain
- Follow DNS configuration steps

### Method 3: Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Deploy to production
vercel --prod
```

## Environment Variables for Vercel

Add these in Vercel Dashboard > Project Settings > Environment Variables:

### For Stripe Integration:
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` - Your Stripe publishable key
- `STRIPE_SECRET_KEY` - Your Stripe secret key

### For AI Suggester:
- `OPENAI_API_KEY` - Your OpenAI API key

### For Supabase (Optional):
- `NEXT_PUBLIC_SUPABASE_URL` - Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Your Supabase anon key

## Other Deployment Options

### Deploy to Netlify

1. **Push to GitHub** (same as above)

2. **Import to Netlify:**
- Go to [netlify.com](https://netlify.com)
- Click "Add new site" > "Import an existing project"
- Choose GitHub
- Select your repository
- Build settings:
  - Build command: `npm run build`
  - Publish directory: `.next`
- Add environment variables
- Click "Deploy"

### Deploy to Railway

1. **Push to GitHub** (same as above)

2. **Deploy:**
- Go to [railway.app](https://railway.app)
- Click "New Project"
- Select "Deploy from GitHub repo"
- Choose your repository
- Railway auto-detects Next.js
- Add environment variables
- Your app will be deployed

### Deploy to DigitalOcean App Platform

1. **Push to GitHub**

2. **Create App:**
- Go to [digitalocean.com](https://digitalocean.com)
- Click "Create" > "Apps"
- Connect GitHub
- Select repository
- Detected as Node.js
- Build command: `npm run build`
- Run command: `npm start`
- Add environment variables
- Launch app

## Build Optimization

Before deploying, ensure:

1. **Images are optimized:**
```javascript
// next.config.js already configured for optimization
images: {
  formats: ['image/avif', 'image/webp'],
}
```

2. **Environment variables are set:**
```bash
# Check .env.example for required variables
cp .env.example .env.local
# Fill in your actual values
```

3. **Build locally first:**
```bash
npm run build
npm start
# Test at http://localhost:3000
```

4. **Check Lighthouse scores:**
- Open Chrome DevTools
- Run Lighthouse audit
- Aim for 90+ in all categories

## Post-Deployment Checklist

- [ ] Site loads correctly
- [ ] All pages are accessible
- [ ] Cart functionality works
- [ ] Forms submit successfully
- [ ] Images load properly
- [ ] PWA can be installed
- [ ] SSL certificate is active
- [ ] Custom domain configured (if applicable)
- [ ] Analytics tracking works
- [ ] SEO meta tags are correct

## Continuous Deployment

Once connected to Vercel/Netlify:
- Every push to `main` branch triggers automatic deployment
- Preview deployments for pull requests
- Rollback to previous versions anytime

## Performance Monitoring

### Vercel Analytics (Built-in)
- Automatically enabled on Vercel
- View in Vercel Dashboard > Analytics
- Real User Monitoring (RUM)
- Web Vitals tracking

### Google Analytics (Optional)
Add to `app/layout.tsx`:
```typescript
import Script from 'next/script'

// Add in <head>
<Script
  src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"
  strategy="afterInteractive"
/>
```

## Troubleshooting

### Build Fails
```bash
# Clear cache
rm -rf .next node_modules package-lock.json
npm install
npm run build
```

### Environment Variables Not Working
- Ensure variables start with `NEXT_PUBLIC_` for client-side
- Restart development server after adding variables
- Check Vercel/Netlify dashboard settings

### Images Not Loading
- Add image domains to `next.config.js`
- Check CORS settings
- Use Next.js Image component

### PWA Not Working
- PWA is disabled in development
- Build production: `npm run build && npm start`
- Requires HTTPS in production

## Getting Help

- [Next.js Docs](https://nextjs.org/docs)
- [Vercel Support](https://vercel.com/support)
- [GitHub Issues](https://github.com/vercel/next.js/issues)

---

**Your site is ready to launch! 🎉**
