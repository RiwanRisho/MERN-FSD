# Exercise 04 · Verification results

All **28 local browser cases** passed against the Exercise 03 API, using Chromium and MongoDB 7.0.24. The production build succeeded. npm audit reported **0 vulnerabilities** in the frontend dependency tree.

| Case | Browser check | Result |
|---:|---|---|
| 1 | Guest registration and silent session check | Pass |
| 2 | Empty registration rejected on client | Pass |
| 3 | Invalid email rejected on client | Pass |
| 4 | Weak passwords rejected on client | Pass |
| 5 | Age validation | Pass |
| 6 | Registration redirects and creates no session | Pass |
| 7 | Duplicate registration displays backend message | Pass |
| 8 | Empty login stopped on client | Pass |
| 9 | Unknown email | Pass |
| 10 | Wrong password preserves guest form and backend message | Pass |
| 11 | Valid login | Pass |
| 12 | HttpOnly cookie is inaccessible from page JavaScript | Pass |
| 13 | Login response omits token and password | Pass |
| 14 | Customer dashboard profile | Pass |
| 15 | Refresh restores through /me without a guest page flash | Pass |
| 16 | Session shared across tabs | Pass |
| 17 | Authenticated user redirected away from guest routes | Pass |
| 18 | Profile reload | Pass |
| 19 | Protected 401 clears session and shows message | Pass |
| 20 | Invalid session cookie rejected | Pass |
| 21 | Logout clears the cookie and redirects | Pass |
| 22 | Back button respects logout | Pass |
| 23 | Guest access to dashboard redirects | Pass |
| 24 | Logout 401 clears browser UI session | Pass |
| 25 | Admin dashboard | Pass |
| 26 | Not found page | Pass |
| 27 | Offline login displays friendly error | Pass |
| 28 | Only one request from rapid repeat submission | Pass |

An additional check confirmed that a registration HTTP 400 displays the backend message and validation list.

The Vercel repeats and cases 29–30 require the deployed frontend and Render backend. Capture the production cookie settings after configuring the Render URL and deploying.
