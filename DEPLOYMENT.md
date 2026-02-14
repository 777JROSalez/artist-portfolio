# Deployment Guide

This guide provides detailed instructions for deploying your artist portfolio to various hosting platforms.

## Prerequisites

Before deploying, ensure you have:

- ✅ Pushed your code to a GitHub repository
- ✅ Your Supabase project URL and anonymous key
- ✅ Tested the build locally with `npm run build`

## Platform Comparison

| Feature | Vercel | Netlify | GitHub Pages |
|---------|--------|---------|--------------|
| **Cost** | Free tier available | Free tier available | Free |
| **Build time** | ~1-2 min | ~1-2 min | ~2-3 min |
| **Custom domains** | ✅ Yes | ✅ Yes | ✅ Yes |
| **HTTPS** | ✅ Automatic | ✅ Automatic | ✅ Automatic |
| **Deploy preview** | ✅ Yes | ✅ Yes | ❌ No |
| **Best for** | Vite/React apps | Static sites | Open source projects |

## Deployment Instructions

### 🚀 Vercel (Recommended)

Vercel offers the best developer experience for Vite applications with zero configuration needed.

#### Step-by-step:

1. **Create GitHub Repository**
   ```bash
   # If not already done
   git remote add origin https://github.com/yourusername/your-repo.git
   git push -u origin main
   ```

