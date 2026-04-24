# QuickFreelanceKit 🚀

**quickfreelancekit.com** — Free AI-powered document generator for freelancers.

Generate professional contracts, invoices, scope of work documents, and late payment emails in seconds.

---

## ⚡ Deploy in 15 Minutes

### Step 1 — Get your Anthropic API Key (free credits included)

1. Go to [console.anthropic.com](https://console.anthropic.com)
2. Sign up (free)
3. Go to **API Keys** → click **Create Key**
4. Copy the key — you'll need it in Step 3

---

### Step 2 — Push to GitHub

1. Download this project folder
2. Go to [github.com](https://github.com) → New Repository → name it `quickfreelancekit`
3. Upload all files (drag & drop or use Git)

```bash
# Or use Git in your terminal:
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/quickfreelancekit.git
git push -u origin main
```

---

### Step 3 — Deploy to Vercel (free)

1. Go to [vercel.com](https://vercel.com) → Sign up with GitHub
2. Click **Add New Project** → Import your `quickfreelancekit` repo
3. Before clicking Deploy, go to **Environment Variables** and add:
   - Name: `ANTHROPIC_API_KEY`
   - Value: `sk-ant-...` (your key from Step 1)
4. Click **Deploy** 🚀

Your site will be live at `quickfreelancekit.vercel.app` in ~60 seconds.

---

### Step 4 — Connect your domain

1. Buy `quickfreelancekit.com` at [Namecheap](https://namecheap.com) or [Cloudflare](https://cloudflare.com/products/registrar/) (~$12/year)
2. In Vercel: **Settings → Domains → Add Domain** → type `quickfreelancekit.com`
3. Vercel shows you 2 DNS records — add them in your domain registrar
4. Done! Live in ~5 minutes ✅

---

## 💰 How to Make Money

### Phase 1 — Free + Traffic (Month 1–3)
- Keep everything free to build users
- Add Google Analytics to understand your audience
- Write SEO blog posts: "free freelance contract template", "how to write an invoice"

### Phase 2 — Monetize (Month 3–6)
**Option A — Google AdSense** (easiest)
- Apply at [adsense.google.com](https://adsense.google.com)
- Add ad units above and below the generator
- Earn $2–15 per 1,000 visitors passively

**Option B — Affiliate Links** (higher value)
Add "Want to track invoices?" links to:
- FreshBooks: ~$55 per referral
- QuickBooks: ~$50 per referral
- Bonsai: ~$30 per referral
- HoneyBook: ~$25 per referral

**Option C — Freemium** (Month 6+)
- Free: 5 docs/month
- Pro ($4.99/mo): unlimited + PDF download + email templates
- Use [Stripe](https://stripe.com) for payments

---

## 📁 Project Structure

```
quickfreelancekit/
├── app/
│   ├── layout.jsx          # Root layout + SEO metadata
│   ├── page.jsx            # Main app UI
│   └── api/
│       └── generate/
│           └── route.js    # Server-side Anthropic API call
├── package.json
├── next.config.js
└── README.md
```

---

## 🛡️ Important Notes

- The API key is **server-side only** — never exposed to users
- Add rate limiting before going viral (use Vercel's Edge Config or Upstash Redis)
- Add "Not legal advice" disclaimer (already in footer)
- Monitor your Anthropic API costs at [console.anthropic.com](https://console.anthropic.com)

---

## 📈 SEO Tips

Target these keywords from day one:
- "free freelance contract generator"
- "freelance invoice template free"
- "scope of work template freelance"
- "late payment email template"

Each is searched thousands of times per month with low competition.

---

Built with Next.js 14 · Anthropic Claude API · Deployed on Vercel
