# 🚀 Deployment Guide — Connect Frontend (Firebase) to Backend (Render)

## Why your live site wasn't connecting

| Problem | Explanation |
|---|---|
| Backend was never deployed | Firebase Hosting only serves static files (`client/dist`). Your Express server only ran on `localhost:5000` on your PC. |
| Placeholder API URL | `client/.env.production` had `https://YOUR-APP-NAME.onrender.com/api`, so the app silently switched to demo/mock mode. |
| CORS blocked production | The server only allowed `localhost:5173` / `localhost:3000`. |

**All three are now fixed in code.** You just need to deploy the backend and paste its URL into `.env.production`.

---

## Architecture after deployment

```
Browser
  │
  ├── Frontend  →  Firebase Hosting   https://smart-resume-builder-284cc.web.app
  │                  (static React build)
  │
  └── API calls →  Render             https://YOUR-API.onrender.com/api
                     (Express + Node, free plan)
                          │
                          └── MongoDB Atlas (optional, free tier)
```

---

## STEP 1 — Push this project to GitHub

```bash
cd smart-resume-builder
git add .
git commit -m "Prepare backend for deployment"
git push origin main
```

> If you don't have a repo yet: create one at github.com/new, then
> `git remote add origin https://github.com/YOUR-USERNAME/smart-resume-builder.git`

---

## STEP 2 — Deploy the backend to Render (free)

### Option A — Blueprint (easiest)
1. Go to https://dashboard.render.com/blueprints
2. Click **New Blueprint Instance** → select your GitHub repo
3. Render reads `render.yaml` automatically → click **Apply**
4. Wait ~2 minutes for the build to finish.

### Option B — Manual
1. Go to https://dashboard.render.com → **New +** → **Web Service**
2. Connect your GitHub repo
3. Settings:
   - **Root Directory:** `server`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** Free
4. Under **Environment Variables**, add:
   | Key | Value |
   |---|---|
   | `NODE_ENV` | `production` |
   | `JWT_SECRET` | any long random string |
   | `CLIENT_URL` | `https://smart-resume-builder-284cc.web.app` |
   | `MONGODB_URI` | *(optional)* your MongoDB Atlas connection string |
5. Click **Create Web Service**

✅ When done, Render gives you a URL like:
`https://smart-resume-builder-api.onrender.com`

**Test it:** open `https://YOUR-API.onrender.com/api/health` in a browser.
You should see: `{"status":"ok",...}`

> 💡 **Free-tier note:** Render free services sleep after 15 min of inactivity.
> The first request after sleeping takes ~30–50 seconds to wake up.

---

## STEP 3 — Point the frontend at your backend URL

Edit `client/.env.production`:

```env
VITE_API_URL=https://YOUR-API-NAME.onrender.com/api
```

*(replace with YOUR actual Render URL from Step 2)*

---

## STEP 4 — Rebuild & redeploy the frontend to Firebase

```bash
cd client
npm run build
cd ..
firebase deploy --only hosting
```

---

## STEP 5 — Verify everything works

1. Open https://smart-resume-builder-284cc.web.app
2. Open DevTools (F12) → Console tab
3. ✅ You should NOT see `[API] Running in demo mode`
4. Try signing up / logging in — data should persist via the real backend
5. Check Network tab: requests should go to `https://YOUR-API.onrender.com/api/...`

---

## Optional — Persistent database (MongoDB Atlas, free)

Without a database, the server uses in-memory storage (data resets when the service restarts/sleeps).

1. Create a free cluster at https://www.mongodb.com/cloud/atlas
2. Database Access → create a user
3. Network Access → allow access from anywhere (`0.0.0.0/0`)
4. Copy the connection string:
   `mongodb+srv://USER:PASSWORD@cluster0.xxxxx.mongodb.net/resumedb`
5. Paste it as `MONGODB_URI` in your Render service → Environment → save
   (Render redeploys automatically)

---

## Troubleshooting

| Symptom | Fix |
|---|---|
| Console shows `[API] Running in demo mode` | `VITE_API_URL` still has the placeholder — redo Step 3 & 4 |
| `CORS policy` error in console | Make sure `CLIENT_URL` on Render matches your exact Firebase URL (no trailing slash) |
| Requests time out (~50s) then work | Normal on Render free tier — service was asleep, it's waking up |
| `401 Invalid token` after redeploying backend | JWT_SECRET changed; log out and log back in |
| Health check fails on Render | Check the Render Logs tab for build/runtime errors |