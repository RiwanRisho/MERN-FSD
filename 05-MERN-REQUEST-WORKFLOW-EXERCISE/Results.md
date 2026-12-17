# Exercise 05 · Verification results

**76/76 HTTP checks passed**, covering all 30 numbered API cases. **25/25 local browser cases passed.**

The tests ran against the standalone Exercise 05 server on MongoDB 7.0.24, with Newman for the Postman collection and Chromium for the React app. Direct MongoDB checks confirmed the soft-deleted draft, reviewer and owner ObjectIds, decision timestamps, and a single seeded admin with a hashed password.

The frontend production build passed. Both npm audits reported zero vulnerabilities during verification.

Hosted browser cases 26–28, a Render API run, and Atlas/Compass screenshots still need the Exercise 05 deployment.

## Browser cases

| Case | Check | Result |
|---:|---|---|
| 1 | New customer sees empty list | Pass |
| 2 | Empty and invalid forms stay on client | Pass |
| 3 | Save draft and show correct actions | Pass |
| 4 | Detail reload uses API | Pass |
| 5 | Customer filters draft correctly | Pass |
| 6 | Draft edit refetches and rejects invalid tenure | Pass |
| 7 | Inline No and Yes on Submit | Pass |
| 8 | Discard returns to refetched list | Pass |
| 9 | Reviewer sees pending rows and no drafts | Pass |
| 10 | RoleRoute denies new draft to admin | Pass |
| 11 | Pending review controls | Pass |
| 12 | Reject requires remarks before request | Pass |
| 13 | Rejected detail includes reviewer and remarks | Pass |
| 14 | Customer sees rejection and read-only state | Pass |
| 15 | Stale reviewer gets conflict and refreshed cancelled state | Pass |
| 16 | Stale customer gets conflict and refreshed approved state | Pass |
| 17 | Cancelled admin record is listed and read-only | Pass |
| 18 | Admin status filter excludes DRAFT | Pass |
| 19 | Other customer is forbidden | Pass |
| 20 | Admin gets 404 for private draft | Pass |
| 21 | Malformed ID shown on detail | Pass |
| 22 | Protected 401 redirects to login | Pass |
| 23 | Offline Submit displays retry message | Pass |
| 24 | Double click dispatches one mutation | Pass |
| 25 | Back button stays behind auth guard after logout | Pass |

## API cases

