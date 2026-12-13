# Exercise 02 · JWT Authentication with Secure Cookies

**Riwan Risho** · T.I.M.E MERN Full Stack Development · Batch 1 · Trainer Shankar

**52 Postman checks passed** · 49 main API checks and 3 token expiry checks

[Postman collection](JWT-Auth.postman_collection.json) · [Recorded results](Results.md) · [Run locally](#run-locally)

This standalone Express and MongoDB API supports registration, login, logout, and user management. Login sets a signed JWT in an HttpOnly cookie. Protected routes load the user and their current role from MongoDB on every request.

## Review guide

| What to check | Where to look |
|---|---|
| Registration always assigns USER. Login sets the cookie and logout clears it. | [Auth routes](routes/authRoute.js) · [Auth service](service/authServices.js) · [Auth controller](controller/authController.js) |
| Tokens use HS256 and carry the user ID with issued-at and expiry timestamps. Cookies use SameSite=Strict, match the token lifetime, and use Secure in production. | [Token signing](utils/generateToken.js) · [Cookie settings](controller/authController.js) |
| Users can read and update their own profiles. ADMIN can manage other accounts and change roles. | [Route permissions](routes/userRoute.js) · [Auth middleware](middleware/authMiddleware.js) |
| Passwords are validated, stored as bcrypt hashes, and excluded from responses. | [User schema](model/userSchema.js) |
| The admin script skips creation if an ADMIN already exists. | [Admin setup](scripts/createAdmin.js) |
| Expired or invalid tokens return 401. Forbidden actions return 403. | [Error middleware](middleware/errorMiddleware.js) · [Test results](Results.md) |

## API reference

| Method | Route | Access | Success |
|---|---|---|---|
| GET | `/health` | Public | 200 |
| POST | `/api/auth/register` | Public | 201 |
| POST | `/api/auth/login` | Public | 200 |
| POST | `/api/auth/logout` | Signed in | 200 |
| GET | `/api/auth/me` | Signed in | 200 |
| GET | `/api/users` | ADMIN | 200 |
| GET | `/api/users/:id` | Own profile or ADMIN | 200 |
| PATCH | `/api/users/:id` | Own profile or ADMIN | 200 |
| DELETE | `/api/users/:id` | ADMIN | 200 |

## Run locally

Use Node.js 22 or 24 and MongoDB Atlas or a local MongoDB instance. From the repository root in PowerShell, run

```powershell
Set-Location .\02-MERN-JWT-AUTH-EXERCISE
npm ci
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
node -e "console.log(require('node:crypto').randomBytes(64).toString('hex'))"
```

Paste the generated value into `JWT_SECRET` in `.env`. If using Atlas, set `MONGO_URI` to your own Atlas URI with the database name `mern_fsd_jwt_auth`. For local MongoDB, use the default URI from [the environment template](.env.example). Keep `NODE_ENV=development`, `PORT=5000`, and `JWT_EXPIRES_IN=1d` for the main Postman run.

Set `ADMIN_EMAIL` and a private `ADMIN_PASSWORD` in `.env`. Run the admin script twice for case 41. On a fresh database, the first run creates the admin and the second skips creation.

```powershell
node .\scripts\createAdmin.js
node .\scripts\createAdmin.js
npm start
```

Remove `ADMIN_PASSWORD` from `.env` after seeding and keep it privately for the Postman login. Keep `.env` and `node_modules` out of GitHub. With the server running, check [the health endpoint](http://127.0.0.1:5000/health).

## Reproduce the Postman checks

1. Import the [Postman collection](JWT-Auth.postman_collection.json) into the desktop app. Set `adminEmail` and `adminPassword` as local variables using the seeded admin credentials. Clear any existing token cookie for `127.0.0.1` before the main run.
2. Run **API cases (01-15 and 17-40)** in order on port **5000**, with one iteration and the cookie jar enabled. Expect **49 passing checks**.
3. Open a second PowerShell terminal in the exercise folder. Start the 10-second server with the commands below. Run **Expiry case 16 (10-second server)** on port **5001**. Expect **3 passing checks**. The last request waits 15 seconds and receives the expected **401** for an expired token.

```powershell
$env:PORT = '5001'
$env:JWT_EXPIRES_IN = '10s'
npm start
```

Case 36 checks that a deleted user's session loses access. Case 38 demonstrates stateless logout using a test token. Logout clears the client cookie, while a previously issued token remains valid until it expires as long as its user still exists.

## Verify stored users

In MongoDB Compass, connect with the same URI and open **mern_fsd_jwt_auth → users**. Look for the unique email index, the seeded ADMIN, the registered USER records, and stored bcrypt hashes beginning with `$2`. The role and password changes can be inspected during the main run, before it deletes the target test user.
