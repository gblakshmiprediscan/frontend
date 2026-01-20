# ✅ PrediTrain Prototype - Functional Requirements
## Complete FR Specifications

**Version:** 1.0 | **Document:** 07 of 10

---

## FR Categories

| Category | Count | Priority |
|----------|-------|----------|
| Authentication | 6 | Critical |
| Patient Management | 8 | Critical |
| Discharge Workflow | 10 | Critical |
| Prescription Workflow | 9 | Critical |
| CDS Engine | 6 | Critical |
| Audit & Compliance | 5 | Critical |

---

## 1️⃣ Authentication Requirements

| ID | Requirement | Priority | Sprint |
|----|-------------|----------|--------|
| FR-AUTH-01 | System shall authenticate users via email/password | 🔴 Critical | 1 |
| FR-AUTH-02 | System shall support TOTP-based MFA (Google Authenticator) | 🔴 Critical | 1 |
| FR-AUTH-03 | System shall issue JWT tokens with 1-hour expiry | 🔴 Critical | 1 |
| FR-AUTH-04 | System shall support token refresh via refresh tokens | 🟡 High | 1 |
| FR-AUTH-05 | System shall lock account after 5 failed login attempts | 🟡 High | 1 |
| FR-AUTH-06 | System shall log all authentication events to audit log | 🔴 Critical | 1 |

---

## 2️⃣ Patient Management Requirements

| ID | Requirement | Priority | Sprint |
|----|-------------|----------|--------|
| FR-PAT-01 | System shall display paginated list of patients | 🔴 Critical | 2 |
| FR-PAT-02 | System shall search patients by name, MRN | 🔴 Critical | 2 |
| FR-PAT-03 | System shall display patient demographics | 🔴 Critical | 2 |
| FR-PAT-04 | System shall display current encounter with status | 🔴 Critical | 2 |
| FR-PAT-05 | System shall display active medications list | 🔴 Critical | 2 |
| FR-PAT-06 | System shall display all allergies with severity | 🔴 Critical | 2 |
| FR-PAT-07 | System shall display recent lab results | 🟡 High | 2 |
| FR-PAT-08 | System shall display active diagnoses (ICD-10) | 🔴 Critical | 2 |

---

## 3️⃣ Discharge Workflow Requirements

| ID | Requirement | Priority | Sprint |
|----|-------------|----------|--------|
| FR-DC-01 | System shall initiate discharge workflow on physician action | 🔴 Critical | 4 |
| FR-DC-02 | System shall aggregate patient data from all sources in <30 seconds | 🔴 Critical | 4 |
| FR-DC-03 | System shall de-identify all 18 HIPAA PHI types before AI processing | 🔴 Critical | 3 |
| FR-DC-04 | System shall generate discharge summary using AI in <60 seconds | 🔴 Critical | 4 |
| FR-DC-05 | System shall re-identify AI output with original patient data | 🔴 Critical | 4 |
| FR-DC-06 | System shall display AI-generated summary for physician review | 🔴 Critical | 4 |
| FR-DC-07 | System shall allow physician to edit any section of summary | 🔴 Critical | 4 |
| FR-DC-08 | System shall require electronic signature for approval | 🔴 Critical | 4 |
| FR-DC-09 | System shall generate patient-friendly PDF on sign-off | 🟡 High | 5 |
| FR-DC-10 | System shall log discharge completion to audit log | 🔴 Critical | 4 |

**Acceptance Criteria for FR-DC-01 through FR-DC-10:**
- Total workflow time from initiation to signature < 10 minutes
- AI confidence score displayed on summary
- Zero PHI in any AI request/response logs

---

## 4️⃣ Prescription Workflow Requirements

| ID | Requirement | Priority | Sprint |
|----|-------------|----------|--------|
| FR-RX-01 | System shall collect clinical context for prescription suggestions | 🔴 Critical | 5 |
| FR-RX-02 | System shall de-identify clinical context before AI processing | 🔴 Critical | 5 |
| FR-RX-03 | System shall generate 2-3 medication suggestions with rationale | 🔴 Critical | 5 |
| FR-RX-04 | System shall display confidence score for each suggestion | 🔴 Critical | 5 |
| FR-RX-05 | System shall display evidence grade (A/B/C) for each suggestion | 🟡 High | 5 |
| FR-RX-06 | System shall automatically run CDS checks on all suggestions | 🔴 Critical | 6 |
| FR-RX-07 | System shall require physician attestation before prescribing | 🔴 Critical | 6 |
| FR-RX-08 | System shall create prescription record on approval | 🔴 Critical | 6 |
| FR-RX-09 | System shall log prescription creation to audit log | 🔴 Critical | 6 |

---

## 5️⃣ CDS Engine Requirements

| ID | Requirement | Priority | Sprint |
|----|-------------|----------|--------|
| FR-CDS-01 | System shall check for drug-drug interactions | 🔴 Critical | 6 |
| FR-CDS-02 | System shall check for allergy cross-reactivity | 🔴 Critical | 6 |
| FR-CDS-03 | System shall check for renal dosing adjustments based on eGFR | 🔴 Critical | 6 |
| FR-CDS-04 | System shall check for duplicate therapy | 🟡 High | 6 |
| FR-CDS-05 | System shall display alert severity (severe/moderate/mild) | 🔴 Critical | 6 |
| FR-CDS-06 | System shall block prescriptions with severe interactions | 🔴 Critical | 6 |

---

## 6️⃣ Audit & Compliance Requirements

| ID | Requirement | Priority | Sprint |
|----|-------------|----------|--------|
| FR-AUD-01 | System shall log all PHI access events | 🔴 Critical | 1 |
| FR-AUD-02 | System shall log all prescription events | 🔴 Critical | 6 |
| FR-AUD-03 | System shall log all discharge events | 🔴 Critical | 4 |
| FR-AUD-04 | System shall capture user, timestamp, IP, action for all logs | 🔴 Critical | 1 |
| FR-AUD-05 | System shall retain audit logs for minimum 6 years | 🟡 High | 7 |

---

## 7️⃣ User Interface Requirements

| ID | Requirement | Priority | Sprint |
|----|-------------|----------|--------|
| FR-UI-01 | UI shall display patient banner on all clinical pages | 🔴 Critical | 2 |
| FR-UI-02 | UI shall display logout/session timer in header | 🟡 High | 1 |
| FR-UI-03 | UI shall be responsive (desktop and tablet) | 🟡 High | 2 |
| FR-UI-04 | UI shall display loading states for async operations | 🟡 High | 2 |
| FR-UI-05 | UI shall display error messages in user-friendly format | 🟡 High | 2 |

---

**Next:** [08_nonfunctional_requirements.md](./08_nonfunctional_requirements.md)
