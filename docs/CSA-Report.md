# Configuration Status Accounting (CSA) Report
## EduTrack – Student Portfolio & Assessment Management System

**Report Version:** 1.1.0  
**Project:** EduTrack  
**Course:** DEQ3093 – Software Configuration Management  
**Group:** Group 3  
**Prepared by:** Configuration Manager  
**Date:** 16 December 2026

---

## 1. Introduction

This Configuration Status Accounting (CSA) Report presents the configuration management status of the EduTrack project. It records the configuration items, established baselines, change requests, requirements traceability, quality assurance activities, and CI/CD pipeline evidence.

The purpose of this report is to ensure that all configuration items and software changes are properly identified, controlled, monitored, and documented throughout the development process.

## 2. Configuration Management Activities

The project uses GitHub as the central repository to manage source code, project documentation, version control, and change control activities.

The main configuration management activities include:

- Configuration identification and version control.
- Configuration Item (CI) registration.
- Baseline establishment.
- Change Request management.
- Pull Request review and approval.
- Requirements traceability.
- Automated testing and CI/CD pipeline monitoring.

## 3. Configuration Item Status

Configuration Items are recorded in the EduTrack Configuration Item Register. The register contains important project documents, source code, configuration files, database files, and testing materials.

The project applies three configuration library tiers:

| Library Tier | Description |
|---|---|
| Dynamic Library | Stores ongoing development work and changes. |
| Controlled Library | Stores reviewed and approved configuration items. |
| Static Library | Stores established baselines and approved release versions. |

Each Configuration Item is identified using a unique identifier and recorded with its version and repository location.

The Configuration Item Register is maintained to monitor the status and version of each configuration item.

## 4. Baseline Status

The project establishes baselines to control and identify important configuration versions.

| Baseline Tag | Description |
|---|---|
| `v1.0.0-req` | Requirements Baseline |
| `v1.0.0-des` | Design Baseline |
| `v1.0.0-prod` | Initial Product Baseline |
| `v1.1.0` | Updated Product Release |

The three `v1.0.0` tags represent the established requirements, design, and initial product baselines.

The `v1.1.0` release will include approved changes and updated project documentation. The official release tag will be established after all required changes and documentation are merged into the `main` branch.

## 5. Change Request Status Accounting

Four Change Requests were recorded and managed through the project's change control process.

### 5.1 Change Request Summary

| CR ID | Change Request | Decision | Verification |
|---|---|---|---|
| CR-001 | Login fails for passwords containing special characters | Approved | Verified |
| CR-002 | PDF Portfolio Report Export | Approved | Verified |
| CR-003 | Slow portfolio list due to N+1 queries and missing index | Approved | Verified |
| CR-004 | Facial Recognition Login Enhancement | Rejected | Not applicable |

### 5.2 Change Request Statistics

| Measurement | Total | Percentage |
|---|---:|---:|
| Total Change Requests | 4 | 100% |
| Approved | 3 | 75% |
| Rejected | 1 | 25% |
| Deferred | 0 | 0% |
| Verified | 3 | 75% |
| Closed | 4 | 100% |

### 5.3 Change Request Evaluation

**CR-001 – Login Bug Fix**

This change addressed a login issue involving passwords containing special characters. The request was approved, implemented, and verified through testing.

**CR-002 – PDF Portfolio Report Export**

This change introduced the PDF portfolio report export functionality. The request was approved, implemented, and verified through testing.

**CR-003 – Performance Improvement**

This change addressed performance issues in the portfolio list, including N+1 queries and a missing database index. The request was approved, implemented, and verified.

**CR-004 – Facial Recognition Login Enhancement**

This request proposed an additional facial recognition login feature. After evaluation, the request was rejected and was not included in the approved project changes.

## 6. Change Control and Repository Management

GitHub is used to manage and monitor the project's change control activities.

The project applies the following practices:

- GitHub Issues to record and track Change Requests.
- Feature and hotfix branches to separate development activities.
- Pull Requests to submit changes for review.
- Code reviews and approval before merging.
- Automated checks through GitHub Actions.

