# EduTrack – Test Cases

**Project:** EduTrack Student Portfolio & Assessment Management System  
**Testing Tool:** Jest and Supertest  
**Total Test Cases:** 18  
**Test Execution Result:** 18 Passed, 0 Failed

## 1. Authentication Test Cases

| Test Case ID | Requirement | Test Scenario | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|
| TC-001 | FR-01 | Login using valid email and password | User logs in successfully (HTTP 200). | HTTP 200 returned with student role. | Pass |
| TC-002 | FR-01 | Login using an invalid password | System rejects login (HTTP 401). | HTTP 401 returned with error message. | Pass |
| TC-003 | FR-01 | Login without required fields | System rejects incomplete login details (HTTP 400). | HTTP 400 returned. | Pass |
| TC-004 | FR-02 | Logout and destroy session | User session is destroyed and access is denied after logout. | Session ended; subsequent request returned HTTP 401. | Pass |
| TC-005 | NFR-01 | Check password hash in login response | Password hash must not be exposed in the response. | Response did not contain password information. | Pass |

## 2. Assessment Test Cases

| Test Case ID | Requirement | Test Scenario | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|
| TC-006 | FR-06 | Lecturer adds a mark and comment | Assessment is created successfully (HTTP 201). | HTTP 201 returned. | Pass |
| TC-007 | FR-06 | Lecturer submits a mark above 100 | System rejects invalid mark (HTTP 400). | HTTP 400 returned. | Pass |
| TC-008 | FR-06 | Lecturer edits an existing mark | Assessment is updated successfully (HTTP 200). | HTTP 200 returned. | Pass |
| TC-009 | FR-07 | Student views assessment marks | Student can only view marks belonging to their own portfolio items. | All returned assessment items belonged to the student's portfolio. | Pass |
| TC-010 | FR-08 | Student attempts to add marks | System denies student access (HTTP 403). | HTTP 403 returned. | Pass |

## 3. Portfolio Test Cases

| Test Case ID | Requirement | Test Scenario | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|
| TC-011 | FR-03 | Student creates a portfolio item | Portfolio item is created successfully (HTTP 201). | HTTP 201 returned and item appeared in portfolio list. | Pass |
| TC-012 | FR-03 | Student creates an item without a title | System rejects the request (HTTP 400). | HTTP 400 returned. | Pass |
| TC-013 | FR-04 | Student views their own portfolio items | Student sees only their own items, ordered newest first. | Returned items belonged to the student and were ordered newest first. | Pass |
| TC-014 | FR-04 | Lecturer views all portfolio items | Lecturer can view items from multiple students with student names. | Items from multiple students were returned with student names. | Pass |
| TC-015 | FR-05 | Student edits their own portfolio item | Portfolio item is updated successfully (HTTP 200). | HTTP 200 returned. | Pass |
| TC-016 | FR-05 | Student attempts to edit another student's item | System denies the request (HTTP 403). | HTTP 403 returned. | Pass |
| TC-017 | FR-08 | Lecturer attempts to create a portfolio item | System denies lecturer access (HTTP 403). | HTTP 403 returned. | Pass |
| TC-018 | FR-08 | Anonymous user accesses portfolio | System denies unauthenticated access (HTTP 401). | HTTP 401 returned. | Pass |

## 4. Test Execution Summary

| Description | Result |
|---|---:|
| Total test cases | 18 |
| Passed | 18 |
| Failed | 0 |
| Test suites passed | 3 |
| Statement coverage | 87.95% |
| Branch coverage | 74.44% |
| Function coverage | 92.59% |
| Line coverage | 94.40% |

**Overall Result: PASS**

All 18 test cases passed successfully. The overall statement coverage was 87.95%, exceeding the minimum coverage requirement of 60%.

## 5. Change Request Test Cases (CR-002 PDF Export)

| Test Case ID | Requirement | Test Scenario | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|
| TC-CR002-01 | FR-09 | Student exports own portfolio as PDF | HTTP 200, content type application/pdf, file starts with %PDF-. | HTTP 200, PDF returned. | Pass |
| TC-CR002-02 | FR-09 | Lecturer exports all portfolio records as PDF | HTTP 200, content type application/pdf. | HTTP 200, PDF returned. | Pass |
| TC-CR002-03 | FR-09, FR-08 | Anonymous user requests the export | System denies access (HTTP 401). | HTTP 401 returned. | Pass |

Test file: `tests/export.test.js`. With CR-002 the full suite has 23 tests, all passing.
