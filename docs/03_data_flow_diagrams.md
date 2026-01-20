# 🔄 PrediTrain Prototype - Data Flow Diagrams
## End-to-End Data Flows for All Workflows

**Version:** 1.0 | **Document:** 03 of 10

---

## 1️⃣ Privacy-Preserving AI Pattern (Core Concept)

```
┌────────────────────────────────────────────────────────────────────────────────────┐
│                  PRIVACY-FIRST AI DATA FLOW (Used in All AI Operations)            │
├────────────────────────────────────────────────────────────────────────────────────┤
│                                                                                     │
│   1. COLLECT                2. DE-IDENTIFY              3. AI PROCESS              │
│   ┌─────────────┐          ┌─────────────┐             ┌─────────────┐             │
│   │ Raw Patient │          │ Remove PHI  │             │ LLM Process │             │
│   │    Data     │ ───────▶ │ (18 types)  │ ──────────▶│ (GPT-4)     │             │
│   │ WITH PHI    │          │             │             │ NO PHI      │             │
│   └─────────────┘          └─────────────┘             └─────────────┘             │
│                                   │                           │                     │
│                                   │                           │                     │
│                                   ▼                           ▼                     │
│                            ┌─────────────┐             ┌─────────────┐             │
│                            │Store Mapping│             │ AI Output   │             │
│                            │(MongoDB)    │             │ (De-ID'd)   │             │
│                            │Token→PHI    │             │             │             │
│                            └─────────────┘             └──────┬──────┘             │
│                                   │                           │                     │
│                                   │      4. RE-IDENTIFY       │                     │
│                                   │    ┌─────────────┐       │                     │
│                                   └───▶│ Merge PHI   │◀──────┘                     │
│                                        │ back into   │                              │
│                                        │ AI output   │                              │
│                                        └──────┬──────┘                              │
│                                               │                                     │
│                                               ▼                                     │
│                                  5. HUMAN REVIEW & SIGN                             │
│                                  ┌─────────────────────┐                            │
│                                  │ Physician reviews   │                            │
│                                  │ edits, approves     │                            │
│                                  │ and signs document  │                            │
│                                  └─────────────────────┘                            │
│                                                                                     │
│   🔒 GUARANTEE: PHI NEVER REACHES AI MODEL                                         │
│                                                                                     │
└────────────────────────────────────────────────────────────────────────────────────┘
```

---

## 2️⃣ Rapid Discharge Workflow - Complete Flow

