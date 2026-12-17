# Exercise 05 · Loan Request Workflow

**T.I.M.E MERN Full Stack Development · Batch 1 · Trainer Shankar**

A standalone coursework demo with an Express API, MongoDB and a React client. Customers can save, edit, submit, discard and cancel sample loan requests. Admins can approve or reject submitted requests. Use sample data when testing.

[API collection](Request-Workflow.postman_collection.json) · [Verification results](Results.md)

## Review guide

| Requirement | Source |
|---|---|
| Request fields, owner and reviewer references, timestamps | [Request schema](server/model/requestSchema.js) |
| Draft privacy, soft deletion and guarded updates | [Request service](server/service/requestServices.js) |
| JWT cookie, roles and status codes | [Auth controller](server/controller/authController.js) · [Auth middleware](server/middleware/authMiddleware.js) · [Request routes](server/routes/requestRoute.js) |
| Role routes and browser session restore | [Route table](client/src/App.jsx) · [Auth provider](client/src/context/AuthContext.jsx) |
| Role-specific actions, inline confirmations and refresh on conflict | [Request details page](client/src/pages/RequestDetailPage.jsx) |

```mermaid
stateDiagram-v2
    [*] --> DRAFT: Save
    DRAFT --> DRAFT: Edit
    DRAFT --> Discarded: Soft delete
    DRAFT --> PENDING: Submit
    PENDING --> APPROVED: Admin approves
    PENDING --> REJECTED: Admin rejects
    PENDING --> CANCELLED: Owner cancels
```

A discard sets `isDeleted` and `deletedAt` on the existing draft. The draft stays in MongoDB and disappears from all API reads. Final decisions are read-only. An admin must add remarks to reject a request.

## API reference

| Method | Endpoint | Access |
|---|---|---|
| GET | `/health` | Public |
| POST | `/api/auth/register`, `/api/auth/login` | Public |
| GET | `/api/auth/me` | Signed in |
| POST | `/api/auth/logout` | Signed in |
| POST | `/api/requests` | USER |
| GET | `/api/requests/my` | USER |
| GET | `/api/requests` | ADMIN, submitted requests |
| GET | `/api/requests/:id` | Owner or ADMIN, with draft privacy |
| PATCH | `/api/requests/:id` | Owner, DRAFT |
| PATCH | `/api/requests/:id/submit` | Owner, DRAFT |
| DELETE | `/api/requests/:id` | Owner, DRAFT |
| PATCH | `/api/requests/:id/cancel` | Owner, PENDING |
| PATCH | `/api/requests/:id/status` | ADMIN, PENDING |

## Run on Windows

Use Node.js 22 or 24 and MongoDB Atlas. A local MongoDB instance works for development too. Starting from the extracted Exercise 05 folder in VS Code, run

```powershell
Set-Location .\server
npm ci
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
node -e "console.log(require('node:crypto').randomBytes(64).toString('hex'))"
notepad .env
```

In **server/.env**, set `JWT_SECRET` to the generated value and set `MONGO_URI` to your Atlas connection string with **mern_fsd_request_workflow** after `.mongodb.net/` and before the query options. Use a database user with read/write access to this database. If needed, add your current IP in Atlas Network Access for local testing. Set a private `ADMIN_PASSWORD` with at least eight characters, uppercase, lowercase and a special character, then save.

```powershell
npm run create-admin
npm start
```

Expect `Listening on port 5000`. Use [the local health check](http://127.0.0.1:5000/health). Remove `ADMIN_PASSWORD` from `.env` after seeding, and keep it privately for the demo. Use an available port if an earlier exercise is running and match `BACKEND` in [the Vite config](client/vite.config.js).

Keep the server running. In a **second terminal opened at the Exercise 05 folder**, run

```powershell
Set-Location .\client
npm ci
npm run dev
```

Open [the web app](http://localhost:5173). Register a sample customer in your regular browser window and log in as the seeded admin in a private window.

## Reproduce the checks

- Import [the Postman collection](Request-Workflow.postman_collection.json), enter your seeded admin credentials in **local** variables, and run all requests in order with the cookie jar enabled. The 30 numbered cases expand to 76 requests because several cases include login changes or input variants.
- To test a stale UI, open a PENDING request in both windows. Have the customer cancel it, then approve from the admin's still-open page. The admin should see a 409 message and the updated CANCELLED state.
- In Compass, use `{ isDeleted: true }` to find a discarded draft and `{ status: "APPROVED" }` to find a review. Check `deletedAt`, `submittedAt`, `reviewedBy` and `reviewedAt` on the relevant records.

## Deploy

1. Upload this exercise folder alongside Exercises 01–04 in MERN-FSD. Keep `.env`, `node_modules` and `dist` out of GitHub.
2. Create a **new Render Web Service** for this exercise. Use root `05-MERN-REQUEST-WORKFLOW-EXERCISE/server`, runtime Node, build command `npm install` and start command `npm start`. Add `MONGO_URI`, a production `JWT_SECRET`, `JWT_EXPIRES_IN=1d` and `NODE_ENV=production` in Render. Render supplies the port. If Atlas restricts incoming IPs, add this Render service's outbound ranges in Atlas Network Access.
3. Open the new Render URL with `/health`. After it returns OK, replace the placeholder origin in [client/vercel.json](client/vercel.json) with the **new Exercise 05** Render URL, preserve the `/api/:path*` suffix, and commit that change.
4. Create a **new Vercel project** from MERN-FSD. Use root `05-MERN-REQUEST-WORKFLOW-EXERCISE/client`, preset Vite, build command `npm run build` and output `dist`. The frontend needs no environment variables.
5. Verify the Vercel login and request lifecycle. Refresh the list and detail routes. Confirm DevTools shows `/api` calls on the Vercel domain and an HttpOnly, Secure, SameSite Strict cookie. Repeat production browser cases 26–28 and run the API collection against the new Render URL.

Submit the GitHub repository, Vercel site, Render health URL, and screenshots of the discarded and decided Compass records and the Atlas IP Access List.
