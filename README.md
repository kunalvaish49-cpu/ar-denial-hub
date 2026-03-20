# AR Denial Hub 🏥

> **Insurance AR · Remittance Reader · Denial Management · Notes Generator**

A fully client-side web tool for medical billing teams. Reads EOB / remittance advice screenshots using AI, extracts all key columns, and generates detailed billing notes — all from the browser, no server required.

---

## ✨ Features

| Feature | Description |
|---|---|
| 📸 **Remittance AI Reader** | Snip any EOB/ERA screenshot → AI extracts all 14 columns automatically |
| 🖥️ **Dual Monitor Support** | Win+Shift+S snip on any monitor → "Grab from Clipboard" button |
| 📋 **Full Column Extraction** | Insurance, EFT Date, EFT#, ICN, DOS, CPT, Charges, Deductible, Coinsurance, Copay, CARC, RARC, Contractual, Paid |
| 📝 **Detailed Notes** | Generates structured billing notes with code meanings from the remittance |
| 🔑 **Two API Modes** | Personal API key OR shared team proxy (Cloudflare Worker) |
| 🌙 **Dark / Light Mode** | Full theme switching |
| 🔍 **Denial Code Reference** | Built-in CARC/RARC reference table (CO 45, CO B13, CO 253, OA N620, PR 1…) |

---

## 🚀 Quick Start (GitHub Pages — 5 minutes)

1. **Fork or clone** this repo
2. Go to **Settings → Pages**
3. Set **Source**: Deploy from branch → `main` → `/ (root)` → **Save**
4. Visit `https://YOUR-USERNAME.github.io/ar-denial-hub`
5. Open **Notes Maker** → paste your `sk-ant-…` API key → click **Save**
6. Done! Snip a remittance → Grab → Read → Generate Note ✅

---

## 🔑 API Setup — Two Options

### Option 1: Personal Key (default)
Each user enters their own Anthropic API key in the **My Key** tab.
- Get a key at [console.anthropic.com/settings/keys](https://console.anthropic.com/settings/keys)
- Key is saved in browser `localStorage` — never leaves your machine
- Cost: ~$0.003 per remittance scan (less than half a cent)

### Option 2: Team Proxy (shared key, no key for users)
Deploy the Cloudflare Worker so your whole team shares one API key — they just enter the Worker URL.

**Deploy the worker:**
```bash
# Install Wrangler CLI
npm install -g wrangler

# Login to Cloudflare
wrangler login

# Navigate to worker folder
cd worker

# Add your API key as a secret (never hardcoded)
wrangler secret put ANTHROPIC_API_KEY
# → paste your sk-ant-… key when prompted

# Deploy
wrangler deploy
# → gives you: https://ar-denial-proxy.YOUR-SUBDOMAIN.workers.dev
```

**In the tool:**
- Open Notes Maker → click **Team Proxy** tab
- Paste the Worker URL → click **Save**
- All API calls now route through your Worker — no key needed for users

---

## 📊 Remittance Columns Mapped

| Remittance Column | → | Tool Field |
|---|---|---|
| Payer | → | Insurance Name |
| EFT Date | → | Processed Date |
| EFT Number | → | Check / EFT Number |
| Payer ICN / Patient Account # | → | Claim Number |
| Service Date(s) | → | DOS (per line) |
| Procedure Code | → | CPT (per line) |
| Modifiers | → | Modifier (per line) |
| Service Line Charge Amount | → | Total Charges |
| Deductible Amount | → | Applied Deductible |
| Coins Amount | → | Applied Coinsurance |
| Copay Amount | → | Applied Copay |
| Other Adjust Reason | → | CARC Code |
| Remark Codes | → | RARC Code |
| Other Adjust Amount | → | Contractual Adjustment |
| Service Line Paid Amount | → | Paid Amount |
| Bottom section meanings | → | Code explanations in note |

---

## 🖥️ Dual Monitor Snip Workflow

```
1. Press  Win + Shift + S  →  snip the remittance on ANY monitor
2. Return to this tool  →  click  "Grab from Clipboard"
3. Click  "Read Remittance with AI"  →  review extracted data
4. Click  "Apply All Fields"  →  fill form auto-populates
5. Click  "Generate Note"  →  copy the detailed note
```

---

## 💰 Cost Estimate

| Usage | Cost |
|---|---|
| 1 remittance scan | ~$0.003–0.006 |
| 50 scans/day | ~$0.15–0.30 |
| 1,000 scans/month | ~$3–6 |

---

## 🏗️ Project Structure

```
ar-denial-hub/
├── index.html          # Main application (single-file, no dependencies)
├── worker/
│   ├── worker.js       # Cloudflare Worker proxy (team shared key)
│   └── wrangler.toml   # Cloudflare deployment config
├── README.md
└── .github/
    └── workflows/
        └── deploy.yml  # Auto-deploy to GitHub Pages on push
```

---

## 🔒 Security Notes

- API key is stored in **browser localStorage only** — not in code, not in the repo
- The Cloudflare Worker never logs request bodies
- Worker uses Cloudflare **Secrets** (not environment variables) for the API key
- CORS is restricted to your GitHub Pages domain in the Worker

---

## 📄 License

MIT — free to use, modify, and distribute.

---

*Built for medical billing AR teams. Powered by Claude AI (Anthropic).*
