# ⚡ Quick Start Guide

Get your textile e-commerce site running in 5 minutes!

## 1. Install Dependencies

```bash
npm install
```

## 2. Run Development Server

```bash
npm run dev
```

## 3. Open Browser

Navigate to: **http://localhost:3000**

## 4. Start Customizing!

### Change Products
Edit `lib/data.ts` - add/modify products and categories

### Change Colors
Edit `tailwind.config.js` - customize the color scheme

### Add Your Logo
Replace the logo SVG in `components/header.tsx`

### Update Content
- Home page: `app/page.tsx`
- Products: `app/products/page.tsx`
- Blogs: `app/blogs/page.tsx`
- AI Suggester: `app/ai-suggester/page.tsx`

## 5. Deploy to Vercel

```bash
# Option 1: One-click
https://vercel.com/new/clone

# Option 2: Git
git init
git add .
git commit -m "Initial commit"
git push

# Then import to Vercel dashboard
```

## That's it! 🎉

Your site is ready. Check README.md for detailed documentation.

## Need Help?

- Full docs: See `README.md`
- Deployment: See `DEPLOYMENT.md`
- Issues: Check the troubleshooting section in README