2. **Sign up for Vercel**
   - Visit [vercel.com](https://vercel.com)
   - Click "Sign Up" and choose "Continue with GitHub"
   - Authorize Vercel to access your repositories

3. **Import Project**
   - Click "Add New..." → "Project"
   - Find your repository in the list
   - Click "Import"

4. **Configure Project**
   - **Framework Preset:** Vite (auto-detected)
   - **Build Command:** `npm run build` (auto-filled)
   - **Output Directory:** `dist` (auto-filled)
   - **Install Command:** `npm install` (auto-filled)

5. **Add Environment Variables**
   - Click "Environment Variables"
   - Add the following:
     ```
     VITE_SUPABASE_URL = your_supabase_url
     VITE_SUPABASE_ANON_KEY = your_supabase_anon_key
     ```
   - Apply to: Production, Preview, and Development

6. **Deploy**
   - Click "Deploy"
   - Wait 1-2 minutes for build to complete
   - Your site is live! 🎉

7. **Custom Domain (Optional)**
   - Go to Project Settings → Domains
   - Add your custom domain
   - Update DNS records as instructed
   - HTTPS is automatic

#### Continuous Deployment

Every push to `main` automatically triggers a new deployment. Pull requests get preview deployments.

---

### 🌐 Netlify

Netlify is excellent for static sites with powerful build tools and easy continuous deployment.

#### Step-by-step:

1. **Create GitHub Repository**
   ```bash
   git remote add origin https://github.com/yourusername/your-repo.git
   git push -u origin main
   ```

2. **Sign up for Netlify**
   - Visit [netlify.com](https://netlify.com)
   - Click "Sign up" and choose GitHub
   - Authorize Netlify

3. **Create New Site**
   - Click "Add new site" → "Import an existing project"
   - Choose "Deploy with GitHub"
   - Select your repository

4. **Configure Build Settings**
   - Netlify auto-detects settings from `netlify.toml`
   - Verify:
     - **Build command:** `npm run build`
     - **Publish directory:** `dist`

5. **Add Environment Variables**
   - Before deploying, click "Advanced build settings"
   - Add environment variables:
     ```
     VITE_SUPABASE_URL = your_supabase_url
     VITE_SUPABASE_ANON_KEY = your_supabase_anon_key
     ```

6. **Deploy**
   - Click "Deploy site"
   - Wait for build to complete
   - Your site is live at `random-name.netlify.app`

7. **Custom Domain (Optional)**
   - Go to Site settings → Domain management
   - Click "Add custom domain"
   - Follow DNS configuration instructions

#### Continuous Deployment

Every push to `main` triggers automatic deployment. Branch deploys available for testing.

---

### 📄 GitHub Pages

Free hosting directly from your GitHub repository, perfect for open-source projects.

#### Step-by-step:

1. **Update Vite Config**
   
   Edit `vite.config.js` to set the correct base path:
   ```js
   import { defineConfig } from 'vite'
   import react from '@vitejs/plugin-react'
   
   export default defineConfig({
     plugins: [react()],
     base: '/your-repo-name/', // Add this line
   })
   ```

2. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Configure for GitHub Pages"
   git push origin main
   ```

3. **Enable GitHub Pages**
   - Go to your repository on GitHub
   - Click Settings → Pages
   - Under "Build and deployment":
     - Source: **GitHub Actions**

4. **Add Repository Secrets**
   - Go to Settings → Secrets and variables → Actions
   - Click "New repository secret"
   - Add:
     - Name: `VITE_SUPABASE_URL`, Value: your URL
     - Name: `VITE_SUPABASE_ANON_KEY`, Value: your key

5. **Deploy**
   - The GitHub Action (`.github/workflows/deploy.yml`) runs automatically
   - Go to Actions tab to monitor progress
   - Once complete, your site is live at:
     ```
     https://yourusername.github.io/your-repo-name/
     ```

6. **Custom Domain (Optional)**
   - Go to Settings → Pages
   - Add custom domain under "Custom domain"
   - Update DNS with CNAME record pointing to `yourusername.github.io`

#### Continuous Deployment

Every push to `main` triggers the GitHub Action workflow for automatic deployment.

---

## Environment Variables Setup

### Finding Your Supabase Credentials

1. Go to [supabase.com](https://supabase.com) and sign in
2. Select your project
3. Click Settings (⚙️) → API
4. Copy:
   - **Project URL** → Use as `VITE_SUPABASE_URL`
   - **Project API keys** → anon/public key → Use as `VITE_SUPABASE_ANON_KEY`

### Security Best Practices

- ✅ **DO** use environment variables for all sensitive data
- ✅ **DO** add `.env*` files to `.gitignore`
- ✅ **DO** use different Supabase projects for development and production
- ❌ **DON'T** commit API keys to git
- ❌ **DON'T** share your `.env` files

---

## Troubleshooting

### Build Fails

**Problem:** Build fails with module errors

**Solution:**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Blank Page After Deployment

**Problem:** Site shows blank page or 404 on refresh

**Solution:**
- **Vercel/Netlify:** Check that routing config files exist (`vercel.json` or `netlify.toml`)
- **GitHub Pages:** Verify `base` path in `vite.config.js` matches your repo name

### Environment Variables Not Working

**Problem:** App can't connect to Supabase

**Solution:**
1. Verify variable names start with `VITE_`
2. Check spelling matches exactly in code and platform
3. Redeploy after adding variables
4. Check browser console for specific errors

### Routing Issues

**Problem:** Direct URLs return 404

**Solution:**
- Ensure SPA redirect rules are configured (already done in `vercel.json` and `netlify.toml`)
- For GitHub Pages, all routes must be handled client-side

### Custom Domain Not Working

**Problem:** Custom domain shows error

**Solution:**
1. Wait 24-48 hours for DNS propagation
2. Verify DNS records are correct
3. Check SSL certificate status in platform dashboard
4. Clear browser cache

---

## Performance Optimization

### After Deployment

1. **Test Performance**
   - Run Lighthouse audit in Chrome DevTools
   - Check Core Web Vitals

2. **Enable Caching**
   - Vercel and Netlify handle this automatically
   - GitHub Pages caches static assets by default

3. **Monitor**
   - Set up analytics (Google Analytics, Plausible, etc.)
   - Monitor error tracking (Sentry, LogRocket, etc.)

---

## Next Steps

After successful deployment:

- ✅ Test all pages and features
- ✅ Verify environment variables are working
- ✅ Check mobile responsiveness
- ✅ Test contact forms or interactive features
- ✅ Set up custom domain (optional)
- ✅ Configure analytics (optional)
- ✅ Share your portfolio! 🎨

---

## Support

If you encounter issues:

1. Check the troubleshooting section above
2. Review platform-specific documentation:
   - [Vercel Docs](https://vercel.com/docs)
   - [Netlify Docs](https://docs.netlify.com)
   - [GitHub Pages Docs](https://docs.github.com/pages)
3. Open an issue in your repository
