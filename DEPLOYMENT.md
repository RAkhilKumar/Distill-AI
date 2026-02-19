# 🚀 Complete Deployment Guide

## Run Locally

### Option 1: Frontend Only (No Python)
```bash
npm install
npm run dev
```
Open `http://localhost:5173`

✅ You'll see: Intro screen → Hero → AI Demo (UI only)
❌ AI Demo won't process text (no Python backend)

### Option 2: Full Stack (With Python NLP)
```bash
npm install
npm install -g netlify-cli
netlify dev
```
Open `http://localhost:8888`

✅ Everything works including Python NLP!

---

## Deploy to Netlify

### 🎯 Method 1: Drag & Drop (Easiest!)

**Step 1:** Build the project
```bash
npm install
npm run build
```

**Step 2:** Go to https://app.netlify.com/drop

**Step 3:** Drag the entire `dist` folder onto the page

**Step 4:** Wait 30 seconds

**Done!** Your site is live with a URL like `random-name-123.netlify.app`

---

### 🔧 Method 2: Netlify CLI

**Step 1:** Install Netlify CLI
```bash
npm install -g netlify-cli
```

**Step 2:** Login
```bash
netlify login
```
(Opens browser to authenticate)

**Step 3:** Initialize
```bash
netlify init
```
- Create & configure new site
- Choose your team
- Site name: (auto-generated or custom)
- Build command: `npm run build`
- Publish directory: `dist`

**Step 4:** Deploy
```bash
npm run build
netlify deploy --prod
```

**Done!** Site is live.

**Future updates:**
```bash
npm run build
netlify deploy --prod
```

---

### 🔄 Method 3: GitHub Auto-Deploy

**Step 1:** Create GitHub repo
```bash
git init
git add .
git commit -m "Initial: Distill.AI"
git branch -M main
git remote add origin YOUR_GITHUB_URL
git push -u origin main
```

**Step 2:** Connect to Netlify
- Go to https://app.netlify.com
- "Add new site" → "Import project"
- Choose GitHub
- Select your repo

**Step 3:** Configure
- Base directory: (leave empty)
- Build command: `npm run build`
- Publish directory: `dist`
- Click "Deploy"

**Step 4:** Auto-deploy active!
- Every push to `main` deploys automatically
- Preview deployments on pull requests

---

## Verify Deployment

After deploying, test:

1. **Intro Screen Loads** ✓
2. **Transitions to Hero** ✓
3. **AI Demo Visible** ✓
4. **Paste Text → Click "Generate Summary"** ✓
5. **See Results (sentiment, entities, etc.)** ✓
6. **Mobile Responsive** ✓

---

## Custom Domain (Optional)

1. Buy domain (Namecheap, Google Domains, etc.)
2. In Netlify: Site settings → Domain management
3. "Add custom domain"
4. Follow DNS setup
5. SSL auto-enabled in ~5 min

---

## Monitoring

**Netlify Dashboard:** https://app.netlify.com

Check:
- Deployment history
- Function invocations (Python calls)
- Bandwidth usage
- Build logs
- Error reports

---

## Troubleshooting

### Problem: Python function not working

**Solution:**
- Verify `netlify.toml` exists in root
- Check Functions tab in Netlify dashboard
- View function logs for errors

### Problem: Build fails

**Solution:**
```bash
# Test locally
npm run build

# If works, clear Netlify cache:
# Dashboard → Site settings → Build & deploy → Clear cache
```

### Problem: 404 errors

**Solution:** `netlify.toml` includes redirects. If missing:
```toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

---

## Free Tier Limits

| Resource | Limit | Typical Usage |
|----------|-------|---------------|
| Function calls | 125k/month | 100-1000/month |
| Runtime | 100 hrs/month | 1-5 hrs/month |
| Bandwidth | 100 GB/month | <1 GB/month |
| Build minutes | 300/month | 5-10/month |

**You won't hit these for personal use!**

---

## Performance Tips

1. **First Load:** 1-2 seconds (intro screen)
2. **Python Cold Start:** First API call ~1s, then instant
3. **Cache:** Browser caches assets after first visit
4. **CDN:** Netlify serves from global edge network

---

## 🎉 Success!

Your site is now:
- ✅ Live on internet
- ✅ Running Python NLP
- ✅ 100% free
- ✅ Auto-backed up
- ✅ SSL/HTTPS enabled
- ✅ CDN optimized

Share your URL! 🚀
