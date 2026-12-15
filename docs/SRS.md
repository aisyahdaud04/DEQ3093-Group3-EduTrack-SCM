# Software Requirements Specification - EduTrack v1.0.0

**Purpose:** one place for lecturers and students to record portfolio items and assessment marks.

**Roles:** Student (own items, own marks) and Lecturer (all items, add/edit marks). Users come from `db/seed.sql`; no self-registration.

## Functional requirements
| ID | Requirement | Acceptance criteria |
|---|---|---|
| FR-01 | Login | Valid email and password create a session; invalid ones return an error. |
| FR-02 | Logout | Session is destroyed; user returns to the login page. |
| FR-03 | Create portfolio item (student) | Title (required), description, category, date saved to the user's account. |
| FR-04 | View portfolio list | Student sees own items; lecturer sees all with student name. Newest first. |
| FR-05 | Edit portfolio item (student) | Student can edit only own items. |
| FR-06 | Add assessment (lecturer) | Mark (0-100) and comment saved against a portfolio item. |
| FR-07 | View assessment | Student sees marks and comments for own items. |
| FR-08 | Role-based access | Students cannot see other students' items or add marks (HTTP 403). |

## Non-functional requirements
| ID | Requirement |
|---|---|
| NFR-01 | Passwords hashed with bcrypt; never logged or returned by the API. |
| NFR-02 | Server-side input validation; parameterised SQL. |
| NFR-03 | Pages load in under 2 seconds with up to 5,000 items (baseline measure). |
| NFR-04 | ESLint with no errors; test coverage of at least 60 percent. |
| NFR-05 | Settings come from config files. |

**Non-goals:** PDF export, QR codes, email, file uploads, admin dashboards, cloud deployment.
