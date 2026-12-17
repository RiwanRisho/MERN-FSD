# Exercise 04 · Frontend Authentication Workflow

**Riwan Risho** · T.I.M.E MERN Full Stack Development · Batch 1 · Trainer Shankar

A React frontend for the Exercise 03 bank requests API. It provides registration, login, a role-specific profile dashboard, session restoration and logout.

[Verification results](Results.md) · [Auth provider](src/context/AuthContext.jsx) · [Axios client](src/api/axiosClient.js) · [Route table](src/App.jsx)

**28/28 local browser cases passed.** The production build passed and npm audit reported zero frontend vulnerabilities.

## Run locally

Use Node.js 22 or 24. Start the **Exercise 03 backend** in its own terminal. This frontend's Vite proxy uses **http://127.0.0.1:5000** by default. If your backend is still on port **5002**, change the `BACKEND` constant in [vite.config.js](vite.config.js) to `http://127.0.0.1:5002`. Keep `NODE_ENV=development` in Exercise 03 for local testing. Exercise 04 needs no `.env` file.

From the repository root, open PowerShell and run

```powershell
Set-Location .\04-MERN-AUTH-FRONTEND-EXERCISE
npm ci
npm run dev
```

Open [the frontend](http://localhost:5173/). Register a customer to test the customer dashboard. Use the seeded Exercise 03 admin credentials to test the admin dashboard.

```powershell
npm run build
npm audit
```

## Review guide

| Route | Behaviour |
|---|---|
| `/` | Checks the session, then redirects to the dashboard or login |
| `/register` | Validates fields and sends guests to login after successful registration |
| `/login` | Signs in guests, displays backend messages and opens the dashboard |
| `/dashboard` | Displays name, email, age and role to signed-in users |
| Any other URL | Shows a not-found page with a home link |

The browser stores the HttpOnly cookie. React asks `GET /api/auth/me` for the user before showing a guarded page. A later protected **401** clears session state and shows a sign-in message. The initial guest check is quiet, and login shows the backend’s own error. Reload Profile requests fresh user details from the API.

## Deploy on Vercel

1. Confirm the Exercise 03 backend answers at [the Render health endpoint](https://mern-fsd-bank-requests-f2vp.onrender.com/health). The backend should run with `NODE_ENV=production` so the issued cookie includes `Secure`.
2. The API rewrite in [vercel.json](vercel.json) already points to this Render service. Leave the API rewrite before the SPA fallback.
3. Commit the Exercise 04 folder alongside the earlier exercises and import your existing MERN-FSD repo in Vercel.
4. Choose the **Vite** preset and set the **Root Directory** to `04-MERN-AUTH-FRONTEND-EXERCISE`. Use build command `npm run build`, output directory `dist`, and no frontend environment variables.
5. On the deployed site, register, sign in, refresh the dashboard and log out. In DevTools, verify requests go to the Vercel domain's `/api` path and the cookie shows **HttpOnly**, **Secure**, and **SameSite Strict**. Mask the cookie value in screenshots.

Submit the GitHub repository link, Vercel frontend URL, Render health URL and cookie settings screenshot to your trainer.
