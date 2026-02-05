# Deployment Guide

## Quick Deploy to Vercel (Recommended - 5 minutes)

Vercel is the easiest way to deploy Next.js applications and offers a free tier.

### Step 1: Push to GitHub

1. Create a new repository on GitHub
2. In your terminal:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

### Step 2: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "Sign Up" (use your GitHub account)
3. Click "Import Project"
4. Select your GitHub repository
5. Click "Deploy"
6. Wait 2-3 minutes
7. Your site is live! You'll get a URL like: `your-site.vercel.app`

### Step 3: Add Custom Domain (Optional)

1. In Vercel dashboard, go to your project
2. Click "Settings" → "Domains"
3. Add your custom domain
4. Follow DNS instructions

---

## Deploy to Netlify (Alternative)

### Step 1: Push to GitHub (same as above)

### Step 2: Deploy to Netlify

1. Go to [netlify.com](https://netlify.com)
2. Click "Sign Up" (use GitHub account)
3. Click "New site from Git"
4. Choose your repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
6. Click "Deploy site"
7. Your site is live! URL: `your-site.netlify.app`

---

## Environment Variables (If Needed)

If you're using Formspree or other services requiring API keys:

### Vercel:
1. Project Settings → Environment Variables
2. Add variables
3. Redeploy

### Netlify:
1. Site Settings → Build & Deploy → Environment
2. Add variables
3. Trigger new deploy

---

## Custom Form Email (Formspree Setup)

The contact form currently uses a placeholder Formspree endpoint. To receive emails:

1. Go to [formspree.io](https://formspree.io)
2. Sign up (free plan available)
3. Create a new form
4. Copy the form endpoint (looks like: `https://formspree.io/f/xxxxxxxx`)
5. Edit `src/components/ContactForm.tsx`
6. Replace the fetch URL on line ~22:
   ```typescript
   const response = await fetch('YOUR_FORMSPREE_ENDPOINT', {
   ```
7. Commit and push changes
8. Vercel/Netlify will auto-deploy

---

## Adding CV PDFs

1. Create a `public` folder in the root directory (if not exists)
2. Add your CV files:
   - `public/cv-english.pdf`
   - `public/cv-arabic.pdf`
3. Edit `src/components/CVModal.tsx`
4. Update the download buttons (around lines 35 & 47):
   ```jsx
   <a href="/cv-english.pdf" download className="...">
   ```
5. Commit and redeploy

---

## Troubleshooting

### Build Fails
- Check for TypeScript errors: `npm run lint`
- Ensure all dependencies are installed: `npm install`

### Form Not Working
- Verify Formspree endpoint is correct
- Check browser console for errors
- Test form on localhost first

### Fonts Not Loading
- Fonts load from Google Fonts CDN
- Check internet connection
- Clear browser cache

### Language Switching Not Working
- Check browser console for JavaScript errors
- Verify `LanguageContext` is properly imported
- Clear localStorage: `localStorage.clear()`

---

## Performance Tips

1. **Images**: Use Next.js Image component for optimization
2. **Analytics**: Add Google Analytics or Vercel Analytics
3. **SEO**: Update meta tags in `src/app/layout.tsx`
4. **Caching**: Vercel handles this automatically

---

## Support

For deployment issues:
- Vercel: [vercel.com/docs](https://vercel.com/docs)
- Netlify: [docs.netlify.com](https://docs.netlify.com)
- Next.js: [nextjs.org/docs](https://nextjs.org/docs)

For website customization questions, contact: jokejoke72@gmail.com
