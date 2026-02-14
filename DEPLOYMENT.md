# Luxury RIB - Production Deployment Guide

## 🚀 Quick Deploy to Vercel

### Option 1: Vercel CLI (Recommended)

1. **Install Vercel CLI** (if not already installed):
```bash
npm install -g vercel
```

2. **Deploy from project directory**:
```bash
cd "/Users/yuval/Documents/Bolt New ai/RIB web site/rib-luxury-site"
vercel
```

3. **Follow the prompts**:
   - Set up and deploy? **Y**
   - Which scope? Select your account
   - Link to existing project? **N** (first time)
   - Project name: `luxury-rib` (or your preferred name)
   - Directory: `./` (press Enter)
   - Override settings? **N**

4. **Deploy to production**:
```bash
vercel --prod
```

### Option 2: GitHub + Vercel Dashboard

1. **Push to GitHub**:
```bash
git init
git add .
git commit -m "Production-ready luxury RIB landing page"
git branch -M main
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

2. **Connect to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New Project"
   - Import your GitHub repository
   - Configure project settings (Vercel auto-detects Next.js)
   - Add environment variables (see below)
   - Click "Deploy"

---

## 🔐 Environment Variables

Add these to your Vercel project settings:

### Required
```
NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
```

### Optional (for future features)
```
GEMINI_API_KEY=your_gemini_api_key_here
NEXT_PUBLIC_GA_ID=your_google_analytics_id
```

**To add in Vercel Dashboard:**
1. Go to Project Settings → Environment Variables
2. Add each variable with its value
3. Select "Production", "Preview", and "Development" environments
4. Click "Save"

---

## 📊 Performance Optimization Checklist

### ✅ Already Implemented

- [x] **Next.js 15 with React Compiler** - Automatic optimization
- [x] **Turbopack** - Ultra-fast builds
- [x] **Static Generation** - Pre-rendered pages for instant loading
- [x] **Advanced SEO Metadata** - OpenGraph, Twitter Cards, Structured Data
- [x] **PWA Manifest** - Add to Home Screen capability
- [x] **Glassmorphism with GPU acceleration** - Hardware-accelerated effects
- [x] **Lazy loading for 3D scene** - Dynamic imports with SSR disabled
- [x] **Optimized fonts** - System font stack (no external font loading)

### 🎯 Recommended Next Steps

1. **Convert SVG icons to PNG** (for better PWA support):
```bash
# Use an online converter or ImageMagick
convert public/icon-192.png -resize 192x192 public/icon-192.png
convert public/icon-512.png -resize 512x512 public/icon-512.png
```

2. **Add real 3D model**:
   - Replace placeholder geometry in `RIBScene.tsx`
   - Use optimized GLTF/GLB format
   - Implement LOD (Level of Detail) for performance

3. **Set up Analytics**:
   - Add Google Analytics or Vercel Analytics
   - Track user interactions and scroll depth
   - Monitor Core Web Vitals

4. **Add Service Worker** (for offline capability):
```bash
npm install next-pwa
```

---

## 🔍 SEO Verification

### Test Social Sharing

**Facebook/LinkedIn Debugger:**
- https://developers.facebook.com/tools/debug/
- Enter your URL and click "Scrape Again"

**Twitter Card Validator:**
- https://cards-dev.twitter.com/validator
- Enter your URL to preview the card

**OpenGraph Preview:**
- https://www.opengraph.xyz/
- Enter your URL to see how it appears

### Google Search Console

1. Add your site: https://search.google.com/search-console
2. Verify ownership (use HTML tag method)
3. Submit sitemap: `https://your-domain.vercel.app/sitemap.xml`

---

## 📱 PWA Testing

### iOS (Safari)

1. Open site in Safari
2. Tap Share button
3. Tap "Add to Home Screen"
4. Verify app icon and splash screen
5. Launch from home screen - should feel like native app

### Android (Chrome)

1. Open site in Chrome
2. Tap menu (three dots)
3. Tap "Add to Home screen"
4. Verify app icon
5. Launch from home screen

---

## 🎨 Custom Domain Setup

### Add Custom Domain in Vercel

1. Go to Project Settings → Domains
2. Add your domain (e.g., `luxuryrib.com`)
3. Follow DNS configuration instructions
4. Update `NEXT_PUBLIC_SITE_URL` environment variable

### Update DNS Records

**For Vercel:**
- Type: `A`
- Name: `@`
- Value: `76.76.21.21`

**For www subdomain:**
- Type: `CNAME`
- Name: `www`
- Value: `cname.vercel-dns.com`

---

## 📈 Performance Monitoring

### Lighthouse Audit

Run locally:
```bash
npm install -g lighthouse
lighthouse https://your-domain.vercel.app --view
```

**Target Scores:**
- Performance: 95+
- Accessibility: 100
- Best Practices: 100
- SEO: 100

### Core Web Vitals

Monitor in:
- Google Search Console
- Vercel Analytics
- Chrome DevTools (Performance tab)

**Target Metrics:**
- LCP (Largest Contentful Paint): < 2.5s
- FID (First Input Delay): < 100ms
- CLS (Cumulative Layout Shift): < 0.1

---

## 🐛 Troubleshooting

### Build Fails

**Issue:** TypeScript errors
```bash
npm run build 2>&1 | grep error
```
**Fix:** Check `tsconfig.json` and fix type errors

### 3D Scene Not Rendering

**Issue:** WebGL/WebGPU not available
**Fix:** Ensure dynamic import with `ssr: false` in `page.tsx`

### PWA Not Installing

**Issue:** Manifest not found
**Fix:** Verify `/manifest.json` is in `public/` folder and linked in `layout.tsx`

### Slow Performance

**Issue:** Large bundle size
```bash
npm run build -- --profile
```
**Fix:** Use dynamic imports for heavy components

---

## 📦 Build Output

Your production build includes:

```
Route (app)
┌ ○ /              - Home page (Static)
└ ○ /_not-found    - 404 page (Static)

○ (Static) - Pre-rendered as static content
```

**Build Stats:**
- Compilation: ~2.0s
- Static pages: 4 pages
- Workers: 11 parallel workers
- Total time: ~2.2s

---

## 🎯 Post-Deployment Checklist

- [ ] Verify live URL loads correctly
- [ ] Test on mobile devices (iOS & Android)
- [ ] Run Lighthouse audit (target 95+ performance)
- [ ] Test social sharing (Facebook, Twitter, LinkedIn)
- [ ] Verify PWA installation works
- [ ] Check Core Web Vitals in Search Console
- [ ] Test 3D scene rendering on different devices
- [ ] Verify all navigation links work
- [ ] Test configurator functionality
- [ ] Check contact form (if backend connected)

---

## 🔗 Useful Links

- **Vercel Dashboard**: https://vercel.com/dashboard
- **Next.js Docs**: https://nextjs.org/docs
- **Vercel Analytics**: https://vercel.com/analytics
- **Google Search Console**: https://search.google.com/search-console
- **PageSpeed Insights**: https://pagespeed.web.dev/

---

## 🎉 Success Criteria

Your site is production-ready when:

✅ Lighthouse Performance score: **95+**  
✅ All Core Web Vitals: **Green**  
✅ Social sharing previews: **Working**  
✅ PWA installation: **Functional**  
✅ Mobile experience: **Smooth (120fps)**  
✅ 3D rendering: **Stable**  
✅ SEO metadata: **Complete**  

---

**Ready to deploy?** Run `vercel --prod` and share your luxury RIB experience with the world! 🚤✨
