# Exercise 02 · Test results

Verified with Newman, Node.js 24 and MongoDB 7.0.24. All 52 HTTP checks passed across the main and expiry folders. Case 41 passed via the admin script.

Direct MongoDB queries verified the unique email index, the seeded ADMIN count, bcrypt hashing after registration and update, updated timestamps, deletion and the absence of a token field. The production-mode login response included the Secure cookie flag.

| Check | HTTP | Actual message | Result |
|---|---:|---|---|
| 01 Health | 200 | Server is running | Pass |
| 02 Register user | 201 | User registered successfully | Pass |
| 03 Ignore ADMIN at registration | 201 | User registered successfully | Pass |
| 04 Invalid email | 400 | Validation failed | Pass |
| 05 Weak password - short | 400 | Validation failed | Pass |
| 05 Weak password - no uppercase | 400 | Validation failed | Pass |
| 05 Weak password - no lowercase | 400 | Validation failed | Pass |
| 05 Weak password - no special | 400 | Validation failed | Pass |
| 06 Age 17 | 400 | Validation failed | Pass |
| 07 Duplicate email | 409 | Email already exists | Pass |
| 08 Login without password | 400 | Email and password are required | Pass |
| 09 Login with unknown email | 404 | User not found with this email | Pass |
| 10 Login with wrong password | 401 | Incorrect password | Pass |
| 11 Login sets HttpOnly cookie | 200 | Login successful | Pass |
| 12 Login response excludes secrets | 200 | Login successful | Pass |
| 13 Current user with cookie jar | 200 | Current user returned | Pass |
| 14 Clear cookie for anonymous check | 200 | Logged out successfully | Pass |
| 14 Current user without cookie | 401 | Not authorized, please login | Pass |
| 15 Tampered cookie | 401 | Invalid token | Pass |
| 15 Restore USER session | 200 | Login successful | Pass |
| 16 Register expiry test user | 201 | User registered successfully | Pass |
| 16 Login with 10-second expiry | 200 | Login successful | Pass |
| 16 Expired token is rejected | 401 | Token expired, please login again | Pass |
| 17 USER cannot list users | 403 | Access denied: ADMIN role required | Pass |
| 18 USER reads own profile | 200 | User fetched successfully | Pass |
| 19 USER cannot read another profile | 403 | Access denied: you can only access your own profile | Pass |
| 20 USER updates own age | 200 | User updated successfully | Pass |
| 21 USER cannot send role | 403 | Only ADMIN can change a role | Pass |
| 22 USER cannot update another profile | 403 | Access denied: you can only access your own profile | Pass |
| 23 USER cannot delete own profile | 403 | Access denied: ADMIN role required | Pass |
| 24 Login as seeded ADMIN | 200 | Login successful | Pass |
| 25 ADMIN lists users | 200 | Users fetched successfully | Pass |
| 26 ADMIN reads another profile | 200 | User fetched successfully | Pass |
| 27 ADMIN promotes USER | 200 | User updated successfully | Pass |
| 27 ADMIN restores USER | 200 | User updated successfully | Pass |
| 28 ADMIN submits invalid age | 400 | Validation failed | Pass |
| 29 ADMIN submits duplicate email | 409 | Email already exists | Pass |
| 30 ADMIN submits empty update | 400 | No fields provided to update | Pass |
| 31 ADMIN submits weak password | 400 | Validation failed | Pass |
| 32 ADMIN changes USER password | 200 | User updated successfully | Pass |
| 32 USER logs in with new password | 200 | Login successful | Pass |
| 32 Restore ADMIN session | 200 | Login successful | Pass |
| 33 ADMIN reads malformed ID | 400 | Invalid user id | Pass |
| 34 ADMIN reads unknown ID | 404 | User not found | Pass |
| 35 ADMIN deletes USER | 200 | User deleted successfully | Pass |
| 36 Deleted user cookie is rejected | 401 | User no longer exists | Pass |
| 37 Logout clears cookie | 200 | Logged out successfully | Pass |
| 37 Current user after logout | 401 | Not authorized, please login | Pass |
| 38 Replay copied token after logout | 200 | Current user returned | Pass |
| 39 Anonymous logout | 401 | Not authorized, please login | Pass |
| 40 POST users is unavailable | 404 | Route not found | Pass |
| 40 Unknown route | 404 | Route not found | Pass |
| 41 Admin script, first run | — | Admin created successfully. | Pass |
| 41 Admin script, second run | — | An ADMIN already exists. No new admin was created. | Pass |
