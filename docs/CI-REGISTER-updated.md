
# EduTrack Configuration Item Register

**Project:** EduTrack – Student Portfolio & Assessment Management System  
**Document ID:** EDU-CM-001  
**Document Version:** 1.1.0  
**Prepared By:** Configuration Manager  
**Product Baseline:** v1.1.0  
**Repository:** DEQ3093-Group3-EduTrack-SCM

---

## 1. Introduction

This Configuration Item Register identifies and records the Configuration Items (CIs) of the EduTrack project.

It provides information about each CI, including its unique identification, category, file location, version, and baseline reference.

The register is maintained by the Configuration Manager to ensure that all configuration items are properly identified, controlled, and traceable throughout the project lifecycle.

## 2. Configuration Item Register

| CI ID | Configuration Item | Category | File Location | Version | Status | Baseline |
|---|---|---|---|---|---|---|
| EDU-SRS-001 | Software Requirements Specification (SRS) | Requirement | `docs/EduTrack_SRS.pdf` | 1.0 | Baselined | v1.0.0-req |
| EDU-DES-001 | Design Documentation Package | Design | `docs/design/` | 1.0 | Baselined | v1.0.0-des |
| EDU-DES-002 | System Design Document (SDD) | Design | `docs/EduTrack_SDD.pdf` | 1.0 | Baselined | v1.0.0-des |
| EDU-SRC-001 | EduTrack Application Source Code | Source Code | `src/` | 1.1.0 | Baselined | v1.1.0 |
| EDU-CFG-001 | Application JSON Configuration | Configuration | `config/app.json` | 1.0 | Baselined | v1.0.0-prod |
| EDU-CFG-002 | Application YAML Configuration | Configuration | `config/app.yaml` | 1.0 | Baselined | v1.0.0-prod |
| EDU-CFG-003 | GitHub Actions CI Workflow | CI Pipeline | `.github/workflows/ci.yml` | 1.0 | Baselined | v1.0.0-prod |
| EDU-TST-001 | Software Test Cases | Testing | `docs/test-cases.md` and `tests/` | 1.1.0 | Baselined | v1.1.0 |
| EDU-DB-001 | Database Scripts | Database | `db/` | 1.0 | Baselined | v1.0.0-prod |
| EDU-DOC-001 | Release Notes | Documentation | `docs/RELEASE-NOTES.md` | 1.1.0 | Baselined | v1.1.0 |
| EDU-DOC-002 | Change Log | Documentation | `docs/CHANGELOG.md` | 1.1.0 | Baselined | v1.1.0 |
| EDU-DOC-003 | Known Issues Document | Documentation | `docs/known-issues.md` | 1.1.0 | Baselined | v1.1.0 |
| EDU-CM-001 | Configuration Item Register | Configuration Management | `docs/CI-REGISTER-updated.md` | 1.1.0 | Baselined | v1.1.0 |

## 3. Baseline Identification

The EduTrack project establishes the following configuration baselines:

| Baseline | Tag | Description |
|---|---|---|
| Requirement Baseline | `v1.0.0-req` | Approved Software Requirements Specification |
| Design Baseline | `v1.0.0-des` | Approved System Design Document and design documentation |
| Product Baseline | `v1.0.0-prod` | Initial EduTrack product source code and supporting documentation |
| Updated Product Baseline | `v1.1.0` | Product version containing approved and verified changes |

## 4. Change Control and Version Management

All modifications to established Configuration Items must follow the formal Change Control Process.

The following Change Requests are recorded:

| CR ID | Description | Related CI | Change Decision |
|---|---|---|---|
| CR-001 | Login bug involving special characters | EDU-SRC-001, EDU-TST-001 | As recorded in the approved CR |
| CR-002 | PDF export and QR feature | EDU-SRC-001, EDU-TST-001 | As recorded in the CCB decision |
| CR-003 | Performance issue | EDU-SRC-001, EDU-DB-001, EDU-TST-001 | As recorded in the PM approval |
| CR-004 | Enhancement request | Relevant CI, if applicable | Rejected or deferred; not implemented |

Only approved changes that have been implemented and verified are included in the updated product baseline.

## 5. Configuration Manager Responsibilities

The Configuration Manager is responsible for:

- Identifying and assigning unique IDs to Configuration Items.
- Maintaining and updating the Configuration Item Register.
- Monitoring Configuration Item versions and statuses.
- Ensuring changes are reviewed and approved before merging.
- Maintaining baseline tags in the GitHub repository.
- Ensuring Configuration Items remain traceable throughout the project.
- Recording approved changes in the appropriate documentation.

## 6. Revision History

| Version | Description | Prepared By |
|---|---|---|
| 1.0 | Initial Configuration Item Register | Configuration Manager |
| 1.1.0 | Updated CI versions and baseline references following approved changes | Configuration Manager |

---

**End of Document**