```
┌────────────────────────────────────────────────────────────────────────────────────┐
│                    RAPID DISCHARGE DATA FLOW (<10 MINUTES)                          │
├────────────────────────────────────────────────────────────────────────────────────┤
│                                                                                     │
│   [PHYSICIAN CLICKS "GENERATE DISCHARGE"]                                           │
│                      │                                                              │
│   STEP 1: INITIATE   ▼  (< 1 sec)                                                  │
│   ┌────────────────────────────────────────────────────────────────────────────┐   │
│   │  Frontend                        Backend                                    │   │
│   │  POST /api/v1/discharge/initiate ─────▶ DischargeService.initiate()       │   │
│   │  {patientId: "123", encounterId: "E1", physicianId: "DR1"}                 │   │
│   │  ◀───────────────────────────────────── {workflowId: "WF-001"}             │   │
│   └────────────────────────────────────────────────────────────────────────────┘   │
│                      │                                                              │
│   STEP 2: AGGREGATE  ▼  (< 3 sec)                                                  │
│   ┌────────────────────────────────────────────────────────────────────────────┐   │
│   │                                                                             │   │
│   │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐      │   │
│   │  │ Patient  │  │Encounters│  │Diagnoses │  │Medications│ │ Labs     │      │   │
│   │  │ Table    │  │ Table    │  │ Table    │  │ Table     │ │ Table    │      │   │
│   │  └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬──────┘ └────┬─────┘      │   │
│   │       └─────────────┴─────────────┴─────────────┴─────────────┘            │   │
│   │                                   │                                         │   │
│   │                                   ▼                                         │   │
│   │                     ┌────────────────────────────┐                         │   │
│   │                     │   Aggregated Patient Data   │                         │   │
│   │                     │   - Name: John Smith        │                         │   │
│   │                     │   - DOB: 1968-01-15         │                         │   │
│   │                     │   - MRN: 12345              │                         │   │
│   │                     │   - Diagnoses: I21.0, I10   │                         │   │
│   │                     │   - Meds: [8 medications]   │                         │   │
│   │                     │   - Labs: [15 results]      │                         │   │
│   │                     └────────────────────────────┘                         │   │
│   └────────────────────────────────────────────────────────────────────────────┘   │
│                      │                                                              │
│   STEP 3: DE-ID      ▼  (< 2 sec)                                                  │
│   ┌────────────────────────────────────────────────────────────────────────────┐   │
│   │                                                                             │   │
│   │  INPUT:                              OUTPUT:                                │   │
│   │  "John Smith, DOB 1968-01-15"   ──▶  "[PATIENT], 58 y/o male"              │   │
│   │  "MRN: 12345"                   ──▶  [REMOVED]                              │   │
│   │  "Admitted 2026-01-03"          ──▶  "Admitted Day 1"                       │   │
│   │  "Dr. Sarah Johnson"            ──▶  "Attending physician"                  │   │
│   │                                                                             │   │
│   │  De-ID Token: DEID-abc123                                                   │   │
│   │  Mapping stored in MongoDB (encrypted, 2-hour TTL)                          │   │
│   └────────────────────────────────────────────────────────────────────────────┘   │
│                      │                                                              │
│   STEP 4: AI GEN     ▼  (< 60 sec)                                                 │
│   ┌────────────────────────────────────────────────────────────────────────────┐   │
│   │                                                                             │   │
│   │  DE-IDENTIFIED PROMPT → GPT-4 / Ollama                                      │   │
│   │  ┌──────────────────────────────────────────────────────────────────┐      │   │
│   │  │ "Generate a discharge summary for this 58 y/o male with:         │      │   │
│   │  │  - Primary: STEMI (I21.0)                                        │      │   │
│   │  │  - Secondary: HTN (I10), DM (E11.9)                              │      │   │
│   │  │  - Procedures: PCI with DES to LAD                               │      │   │
│   │  │  - Hospital course: admitted Day 1, PCI Day 1, stable...         │      │   │
│   │  │                                                                   │      │   │
│   │  │  ⛔ NO PATIENT NAME, DOB, MRN, OR DATES"                          │      │   │
│   │  └──────────────────────────────────────────────────────────────────┘      │   │
│   │                                   │                                         │   │
│   │                                   ▼                                         │   │
│   │  AI OUTPUT (de-identified):                                                 │   │
│   │  ┌──────────────────────────────────────────────────────────────────┐      │   │
│   │  │ HOSPITAL COURSE:                                                  │      │   │
│   │  │ [PATIENT] is a 58-year-old male admitted with acute chest pain   │      │   │
│   │  │ and ST-elevation in leads V1-V4...                               │      │   │
│   │  │                                                                   │      │   │
│   │  │ DISCHARGE MEDICATIONS:                                            │      │   │
│   │  │ 1. Aspirin 81mg daily                                            │      │   │
│   │  │ 2. Clopidogrel 75mg daily (NEW - continue 12 months)             │      │   │
│   │  │ ...                                                               │      │   │
│   │  └──────────────────────────────────────────────────────────────────┘      │   │
│   └────────────────────────────────────────────────────────────────────────────┘   │
│                      │                                                              │
│   STEP 5: RE-ID      ▼  (< 1 sec)                                                  │
│   ┌────────────────────────────────────────────────────────────────────────────┐   │
│   │                                                                             │   │
│   │  "[PATIENT]"                    ──▶  "John Smith"                           │   │
│   │  "58-year-old male"             ──▶  "58-year-old male (DOB: 1/15/1968)"   │   │
│   │  "Day 1"                        ──▶  "January 3, 2026"                      │   │
│   │                                                                             │   │
│   │  + Add patient header with MRN, admit/discharge dates                       │   │
│   └────────────────────────────────────────────────────────────────────────────┘   │
│                      │                                                              │
│   STEP 6: REVIEW     ▼  (5-8 min physician time)                                   │
│   ┌────────────────────────────────────────────────────────────────────────────┐   │
│   │                                                                             │   │
│   │  ┌────────────────────────────────────────────────────────────────────┐    │   │
│   │  │     DISCHARGE SUMMARY REVIEW                        [Edit] [Sign]  │    │   │
│   │  │  ─────────────────────────────────────────────────────────────────│    │   │
│   │  │  Patient: John Smith    MRN: 12345    DOB: 01/15/1968            │    │   │
│   │  │  Admit: 01/03/2026      Discharge: 01/06/2026                    │    │   │
│   │  │  ─────────────────────────────────────────────────────────────────│    │   │
│   │  │  HOSPITAL COURSE:                                                 │    │   │
│   │  │  John Smith is a 58-year-old male admitted with acute...          │    │   │
│   │  │                                                                    │    │   │
│   │  │  AI Confidence: 94%    ✅ All sections complete                   │    │   │
│   │  └────────────────────────────────────────────────────────────────────┘    │   │
│   │                                                                             │   │
│   └────────────────────────────────────────────────────────────────────────────┘   │
│                      │                                                              │
│   STEP 7: FINALIZE   ▼  (< 5 sec)                                                  │
│   ┌────────────────────────────────────────────────────────────────────────────┐   │
│   │                                                                             │   │
│   │  [Physician clicks SIGN]                                                    │   │
│   │                                                                             │   │
│   │  Actions:                                                                   │   │
│   │  ✓ Save to MongoDB (discharge_documents collection)                        │   │
│   │  ✓ Log to audit_logs table (PostgreSQL)                                    │   │
│   │  ✓ Generate patient PDF                                                     │   │
│   │  ✓ [Future: Sync to EHR, transmit to HIE]                                  │   │
│   │                                                                             │   │
│   └────────────────────────────────────────────────────────────────────────────┘   │
│                                                                                     │
│   TOTAL TIME: < 10 MINUTES                                                         │
└────────────────────────────────────────────────────────────────────────────────────┘
```

