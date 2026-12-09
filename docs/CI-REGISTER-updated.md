
# EduTrack Configuration Item Register (CI Register)

**Project:** EduTrack – Student Portfolio & Assessment Management System  
**Document ID:** EDU-CM-REG-001  
**Document Version:** 1.0  
**Prepared By:** Configuration Manager  

---

## 1. Introduction

This Configuration Item Register identifies and records the Configuration Items (CIs) of the EduTrack Student Portfolio & Assessment Management System.

Each Configuration Item is assigned a unique identifier to support configuration identification, version control, traceability, and baseline management throughout the software development lifecycle.

## 2. Configuration Item Register

The following table lists the identified Configuration Items for the EduTrack project.

| CI ID | Configuration Item | Category | File Location | Version | Status |
|---|---|---|---|---|---|
| EDU-SRS-001 | Software Requirements Specification (SRS) | Requirement | `docs/EduTrack_SRS.pdf` | 1.0 | Available |
| EDU-SRS-002 | SRS Reference Document | Requirement | `docs/SRS.md` | 1.0 | Available |
| EDU-DES-001 | Design Documentation Package | Design | `docs/design/` | 1.0 | Available |
| EDU-DES-002 | System Design Document (SDD) | Design | `docs/EduTrack_SDD_v1.0.docx` | 1.0 | Available |
| EDU-SRC-001 | EduTrack Application Source Code | Source Code | `src/` | 1.0 | To Verify |
| EDU-CFG-001 | Application JSON Configuration | Configuration | `config/app.json` | 1.0 | To Verify |
| EDU-CFG-002 | Application YAML Configuration | Configuration | `config/app.yaml` | 1.0 | To Verify |
| EDU-CFG-003 | GitHub Actions CI Workflow | CI Pipeline | `.github/workflows/ci.yml` | 1.0 | To Verify |
| EDU-TST-001 | Software Test Cases | Testing | `docs/test-cases.md` | 1.0 | Available |
| EDU-DOC-001 | Release Notes | Documentation | `docs/RELEASE-NOTES.md` | 1.0 | Available |
| EDU-DOC-002 | Change Log | Documentation | `docs/CHANGELOG.md` | 1.0 | Available |
| EDU-DOC-003 | Known Issues Document | Documentation | `docs/known-issues.md` | 1.0 | Available |
| EDU-DB-001 | Database Scripts | Database | `db/` | 1.0 | To Verify |
| EDU-CM-001 | Configuration Item Register | Configuration Management | `docs/CI-REGISTER-UPDATED.md` | 1.0 | Draft |

---

## 3. Baseline Identification

Three baselines are established to control the development and release of the EduTrack system.

| Baseline ID | Baseline Tag | Description |
|---|---|---|
| BL-01 | `v1.0.0-req` | Requirement Baseline |
| BL-02 | `v1.0.0-des` | Design Baseline |
| BL-03 | `v1.0.0-prod` | Product Baseline |

Each baseline represents an approved and controlled set of Configuration Items at a specific stage of the project.

## 4. Configuration Item Versioning

Each Configuration Item is assigned a unique CI ID and version number.

The version number is updated when an approved change affects the corresponding Configuration Item.

All modifications must follow the established Change Control Process and be recorded through GitHub commits and Pull Requests.

## 5. Configuration Management Responsibilities

The Configuration Manager is responsible for:

- Identifying and assigning unique IDs to Configuration Items.
- Maintaining and updating the CI Register.
- Monitoring Configuration Item versions and statuses.
- Ensuring changes are reviewed and approved before merging.
- Maintaining baseline tags in the GitHub repository.
- Ensuring Configuration Items remain traceable throughout the project.

## 6. Revision History

| Version | Date | Description | Prepared By |
|---|---|---|---|
| 1.0 | 09/12/2026 | Initial Configuration Item Register | Configuration Manager |

---

**End of Document**
