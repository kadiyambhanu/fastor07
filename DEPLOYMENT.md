# 🚀 Deployment Guide - Fastor Restaurant App

## Prerequisites
- Git repository
- Node.js installed
- Production-ready build

## 📦 Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` directory.

## 🌐 Deployment Options

### 1. Vercel (Recommended) ⭐

#### Via Vercel CLI
```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel --prod
```

#### Via Vercel Dashboard
1. Go to [vercel.com](https://vercel.com)
2. Import your GitHub repository
3. Configure build settings:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
4. Deploy!

**Environment Variables**: None required for this app

---

### 2. Netlify

#### Via Netlify CLI
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy --prod --dir=dist
```

#### Via Netlify Dashboard
1. Go to [netlify.com](https://netlify.com)
2. Drag & drop the `dist` folder
3. Or connect your GitHub repo with:
   - **Build Command**: `npm run build`
   - **Publish Directory**: `dist`

#### Netlify Configuration
Create `netlify.toml`:
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

---

### 3. GitHub Pages

#### Update Vite Config
Edit `vite.config.js`:
```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/fastor07/', // Replace with your repo name
})
```

#### Deploy Script
Add to `package.json`:
```json
{
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

#### Install gh-pages
```bash
npm install --save-dev gh-pages
```

#### Deploy
```bash
npm run deploy
```

---

### 4. Firebase Hosting

#### Install Firebase CLI
```bash
npm install -g firebase-tools
```

#### Initialize Firebase
```bash
firebase login
firebase init hosting
```

Configure:
- **Public directory**: `dist`
- **Single-page app**: `Yes`
- **Automatic builds with GitHub**: `No`

#### Deploy
```bash
npm run build
firebase deploy
```

---

### 5. AWS Amplify

1. Go to [AWS Amplify Console](https://console.aws.amazon.com/amplify)
2. Click "New App" → "Host web app"
3. Connect your GitHub repository
4. Configure build settings:
   ```yaml
   version: 1
   frontend:
     phases:
       preBuild:
         commands:
           - npm install
       build:
         commands:
           - npm run build
     artifacts:
       baseDirectory: dist
       files:
         - '**/*'
     cache:
       paths:
         - node_modules/**/*
   ```
5. Deploy!

---

### 6. Render

1. Go to [render.com](https://render.com)
2. Create a new "Static Site"
3. Connect your GitHub repository
4. Configure:
   - **Build Command**: `npm run build`
   - **Publish Directory**: `dist`
5. Deploy!

---

## 🔧 Post-Deployment Checklist

### Essential Tests
- [ ] Test login flow
- [ ] Verify OTP (123456) works
- [ ] Check restaurant list loads
- [ ] Test image superimposing
- [ ] Verify logo drag-and-drop
- [ ] Test Web Share API (on mobile)
- [ ] Test download functionality
- [ ] Check PWA installation
- [ ] Test on multiple devices

### PWA Verification
- [ ] Manifest accessible at `/manifest.json`
- [ ] Service worker registered
- [ ] App installable
- [ ] Icons display correctly
- [ ] Offline functionality works

### Performance
- [ ] Run Lighthouse audit
- [ ] Check page load speed
- [ ] Verify image optimization
- [ ] Test on slow 3G

### Browser Testing
- [ ] Chrome (Desktop & Mobile)
- [ ] Safari (iOS)
- [ ] Firefox
- [ ] Edge

---

## 🔐 HTTPS Requirements

The Web Share API **requires HTTPS**. All the deployment options above provide HTTPS by default.

For local testing with HTTPS:
```bash
# Using mkcert
mkcert -install
mkcert localhost
```

Then update `vite.config.js`:
```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'

export default defineConfig({
  plugins: [react()],
  server: {
    https: {
      key: fs.readFileSync('./localhost-key.pem'),
      cert: fs.readFileSync('./localhost.pem'),
    }
  }
})
```

---

## 📊 Performance Optimization

### Already Implemented
- ✅ Code splitting with React Router
- ✅ Image lazy loading
- ✅ Service worker caching
- ✅ Optimized Tailwind CSS
- ✅ Production build minification

### Additional Optimizations
```javascript
// Lazy load routes in App.jsx
import { lazy, Suspense } from 'react';

const RestaurantList = lazy(() => import('./pages/RestaurantList'));
const RestaurantDetail = lazy(() => import('./pages/RestaurantDetail'));

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        {/* routes */}
      </Routes>
    </Suspense>
  );
}
```

---

## 🌍 Custom Domain

### Vercel
1. Go to project settings
2. Add custom domain
3. Configure DNS records

### Netlify
1. Domain settings
2. Add custom domain
3. Update nameservers

### Others
Follow provider-specific documentation for custom domains.

---

## 📱 Mobile-Specific Testing

### iOS (Safari)
1. Open in Safari
2. Tap Share button
3. Select "Add to Home Screen"
4. Test Web Share API
5. Verify offline mode

### Android (Chrome)
1. Open in Chrome
2. Look for "Install" prompt
3. Or menu → "Install app"
4. Test sharing functionality
5. Check notifications (if added)

---

## 🐛 Common Deployment Issues

### Issue: Blank page after deployment
**Solution**: Check `base` path in `vite.config.js`

### Issue: 404 on refresh
**Solution**: Configure redirects for SPA routing
```javascript
// netlify.toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Issue: Images not loading
**Solution**: Check CORS settings and image URLs

### Issue: Web Share not working
**Solution**: Ensure HTTPS is enabled

---

## 📈 Monitoring & Analytics

### Add Google Analytics
```html
<!-- Add to index.html -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Error Tracking
Consider adding:
- [Sentry](https://sentry.io)
- [LogRocket](https://logrocket.com)
- [Rollbar](https://rollbar.com)

---

## 🔄 Continuous Deployment

All recommended platforms (Vercel, Netlify, etc.) support automatic deployments:

1. Push to `main` branch → Auto deploy to production
2. Push to other branches → Auto deploy to preview URLs
3. Pull requests → Preview deployments

---

## 📝 Environment Variables

This app doesn't require environment variables, but if you add API keys:

### Vercel
```bash
vercel env add
```

### Netlify
Dashboard → Site settings → Environment variables

### .env.local (for local development)
```env
VITE_API_URL=your_api_url
```

Access in code:
```javascript
const apiUrl = import.meta.env.VITE_API_URL;
```

---

## ✅ Production Checklist

- [ ] Remove console.logs
- [ ] Update meta tags (title, description)
- [ ] Add real favicon
- [ ] Replace placeholder icons
- [ ] Add real Fastor logo
- [ ] Test all features
- [ ] Run Lighthouse audit
- [ ] Check mobile responsiveness
- [ ] Verify PWA installation
- [ ] Test Web Share API
- [ ] Check error handling
- [ ] Verify loading states
- [ ] Test on multiple browsers
- [ ] Set up analytics
- [ ] Configure custom domain
- [ ] Add monitoring

---

## 🎉 You're Ready to Deploy!

Choose your preferred platform and follow the steps above. 

**Recommended**: Start with Vercel or Netlify for the easiest deployment experience.

---

**Questions?** Check the main README.md or platform-specific documentation.

**Happy Deploying! 🚀**