---

## 3️⃣ AI Prescription Suggestion - Complete Flow

```
┌────────────────────────────────────────────────────────────────────────────────────┐
│                    AI PRESCRIPTION SUGGESTION DATA FLOW                             │
├────────────────────────────────────────────────────────────────────────────────────┤
│                                                                                     │
│   [PHYSICIAN OPENS PRESCRIPTION MODULE FOR "HTN CONTROL"]                           │
│                      │                                                              │
│   STEP 1: CONTEXT    ▼  (< 2 sec)                                                  │
│   ┌────────────────────────────────────────────────────────────────────────────┐   │
│   │  Collect Clinical Context from Database:                                    │   │
│   │                                                                             │   │
│   │  Patient: John Smith (hidden from AI)                                       │   │
│   │  ├─ Diagnoses: I10 (HTN), E11.9 (DM), N18.3 (CKD Stage 3)                  │   │
│   │  ├─ Current Meds: Metformin 1000mg BID, Lisinopril 10mg daily              │   │
│   │  ├─ Allergies: Sulfa drugs (rash)                                          │   │
│   │  ├─ Labs: eGFR 45, A1C 7.8%, K+ 4.2                                        │   │
│   │  └─ Weight: 82kg, Age: 58                                                   │   │
│   └────────────────────────────────────────────────────────────────────────────┘   │
│                      │                                                              │
│   STEP 2: DE-ID      ▼  (< 1 sec)                                                  │
│   ┌────────────────────────────────────────────────────────────────────────────┐   │
│   │  De-identified Clinical Prompt:                                             │   │
│   │  ┌──────────────────────────────────────────────────────────────────┐      │   │
│   │  │ "58-year-old, 82kg patient requires medication for HTN control.   │      │   │
│   │  │  Target BP: <130/80 mmHg                                          │      │   │
│   │  │                                                                    │      │   │
│   │  │  Diagnoses: Essential HTN (I10), Type 2 DM (E11.9), CKD III       │      │   │
│   │  │  Current meds: Metformin 1000mg BID, Lisinopril 10mg daily        │      │   │
│   │  │  Allergies: Sulfa drugs                                           │      │   │
│   │  │  Labs: eGFR 45, K+ 4.2                                            │      │   │
│   │  │                                                                    │      │   │
│   │  │  Suggest 2-3 appropriate antihypertensive medications with        │      │   │
│   │  │  dosing, rationale, and evidence grade."                          │      │   │
│   │  └──────────────────────────────────────────────────────────────────┘      │   │
│   └────────────────────────────────────────────────────────────────────────────┘   │
│                      │                                                              │
│   STEP 3: AI SUGGEST ▼  (< 30 sec)                                                 │
│   ┌────────────────────────────────────────────────────────────────────────────┐   │
│   │  GPT-4 Response (Enhanced with RAG):                                        │   │
│   │                                                                             │   │
│   │  OPTION 1: Amlodipine 5mg daily                                            │   │
│   │  ├─ Confidence: 92%                                                         │   │
│   │  ├─ Evidence: Grade A (JNC 8)                                              │   │
│   │  ├─ Rationale: First-line add-on to ACEi, preferred in CKD                 │   │
│   │  └─ No renal adjustment needed                                              │   │
│   │                                                                             │   │
│   │  OPTION 2: Chlorthalidone 12.5mg daily                                     │   │
│   │  ├─ Confidence: 78%                                                         │   │
│   │  ├─ Evidence: Grade A (ALLHAT)                                             │   │
│   │  ├─ Rationale: Superior CV outcomes vs HCTZ                                │   │
│   │  └─ ⚠️ Less effective when eGFR < 50                                       │   │
│   └────────────────────────────────────────────────────────────────────────────┘   │
│                      │                                                              │
│   STEP 4: CDS CHECK  ▼  (< 3 sec)                                                  │
│   ┌────────────────────────────────────────────────────────────────────────────┐   │
│   │  For Selected: Amlodipine 5mg                                               │   │
│   │                                                                             │   │
│   │  ✅ Drug-Drug Interaction: PASS                                             │   │
│   │     Amlodipine + Lisinopril → Synergistic (beneficial)                      │   │
│   │     Amlodipine + Metformin → No interaction                                 │   │
│   │                                                                             │   │
│   │  ✅ Allergy Check: PASS                                                      │   │
│   │     Amlodipine → No sulfa relation                                          │   │
│   │                                                                             │   │
│   │  ✅ Renal Dosing: PASS                                                       │   │
│   │     eGFR 45 → No adjustment required for Amlodipine                         │   │
│   │                                                                             │   │
│   │  ✅ Duplicate Therapy: PASS                                                  │   │
│   │     Not currently on CCB                                                    │   │
│   │                                                                             │   │
│   │  OVERALL: ✅ ALL CDS CHECKS PASSED                                           │   │
│   └────────────────────────────────────────────────────────────────────────────┘   │
│                      │                                                              │
│   STEP 5: DISPLAY    ▼                                                             │
│   ┌────────────────────────────────────────────────────────────────────────────┐   │
│   │  ┌────────────────────────────────────────────────────────────────────┐    │   │
│   │  │     🤖 AI PRESCRIPTION ASSISTANT                                    │    │   │
│   │  │  ─────────────────────────────────────────────────────────────────│    │   │
│   │  │  Patient: John Smith    MRN: 12345                                │    │   │
│   │  │  Goal: Blood Pressure Control (<130/80)                           │    │   │
│   │  │  ─────────────────────────────────────────────────────────────────│    │   │
│   │  │                                                                    │    │   │
│   │  │  ⭐ RECOMMENDED: Amlodipine 5mg once daily                        │    │   │
│   │  │     Confidence: 92%  |  Evidence: Grade A                         │    │   │
│   │  │     Rationale: First-line add-on to ACEi for HTN in CKD...        │    │   │
│   │  │                                      [Select]  [View Alternatives]│    │   │
│   │  │  ─────────────────────────────────────────────────────────────────│    │   │
│   │  │  ✅ All CDS checks passed                                         │    │   │
│   │  │  ─────────────────────────────────────────────────────────────────│    │   │
│   │  │  ☑️ I have reviewed and take clinical responsibility              │    │   │
│   │  │                                                                    │    │   │
│   │  │  [PRESCRIBE]                                          [CANCEL]    │    │   │
│   │  └────────────────────────────────────────────────────────────────────┘    │   │
│   └────────────────────────────────────────────────────────────────────────────┘   │
│                      │                                                              │
│   STEP 6: PRESCRIBE  ▼  (< 2 sec)                                                  │
│   ┌────────────────────────────────────────────────────────────────────────────┐   │
│   │  [Physician checks attestation and clicks PRESCRIBE]                        │   │
│   │                                                                             │   │
│   │  Actions:                                                                   │   │
│   │  ✓ Create prescription record in PostgreSQL                                │   │
│   │  ✓ Log to audit_logs (prescription created, AI-assisted)                   │   │
│   │  ✓ Add to patient's active medications                                     │   │
│   │  ✓ [Future: Transmit to pharmacy via NCPDP]                                │   │
│   └────────────────────────────────────────────────────────────────────────────┘   │
│                                                                                     │
└────────────────────────────────────────────────────────────────────────────────────┘
```

