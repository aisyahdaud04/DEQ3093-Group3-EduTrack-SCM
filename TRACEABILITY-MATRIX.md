
# EduTrack End-to-End Traceability Matrix

**Project:** EduTrack – Student Portfolio & Assessment Management System  
**Document ID:** EDU-TRM-001  
**Document Version:** 1.0  
**Prepared By:** Configuration Manager  
**Product Version:** 1.1.0

---

# 1. Introduction

This End-to-End Traceability Matrix establishes the relationship between the requirements, design documents, source code, test cases, and Change Requests of the EduTrack system.

It ensures that every requirement can be traced throughout the software development lifecycle, from requirement identification to implementation and verification.

The matrix also supports Configuration Status Accounting (CSA) by providing a structured record of the relationships between Configuration Items (CIs).

# 2. Traceability Objectives

The objectives of this matrix are:

- To ensure all functional and non-functional requirements are traceable.
- To connect system requirements with their corresponding design components.
- To identify the source code responsible for implementing each requirement.
- To link requirements with their related software test cases.
- To track changes introduced through approved Change Requests.
- To support verification and configuration management activities.

# 3. Functional Requirements Traceability

| Requirement ID | Requirement Description | Design Reference | Source Code Reference | Test Case Reference | Related CR |
|---|---|---|---|---|---|
| FR-01 | Login: Valid emails and passwords allow users to log in. Invalid credentials display an error. | Authentication Design / SDD | `src/routes/auth.js` | FR-01 test cases | CR-001 |
| FR-02 | Logout: The session is destroyed and the user returns to the login page. | Authentication Design / SDD | `src/routes/auth.js` | FR-02 test cases | — |
| FR-03 | Create Portfolio Item: Students can create portfolio items containing a title, description, category and date. | Portfolio Design / SDD | `src/routes/` | FR-03 test cases | — |
| FR-04 | View Portfolio List: Students view their own items, while lecturers view all students' items with student names, ordered newest to oldest. | Portfolio Design / SDD | `src/routes/` | FR-04 test cases | CR-003 |
| FR-05 | Edit Portfolio Item: Students can edit only their own portfolio items. | Portfolio Design / SDD | `src/routes/` | FR-05 test cases | — |
| FR-06 | Add Assessment: Lecturers can save marks from 0–100 and comments against portfolio items. | Assessment Design / SDD | `src/routes/` | FR-06 test cases | — |
| FR-07 | View Assessment: Students can view marks and comments belonging to their own portfolio items. | Assessment Design / SDD | `src/routes/` | FR-07 test cases | — |
| FR-08 | Role-Based Access: Students cannot access other students' items or add marks. Unauthorized requests return HTTP 403. | Access Control Design / SDD | `src/middleware/` and `src/routes/` | FR-08 test cases | — |

# 4. Non-Functional Requirements Traceability

| Requirement ID | Requirement Description | Implementation Reference | Verification / Test Reference |
|---|---|---|---|
| NFR-01 | Passwords must be stored using bcrypt hashing and must never be logged or returned by the API. | `src/routes/auth.js`, authentication configuration | Password security tests |
| NFR-02 | All inputs must be validated on the server and SQL queries must use parameterised queries. | `src/routes/`, `db/` | Input validation and SQL security tests |
| NFR-03 | The portfolio page must load in under 2 seconds for up to 5,000 items. | Portfolio routes and database queries | Performance testing |
| NFR-04 | ESLint checks must pass and code coverage must be at least 60%. | `.github/workflows/ci.yml`, `tests/` | GitHub Actions and test coverage results |
| NFR-05 | Application settings must be obtained from configuration files instead of hard-coded values. | `config/app.json`, `config/app.yaml` | Configuration verification |

# 5. User Requirements Traceability

| Requirement ID | User Type | User Requirement | Related Functional Requirements | Design Reference | Test Reference |
|---|---|---|---|---|---|
| UR-01 | Student / Lecturer | Users need to log in and log out securely. | FR-01, FR-02 | Authentication Design | FR-01, FR-02 |
| UR-02 | Student | Students need to create, view and edit their own portfolio items. | FR-03, FR-04, FR-05 | Portfolio Design | FR-03, FR-04, FR-05 |
| UR-03 | Student | Students need to view their own marks and comments. | FR-07 | Assessment Design | FR-07 |
| UR-04 | Lecturer | Lecturers need to view all students' portfolio items with student names. | FR-04 | Portfolio Design | FR-04 |
| UR-05 | Lecturer | Lecturers need to add and edit assessment marks and comments. | FR-06 | Assessment Design | FR-06 |
| UR-06 | Student / Lecturer | Users need access restricted according to their roles. | FR-08 | Access Control Design | FR-08 |

# 6. Change Request Traceability

This section links the Change Requests to the affected requirements and Configuration Items.

