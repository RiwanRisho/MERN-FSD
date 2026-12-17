# Exercise 03 · Test results

**84 of 84 checks passed, covering all 42 numbered cases.** Verified with Newman, Node.js 24 and MongoDB 7.0.24.

After the run, direct MongoDB queries confirmed that the seeded ADMIN remained, USER A was deleted, and USER B still had one PENDING request with an ObjectId reference and no review fields.

| Check | HTTP | Actual message | Result |
|---|---:|---|---|
| 01 Health | 200 | Server is running | Pass |
| 02 Login as seeded ADMIN | 200 | Login successful | Pass |
| 03 Register USER A | 201 | User registered successfully | Pass |
| 03 Register USER B | 201 | User registered successfully | Pass |
| 03 Login as USER A | 200 | Login successful | Pass |
| 04 Create valid request | 201 | Request created successfully | Pass |
| 05 Ignore client-supplied server fields | 201 | Request created successfully | Pass |
| 06 Clear session | 200 | Logged out successfully | Pass |
| 06 Anonymous create | 401 | Not authorized, please login | Pass |
| 07 Switch to ADMIN | 200 | Login successful | Pass |
| 07 ADMIN cannot create | 403 | Access denied: USER role required | Pass |
| 08 Switch to USER A | 200 | Login successful | Pass |
| 08 Validate invalid type | 400 | Validation failed | Pass |
| 08 Validate amount too low | 400 | Validation failed | Pass |
| 08 Validate amount too high | 400 | Validation failed | Pass |
| 08 Validate tenure too short | 400 | Validation failed | Pass |
| 08 Validate tenure too long | 400 | Validation failed | Pass |
| 08 Validate fractional tenure | 400 | Validation failed | Pass |
| 08 Validate short purpose | 400 | Validation failed | Pass |
| 09 Missing purpose | 400 | Validation failed | Pass |
| 10 USER A lists own | 200 | Requests fetched successfully | Pass |
| 11 Switch to ADMIN | 200 | Login successful | Pass |
| 11 ADMIN cannot list own | 403 | Access denied: USER role required | Pass |
| 12 Switch to USER A | 200 | Login successful | Pass |
| 12 USER cannot list all | 403 | Access denied: ADMIN role required | Pass |
| 13 Switch to ADMIN | 200 | Login successful | Pass |
| 13 ADMIN lists all | 200 | Requests fetched successfully | Pass |
| 14 Switch to USER A | 200 | Login successful | Pass |
| 14 Owner reads populated request | 200 | Request fetched successfully | Pass |
| 15 Switch to USER B | 200 | Login successful | Pass |
| 15 USER B cannot read USER A request | 403 | Access denied: you can only access your own requests | Pass |
| 16 Switch to ADMIN | 200 | Login successful | Pass |
| 16 ADMIN reads request | 200 | Request fetched successfully | Pass |
| 17 Malformed request ID | 400 | Invalid request id | Pass |
| 18 Unknown request ID | 404 | Request not found | Pass |
| 19 Switch to USER A | 200 | Login successful | Pass |
| 19 Edit pending amount | 200 | Request updated successfully | Pass |
| 20 Reject editing status | 400 | Only loanType, amount, tenureMonths and purpose can be edited | Pass |
| 20 Reject editing user | 400 | Only loanType, amount, tenureMonths and purpose can be edited | Pass |
| 21 Empty edit | 400 | No fields provided to update | Pass |
| 22 Invalid amount | 400 | Validation failed | Pass |
| 23 Switch to USER B | 200 | Login successful | Pass |
| 23 Nonowner cannot edit | 403 | Access denied: only the owner can edit or cancel this request | Pass |
| 24 Switch to ADMIN | 200 | Login successful | Pass |
| 24 ADMIN cannot edit | 403 | Access denied: only the owner can edit or cancel this request | Pass |
| 25 Switch to USER A | 200 | Login successful | Pass |
| 25 Cancel pending request | 200 | Request cancelled successfully | Pass |
| 26 Cancelled request cannot be edited | 409 | Request is already CANCELLED and cannot be changed | Pass |
| 26 Cancelled request cannot be cancelled again | 409 | Request is already CANCELLED and cannot be changed | Pass |
| 27 USER cannot decide | 403 | Access denied: ADMIN role required | Pass |
| 31 Prepare second decision target | 201 | Request created successfully | Pass |
| 28 Switch to ADMIN | 200 | Login successful | Pass |
| 28 Invalid decision status | 400 | Status must be APPROVED or REJECTED | Pass |
| 29 Reject requires remarks | 400 | Remarks are required when rejecting a request | Pass |
| 30 Approve with reviewer | 200 | Request approved successfully | Pass |
| 30 Read populated reviewer | 200 | Request fetched successfully | Pass |
| 31 Reject with remarks | 200 | Request rejected successfully | Pass |
| 32 Approved request cannot be decided again | 409 | Request is already APPROVED and cannot be changed | Pass |
| 33 Switch to USER A | 200 | Login successful | Pass |
| 33 Owner cannot cancel approved request | 409 | Request is already APPROVED and cannot be changed | Pass |
| 34 Switch to ADMIN | 200 | Login successful | Pass |
| 34 ADMIN lists users | 200 | Users fetched successfully | Pass |
| 34 Switch to USER B | 200 | Login successful | Pass |
| 34 USER cannot list users | 403 | Access denied: ADMIN role required | Pass |
| 35 Switch to ADMIN | 200 | Login successful | Pass |
| 35 ADMIN reads USER A | 200 | User fetched successfully | Pass |
| 35 Malformed user ID | 400 | Invalid user id | Pass |
| 35 Unknown user ID | 404 | User not found | Pass |
| 36 ADMIN lists USER A requests | 200 | Requests fetched successfully | Pass |
| 36 ADMIN lists empty USER B requests | 200 | Requests fetched successfully | Pass |
| 37 No hard delete route for requests | 404 | Route not found | Pass |
| 38 Switch to USER B | 200 | Login successful | Pass |
| 38 Prepare USER B request | 201 | Request created successfully | Pass |
| 38 Switch to ADMIN | 200 | Login successful | Pass |
| 38 Cascade delete USER A | 200 | User and their requests deleted successfully | Pass |
| 38 Verify USER A request is gone | 404 | Request not found | Pass |
| 38 Verify USER B request remains | 200 | Requests fetched successfully | Pass |
| 39 Switch to USER B | 200 | Login successful | Pass |
| 39 USER cannot delete accounts | 403 | Access denied: ADMIN role required | Pass |
| 40 Switch to ADMIN | 200 | Login successful | Pass |
| 40 ADMIN account protected from deletion | 403 | ADMIN account cannot be deleted | Pass |
| 41 Clear active session | 200 | Logged out successfully | Pass |
| 41 Deleted USER A session rejected | 401 | User no longer exists | Pass |
| 42 Unknown route | 404 | Route not found | Pass |
