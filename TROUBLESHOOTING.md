# 🔧 Troubleshooting Guide

## Common Issues & Solutions

### ❌ Error: Cannot find module 'critters'

**Problem:** Next.js looking for the `critters` module

**Solution:** This is already fixed in the latest version. If you still see this:

```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

Or if using Windows:
```bash
rmdir /s node_modules
del package-lock.json
npm install
```

---

### ❌ Error: Module not found

**Problem:** Missing dependencies

**Solution:**
```bash
npm install
```

---

### ❌ Port 3000 already in use

**Problem:** Another app is using port 3000

**Solution:**
```bash
# Kill the process on port 3000 (Windows)
netstat -ano | findstr :3000
taskkill /PID <PID_NUMBER> /F

# Or use a different port
npm run dev -- -p 3001
```

---

### ❌ Images not loading

**Problem:** Image domains not configured

**Solution:** Add your image domain to `next.config.js`:
```javascript
images: {
  domains: ['your-domain.com', 'images.unsplash.com'],
}
```

---

### ❌ Build fails

**Problem:** TypeScript or ESLint errors

**Solution:**
```bash
# Check for errors
npm run lint

# Fix auto-fixable issues
npm run lint -- --fix

# Build to see specific errors
npm run build
```

---

### ❌ Dark mode not working

**Problem:** Theme not persisting

**Solution:** Clear browser localStorage:
```javascript
// In browser console
localStorage.clear()
// Then refresh page
```

---

### ❌ Cart/Wishlist not saving

**Problem:** LocalStorage blocked or cleared

**Solution:** 
- Check if browser allows localStorage
- Disable private/incognito mode
- Check browser console for errors

---

### ⚠️ Warning: Failed to fetch data

**Problem:** API route errors (normal in development)

**Solution:** This is expected if you haven't set up backend. The app works with mock data.

---

### 📱 PWA not installing

**Problem:** PWA only works in production

**Solution:**
```bash
# Build production version
npm run build
npm start

# Then try installing PWA
```

---

### 🔍 SEO meta tags not showing

**Problem:** Need to rebuild after changes

**Solution:**
```bash
# Restart dev server
# Press Ctrl+C then:
npm run dev
```

---

## 🚀 Fresh Start

If nothing works, start fresh:

```bash
# 1. Delete everything
rm -rf node_modules .next package-lock.json

# 2. Reinstall
npm install

# 3. Run
npm run dev
```

---

## 📊 Check Installation

Verify everything is working:

```bash
# 1. Check Node version (should be 18+)
node --version

# 2. Check npm version
npm --version

# 3. Install dependencies
npm install

# 4. Run dev server
npm run dev

# 5. Open browser
http://localhost:3000
```

---

## 💡 Pro Tips

### Speed up development:
```bash
# Use turbo mode
npm run dev -- --turbo
```

### Clear Next.js cache:
```bash
# Delete .next folder
rm -rf .next
npm run dev
```

### Check for updates:
```bash
npm outdated
```

---

## 🆘 Still Having Issues?

1. **Check Node version**: Must be 18.17 or higher
   ```bash
   node --version
   ```

2. **Update npm**:
   ```bash
   npm install -g npm@latest
   ```

3. **Try different terminal**: Sometimes PowerShell vs CMD vs Git Bash matters

4. **Restart computer**: Clears all processes and caches

5. **Reinstall Node.js**: Download latest from nodejs.org

---

## 📝 Working Installation Checklist

- [ ] Node.js 18+ installed
- [ ] npm 9+ installed
- [ ] No errors during `npm install`
- [ ] Dev server starts: `npm run dev`
- [ ] Site opens at `http://localhost:3000`
- [ ] No console errors in browser
- [ ] Images load correctly
- [ ] Navigation works
- [ ] Cart/wishlist function

---

## 🎯 If Everything Fails

Extract the zip again and start fresh:
1. Delete the current folder
2. Extract `kierrox-catalog.zip` again
3. Open terminal in the new folder
4. Run: `npm install`
5. Run: `npm run dev`

This should work! 🎉

---

## 📞 Common Error Messages

### "ENOENT: no such file or directory"
- Wrong directory - make sure you're in `kierrox-store` folder
- Run: `cd kierrox-store`

### "Permission denied"
- Windows: Run terminal as Administrator
- Mac/Linux: Use `sudo npm install`

### "Cannot find module"
- Missing dependency - run: `npm install`

### "Port already in use"
- Another app using port 3000
- Use different port: `npm run dev -- -p 3001`

---

**Most issues are solved by deleting node_modules and reinstalling!** 🔄