| CR ID | Change Description | Related Requirement | Affected Configuration Items | Change Reference |
|---|---|---|---|---|
| CR-001 | Login authentication bug involving special characters in passwords. | FR-01, NFR-01 | EDU-SRC-001, EDU-TST-001 | Login hotfix and regression test |
| CR-002 | PDF report export and QR code generation feature. | New requirement / product enhancement | EDU-SRC-001, EDU-TST-001 | CCB decision and feature PR |
| CR-003 | Performance issue involving N+1 queries and a missing user_id index. | FR-04, NFR-03 | EDU-SRC-001, EDU-DB-001, EDU-TST-001 | Performance improvement PR |
| CR-004 | High-risk enhancement or low-priority request. | No approved requirement | Relevant CI, if applicable | Rejected or deferred CR record |

**Change Control Note:**

Only approved Change Requests are eligible for implementation.

CR-004 is retained in the change records according to its rejection or deferment decision. It is not included as an implemented feature.

# 7. Configuration Item Traceability

| CI ID | Configuration Item | File Location | Related Requirements |
|---|---|---|---|
| EDU-SRS-001 | Software Requirements Specification | `docs/EduTrack_SRS.pdf` | FR-01 to FR-08, NFR-01 to NFR-05, UR-01 to UR-06 |
| EDU-DES-001 | Design Documentation Package | `docs/design/` | FR-01 to FR-08 |
| EDU-DES-002 | System Design Document (SDD) | `docs/EduTrack_SDD_v1.0.docx` | FR-01 to FR-08 |
| EDU-SRC-001 | EduTrack Application Source Code | `src/` | FR-01 to FR-08, NFR-01 to NFR-03 |
| EDU-CFG-001 | Application JSON Configuration | `config/app.json` | NFR-05 |
| EDU-CFG-002 | Application YAML Configuration | `config/app.yaml` | NFR-05 |
| EDU-CFG-003 | GitHub Actions CI Workflow | `.github/workflows/ci.yml` | NFR-04 |
| EDU-TST-001 | Software Test Cases | `tests/` | FR-01 to FR-08, NFR-01 to NFR-04 |
| EDU-DB-001 | Database Scripts | `db/` | FR-03 to FR-07, NFR-02, NFR-03 |
| EDU-DOC-001 | Release Notes | `docs/RELEASE-NOTES.md` | Product baseline and release changes |
| EDU-DOC-002 | Change Log | `docs/CHANGELOG.md` | CR-001 to CR-004 |
| EDU-CM-001 | Configuration Item Register | `docs/CI-REGISTER-updated.md` | All Configuration Items |

# 8. Verification and Testing Traceability

The Software Requirements Specification requires at least 12 test cases covering FR-01 to FR-08.

Each test case must begin with its corresponding requirement ID.

| Test Group | Requirement Covered | Verification Focus |
|---|---|---|
| FR-01 Tests | Login | Valid and invalid login credentials |
| FR-02 Tests | Logout | Session destruction and return to login page |
| FR-03 Tests | Create Portfolio Item | Required title and portfolio item creation |
| FR-04 Tests | View Portfolio List | Student and lecturer portfolio visibility |
| FR-05 Tests | Edit Portfolio Item | Ownership and editing restrictions |
| FR-06 Tests | Add Assessment | Marks and comments saved correctly |
| FR-07 Tests | View Assessment | Students can view their own marks and comments |
| FR-08 Tests | Role-Based Access | Unauthorized access returns HTTP 403 |
| NFR-01 Tests | Password Security | Bcrypt hashing and password protection |
| NFR-02 Tests | Input and SQL Security | Server-side validation and parameterised queries |
| NFR-03 Tests | Performance | Portfolio page loading time |
| NFR-04 Tests | Code Quality | ESLint and minimum 60% code coverage |
| NFR-05 Tests | Configuration | Application settings loaded from configuration files |

Actual test execution results and QA verification evidence are maintained by the QA Lead in the test documentation and GitHub Actions.

# 9. Baseline Traceability

The following baselines establish the configuration history of the EduTrack project.

| Baseline | Tag | Description |
|---|---|---|
| Requirement Baseline | `v1.0.0-req` | Approved Software Requirements Specification |
| Design Baseline | `v1.0.0-des` | Approved System Architecture, ERD, UML Use Case Diagram and SDD |
| Product Baseline | `v1.0.0-prod` | Initial frozen product source code, database scripts, test results and release documentation |
| Updated Product Baseline | `v1.1.0` | Updated product containing approved and verified changes |

# 10. Traceability Maintenance

The Configuration Manager is responsible for maintaining this matrix throughout the project.

Whenever a Change Request is approved and implemented:

1. Identify the affected requirements.
2. Identify the affected design documents and Configuration Items.
3. Record the corresponding source code changes.
4. Link the relevant test cases.
5. Record the Change Request reference.
6. Update the matrix when the change has been reviewed and verified.

Rejected or deferred Change Requests remain recorded for configuration history and are not treated as implemented requirements.

# 11. Document Revision History

| Version | Description | Prepared By |
|---|---|---|
| 1.0 | Initial End-to-End Traceability Matrix | Configuration Manager |
| 1.1 | Updated traceability following approved and verified changes | Configuration Manager |

---

**End of Document**