| Request | HTTP | Message | Result |
|---|---:|---|---|
| 01 Health | 200 | Server is running | Pass |
| 02 Register customer A | 201 | User registered successfully | Pass |
| 02 Register customer B | 201 | User registered successfully | Pass |
| 02 Login as A | 200 | Login successful | Pass |
| 02 Login as B | 200 | Login successful | Pass |
| 02 Login as ADMIN | 200 | Login successful | Pass |
| 03 Login as A | 200 | Login successful | Pass |
| 03 Save draft primary | 201 | Draft created successfully | Pass |
| 04 Login as ADMIN | 200 | Login successful | Pass |
| 04 ADMIN cannot create | 403 | Access denied: USER role required | Pass |
| 05 Login as A | 200 | Login successful | Pass |
| 05 Validation rejects type | 400 | Validation failed | Pass |
| 05 Validation rejects low amount | 400 | Validation failed | Pass |
| 05 Validation rejects high amount | 400 | Validation failed | Pass |
| 05 Validation rejects low tenure | 400 | Validation failed | Pass |
| 05 Validation rejects high tenure | 400 | Validation failed | Pass |
| 05 Validation rejects fractional tenure | 400 | Validation failed | Pass |
| 05 Validation rejects short purpose | 400 | Validation failed | Pass |
| 05 Validation rejects missing purpose | 400 | Validation failed | Pass |
| 06 Owner list includes draft | 200 | Requests fetched successfully | Pass |
| 07 Login as ADMIN | 200 | Login successful | Pass |
| 07 Admin list hides draft | 200 | Requests fetched successfully | Pass |
| 08 Admin cannot open draft | 404 | Request not found | Pass |
| 09 Login as B | 200 | Login successful | Pass |
| 09 Other customer cannot open draft | 403 | Access denied: you can only access your own requests | Pass |
| 10 Login as A | 200 | Login successful | Pass |
| 10 Owner edits draft | 200 | Draft updated successfully | Pass |
| 11 Reject edit to status | 400 | Only loanType, amount, tenureMonths and purpose can be edited | Pass |
| 11 Reject edit to user | 400 | Only loanType, amount, tenureMonths and purpose can be edited | Pass |
| 11 Reject empty edit | 400 | No fields provided to update | Pass |
| 12 Login as B | 200 | Login successful | Pass |
| 12 Non-owner cannot edit | 403 | Access denied: only the owner can edit, submit, cancel or discard this request | Pass |
| 12 Non-owner cannot submit | 403 | Access denied: only the owner can edit, submit, cancel or discard this request | Pass |
| 13 Login as A | 200 | Login successful | Pass |
| 13 Submit primary | 200 | Request submitted successfully | Pass |
| 14 Second submission is a conflict | 409 | Only DRAFT requests can be submitted | Pass |
| 15 Cannot edit pending | 409 | Only DRAFT requests can be edited | Pass |
| 16 Cannot discard pending | 409 | Only DRAFT requests can be discarded | Pass |
| 17 Login as ADMIN | 200 | Login successful | Pass |
| 17 Admin lists submitted request | 200 | Requests fetched successfully | Pass |
| 18 Admin cannot edit pending request | 403 | Access denied: only the owner can edit, submit, cancel or discard this request | Pass |
| 19 Login as A | 200 | Login successful | Pass |
| 19 Customer cannot decide | 403 | Access denied: ADMIN role required | Pass |
| 20 Login as ADMIN | 200 | Login successful | Pass |
| 20 Invalid status rejected | 400 | Status must be APPROVED or REJECTED | Pass |
| 20 Reject requires remarks | 400 | Remarks are required when rejecting a request | Pass |
| 21 Approve request | 200 | Request approved successfully | Pass |
| 21 Read populated reviewer | 200 | Request fetched successfully | Pass |
| 22 Cannot decide twice | 409 | Only PENDING requests can be approved or rejected | Pass |
| 22 Login as A | 200 | Login successful | Pass |
| 22 Cannot cancel approved request | 409 | Only PENDING requests can be cancelled | Pass |
| 23 Save draft rejection | 201 | Draft created successfully | Pass |
| 23 Submit rejection | 200 | Request submitted successfully | Pass |
| 23 Login as ADMIN | 200 | Login successful | Pass |
| 23 Reject with remarks | 200 | Request rejected successfully | Pass |
| 24 Login as A | 200 | Login successful | Pass |
| 24 Save draft cancellation | 201 | Draft created successfully | Pass |
| 24 Submit cancellation | 200 | Request submitted successfully | Pass |
| 24 Owner cancels pending request | 200 | Request cancelled successfully | Pass |
| 25 Login as ADMIN | 200 | Login successful | Pass |
| 25 Cancelled request is visible to admin | 200 | Requests fetched successfully | Pass |
| 25 Cannot approve cancelled request | 409 | Only PENDING requests can be approved or rejected | Pass |
| 26 Login as A | 200 | Login successful | Pass |
| 26 Save draft discarded | 201 | Draft created successfully | Pass |
| 26 Discard draft | 200 | Draft discarded successfully | Pass |
| 27 Discarded draft returns 404 | 404 | Request not found | Pass |
| 27 Discarded draft hidden from list | 200 | Requests fetched successfully | Pass |
| 28 Save draft protectedDraft | 201 | Draft created successfully | Pass |
| 28 Login as B | 200 | Login successful | Pass |
| 28 Non-owner cannot discard | 403 | Access denied: only the owner can edit, submit, cancel or discard this request | Pass |
| 29 Malformed request ID | 400 | Invalid request id | Pass |
| 29 Unknown request ID | 404 | Request not found | Pass |
| 30 Login as A | 200 | Login successful | Pass |
| 30 Cannot discard approved request | 409 | Only DRAFT requests can be discarded | Pass |
| 30 Unknown route | 404 | Route not found | Pass |
| 30 Clear session | 200 | Logged out successfully | Pass |
