# HackMyHomes 🏠

Every home fix, instantly found. AI-powered home hacks search with photo recognition.

## Deploy in 3 steps

### Step 1 — Upload to GitHub
1. Go to github.com → New repository → name it `hackmyhomes` → Create
2. Upload all files from this folder to the repository

### Step 2 — Deploy on Vercel
1. Go to vercel.com → Add New Project
2. Import your `hackmyhomes` GitHub repository
3. Click Deploy — that's it

### Step 3 — Add environment variables on Vercel
Go to your project on Vercel → Settings → Environment Variables → Add:

| Name | Value |
|------|-------|
| `ANTHROPIC_API_KEY` | Your key from console.anthropic.com |
| `CRON_SECRET` | Any random string e.g. `mysecret123` |

Then: Vercel → Deployments → Redeploy

### Step 4 — Connect your domain
Vercel → Settings → Domains → Add `hackmyhomes.com`
Follow Vercel's instructions to point your Namecheap DNS to Vercel.

## What runs automatically
- Every day at 06:00 UTC: `/api/cron` discovers and adds new hacks
- Real-time: AI search and photo analysis via Claude API
- Affiliate links auto-inserted on every product mention

## Cost
| Service | Cost |
|---------|------|
| Vercel hosting | Free |
| Claude API | ~$5/month |
| Domain | ~$12/year |
| **Total** | **~$5/month** |