---

## 4️⃣ Authentication Flow

```
┌────────────────────────────────────────────────────────────────────────────────────┐
│                         AUTHENTICATION DATA FLOW                                    │
├────────────────────────────────────────────────────────────────────────────────────┤
│                                                                                     │
│   ┌──────────────┐  1. Login Request    ┌──────────────┐                           │
│   │   Frontend   │ ──────────────────▶ │   Backend    │                           │
│   │   LoginPage  │  {email, password}   │ /auth/login  │                           │
│   └──────────────┘                      └──────┬───────┘                           │
│                                                │                                    │
│                                                ▼                                    │
│                                    ┌────────────────────┐                          │
│                                    │ PostgreSQL users   │                          │
│                                    │ Validate password  │                          │
│                                    └────────────────────┘                          │
│                                                │                                    │
│   ┌──────────────┐  2. MFA Challenge   ┌──────┴───────┐                           │
│   │   Frontend   │ ◀────────────────── │   Backend    │                           │
│   │   MFAPage    │  {mfaRequired: true}│              │                           │
│   └──────────────┘                     └──────────────┘                           │
│          │                                                                         │
│          │ 3. User enters TOTP code                                               │
│          ▼                                                                         │
│   ┌──────────────┐  4. Verify MFA      ┌──────────────┐                           │
│   │   Frontend   │ ──────────────────▶ │   Backend    │                           │
│   │   MFAPage    │  {code: "123456"}   │/auth/mfa     │                           │
│   └──────────────┘                     └──────┬───────┘                           │
│                                               │                                    │
│                                               ▼                                    │
│                                   ┌────────────────────┐                          │
│                                   │ Validate TOTP code │                          │
│                                   │ (pyotp library)    │                          │
│                                   └────────────────────┘                          │
│                                               │                                    │
│   ┌──────────────┐  5. JWT Tokens      ┌──────┴───────┐                           │
│   │   Frontend   │ ◀────────────────── │   Backend    │                           │
│   │   Store JWT  │  {accessToken,      │              │                           │
│   │   in memory  │   refreshToken,     └──────────────┘                           │
│   └──────────────┘   user: {...}}                                                 │
│          │                                    │                                    │
│          │                                    ▼                                    │
│          │                        ┌────────────────────┐                          │
│          │                        │  Redis: Store      │                          │
│          │                        │  session data      │                          │
│          │                        │  {userId, roles}   │                          │
│          │                        └────────────────────┘                          │
│          │                                                                         │
│          │ 6. Subsequent API calls                                                │
│          ▼                                                                         │
│   ┌──────────────┐  Authorization: Bearer <JWT>                                   │
│   │   Frontend   │ ──────────────────▶ All Protected APIs                         │
│   │   API calls  │                                                                 │
│   └──────────────┘                                                                 │
│                                                                                     │
└────────────────────────────────────────────────────────────────────────────────────┘
```

---

**Next:** [04_module_specifications.md](./04_module_specifications.md)