Approved changes are reviewed before being merged into the development branch. The `main` branch is maintained for the approved release version.

## 7. Requirements Traceability

The Traceability Matrix connects the project's requirements with their related design documents, implementation, testing activities, and Change Requests.

The matrix covers:

- Functional Requirements (FR-01 to FR-08).
- Non-Functional Requirements (NFR-01 to NFR-05).
- User Requirements (UR-01 to UR-06).
- Related Configuration Items.
- Relevant Change Requests.
- Test cases and verification activities.

The Traceability Matrix helps ensure that requirements are connected to their corresponding implementation and testing activities.

## 8. QA Verification

Quality Assurance activities are performed to verify the approved changes.

The QA Lead is responsible for conducting testing and recording verification results for the approved Change Requests.

| Change Request | QA Verification |
|---|---|
| CR-001 | Login functionality verified |
| CR-002 | PDF export functionality verified |
| CR-003 | Performance improvement verified |

The QA verification evidence is maintained to demonstrate that the approved changes have undergone testing.

Supporting evidence includes the QA test results and verification records for the approved Change Requests.

## 9. CI/CD Pipeline Evidence

GitHub Actions is used to automate software quality checks through the Continuous Integration (CI) workflow.

The pipeline includes the following jobs:

| Job | Purpose |
|---|---|
| ESLint | Checks JavaScript code quality and coding issues. |
| Jest | Executes automated tests to verify application functionality. |

The CI/CD Pipeline Evidence has been prepared by the QA Lead. It documents the workflow execution and automated testing activities performed for the EduTrack project.

The following evidence is included:

1. GitHub Actions successful workflow run.
2. Workflow job details showing ESLint and Jest execution.

The collected evidence demonstrates the CI/CD workflow execution and software testing activities performed for the EduTrack v1.1.0 release.

## 10. Merge Conflict Resolution

Merge conflict resolution is part of the project's configuration control activities.

When changes from different branches conflict, the affected files must be reviewed and the conflicting changes resolved before merging.

Evidence of merge conflict resolution should include:

- Screenshot showing the actual merge conflict.
- Screenshot showing the conflict resolution.
- Screenshot confirming the successful merge after resolution.

These records demonstrate the team's ability to manage conflicting changes during collaborative development.

## 11. Configuration Status Summary

| Configuration Activity | Status |
|---|---|
| Centralised GitHub Repository | Established |
| Configuration Library Tiers | Established |
| Configuration Item Register | Maintained |
| Requirements Baseline | Established |
| Design Baseline | Established |
| Initial Product Baseline | Established |
| Change Request Tracking | Completed |
| Change Request Evaluation | Completed |
| Approved Change Verification | Completed |
| Requirements Traceability Matrix | Prepared |
| CI/CD Pipeline | Configured |
| CI/CD Pipeline Evidence | Prepared |
| QA Verification Evidence | Prepared |
| Merge Conflict Resolution Evidence | To be included after confirmation |
| CSA Report v1.1.0 | Prepared |
| Official v1.1.0 Release Tag | To be established |

## 12. Conclusion

The configuration management activities for EduTrack provide a structured approach to identifying, controlling, and tracking project configuration items and software changes.

A total of four Change Requests were recorded. Three requests were approved, implemented, and verified, while one request was rejected following evaluation.

The Configuration Item Register, baseline tags, Traceability Matrix, QA verification records, and CI/CD pipeline evidence support the project's configuration management activities.

This report consolidates the configuration status of the EduTrack project in preparation for the v1.1.0 release. The final release will be confirmed after all required documentation and approved changes have been merged into the `main` branch and the official release tag has been established.

## 13. Revision History

| Version | Date | Description |
|---|---|---|
| 1.0 | Initial baseline | Initial configuration records |
| 1.1.0 | 16 December 2026 | Updated configuration status, Change Request statistics, traceability, QA verification, and CI/CD evidence |
