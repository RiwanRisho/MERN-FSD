# Exercise 03 · User and Request Models

**Riwan Risho** · T.I.M.E MERN Full Stack Development · Batch 1 · Trainer Shankar

Customers submit and manage their own loan requests. Bank admins review requests and manage customer accounts. The API uses the JWT cookie authentication from Exercise 02 and stores loan requests in a separate MongoDB collection.

[Postman collection](Bank-Requests.postman_collection.json) · [Recorded test results](Results.md) · [Run locally](#run-locally)

## Review guide

| Requirement | Source |
|---|---|
| Reference the owner and reviewer by MongoDB ObjectId | [Request schema](model/requestSchema.js) |
| Validate loan details and restrict updates to PENDING | [Request service](service/requestServices.js) |
| Enforce USER, ADMIN and owner access | [Request routes](routes/requestRoute.js) · [Authentication middleware](middleware/authMiddleware.js) |
| Delete a customer and count their deleted requests | [User service](service/userServices.js) |
| Set an HttpOnly JWT cookie and seed the admin | [Auth controller](controller/authController.js) · [Admin script](scripts/createAdmin.js) |

A request starts at **PENDING**. The owner can edit its details or move it to **CANCELLED**. An admin can move it to **APPROVED** or **REJECTED**. Rejection requires remarks. All three end states return **409** for further changes.

## API reference

| Method | Route | Access | Success |
|---|---|---|---|
| GET | `/health` | Public | 200 |
| POST | `/api/auth/register` | Public | 201 |
| POST | `/api/auth/login` | Public | 200 |
| POST | `/api/auth/logout` | Signed in | 200 |
| GET | `/api/auth/me` | Signed in | 200 |
| POST | `/api/requests` | USER | 201 |
| GET | `/api/requests/my` | USER | 200 |
| GET | `/api/requests` | ADMIN | 200 |
| GET | `/api/requests/:id` | Owner or ADMIN | 200 |
| PATCH | `/api/requests/:id` | Owner, PENDING | 200 |
| PATCH | `/api/requests/:id/cancel` | Owner, PENDING | 200 |
| PATCH | `/api/requests/:id/status` | ADMIN, PENDING | 200 |
| GET | `/api/users` | ADMIN | 200 |
| GET | `/api/users/:id` | ADMIN | 200 |
| GET | `/api/users/:id/requests` | ADMIN | 200 |
| DELETE | `/api/users/:id` | ADMIN, USER target only | 200 |

## Run locally

Use Node.js 22 or 24 and MongoDB Atlas or a running local MongoDB server. From the repository root in PowerShell, run

```powershell
Set-Location .\03-MERN-USER-REQUEST-EXERCISE
npm ci
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
node -e "console.log(require('node:crypto').randomBytes(64).toString('hex'))"
```

1. Set `JWT_SECRET` in `.env` to the generated value. Keep `PORT=5000` and `NODE_ENV=development` for testing. Stop Exercise 02 first if it uses port 5000.
2. For Atlas, use your Atlas connection URI with **mern_fsd_bank_requests** as the database name. For local MongoDB, use the URI in the [environment template](.env.example).
3. Set `ADMIN_PASSWORD` to a private password with at least eight characters, an uppercase letter, a lowercase letter and a special character. Keep a private copy for Postman.

```powershell
node .\scripts\createAdmin.js
npm start
```

Remove `ADMIN_PASSWORD` from `.env` after creating the admin. Check [the health endpoint](http://127.0.0.1:5000/health). Keep `.env` and `node_modules` out of GitHub.

## Reproduce the checks

1. Import [the collection](Bank-Requests.postman_collection.json) into Postman Desktop. Set the local values of `adminEmail` and `adminPassword` to the seeded admin credentials.
2. Run **MERN-FSD Bank Requests** once in order with the cookie jar enabled. It creates two sample customers, switches sessions as needed and uses the returned IDs automatically.
3. Expect **84 passing checks**. The 42 numbered cases expand into setup requests and separate assertions for input variants. The run deletes the generated USER A and their requests. It leaves USER B and one pending request for inspection.

In Compass, open **mern_fsd_bank_requests** and check the `users` and `requests` collections. To inspect all lifecycle states, stop before the cascade in case 38. The reviewed records should contain the ADMIN ObjectId and the decision timestamp. The cancelled record should still be present. After case 38, USER B's request should remain.

The cascade uses two MongoDB writes for compatibility with a standalone local MongoDB server. Request creation and deletion for the same owner are serialized within one server process. A production deployment with multiple servers would need a database-level consistency strategy.
