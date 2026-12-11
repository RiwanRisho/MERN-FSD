# Exercise 01 · User Management REST API

**Riwan Risho** · T.I.M.E MERN Full Stack Development · Batch 1 · Trainer Shankar

**Postman Runner — 26/26 passed** · 0 failed · 0 skipped · 0 errors · 4.147 s total

[View all 26 HTTP results](01-MERN-USER-MANAGEMENT-EXERCISE/Results.md) · [Postman collection](01-MERN-USER-MANAGEMENT-EXERCISE/Users.postman_collection.json) · [Source code](01-MERN-USER-MANAGEMENT-EXERCISE/) · [Run locally](#run-locally)

This Node.js and Express API creates, reads, updates and deletes users in MongoDB. The exercise uses Postman as its client.

## Review guide

| What to check | Where to look |
|---|---|
| Server startup, health check and MongoDB connection | [Entry point](01-MERN-USER-MANAGEMENT-EXERCISE/index.js) · [Database](01-MERN-USER-MANAGEMENT-EXERCISE/config/db.js) |
| HTTP methods, paths and response bodies | [Routes](01-MERN-USER-MANAGEMENT-EXERCISE/routes/userRoute.js) · [Controller](01-MERN-USER-MANAGEMENT-EXERCISE/controller/userController.js) |
| ID checks, allowed fields and partial updates | [Service](01-MERN-USER-MANAGEMENT-EXERCISE/service/userServices.js) |
| Unique lowercase email, minimum age of 18 and default USER role | [User schema](01-MERN-USER-MANAGEMENT-EXERCISE/model/userSchema.js) |
| Password validation, bcrypt hashing and exclusion from responses | [User schema and save hook](01-MERN-USER-MANAGEMENT-EXERCISE/model/userSchema.js) |
| Validation errors, missing records and duplicate emails | [Error middleware](01-MERN-USER-MANAGEMENT-EXERCISE/middleware/errorMiddleware.js) |

## API reference

| Method | Path | Success | Expected result |
|---|---|---|---|
| GET | `/health` | 200 | Server status |
| POST | `/api/users` | 201 | Created user |
| GET | `/api/users` | 200 | User count and array |
| GET | `/api/users/:id` | 200 | One user |
| PATCH | `/api/users/:id` | 200 | Updated user |
| DELETE | `/api/users/:id` | 200 | Deletion confirmation |

The collection expects **400** for invalid input, **404** for a missing user or route and **409** for a duplicate email. These cases pass when the API returns the expected error.

## Run locally

Use Node.js 22 or 24, npm and a running MongoDB instance. In PowerShell run

```powershell
git clone https://github.com/RiwanRisho/MERN-FSD.git
Set-Location MERN-FSD/01-MERN-USER-MANAGEMENT-EXERCISE
npm ci
@"
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/mern_fsd
"@ | Set-Content -Encoding ascii .env
npm start
```

For Atlas, replace the local URI in `.env` with your own test database URI before starting. Keep credentials private. This exercise has no authentication.

## Reproduce the tests

1. Open [the health check](http://127.0.0.1:3000/health) and confirm that `status` is `OK`.
2. Import `Users.postman_collection.json` from the exercise folder into Postman.
3. Run **MERN-FSD User Management** locally with one iteration, no environment and all 26 requests in order. The first two requests set a fresh email suffix and capture the user ID.
4. Compare the run with the [recorded Newman results](01-MERN-USER-MANAGEMENT-EXERCISE/Results.md). The collection creates three users and deletes one, leaving two test records per successful run.

For a database check, open `mern_fsd.users` in MongoDB Compass. Check the unique email index and bcrypt hashes beginning with `$2`. To inspect a password change, step through the requests in order and compare the same record before and after request 21. Request 24 deletes it.
