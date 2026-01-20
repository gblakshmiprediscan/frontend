# 📦 PrediTrain Prototype - Module Specifications
## Detailed Module Design for All Components

**Version:** 1.0 | **Document:** 04 of 10

---

## 1️⃣ Authentication Module

### Purpose
Handle user authentication, MFA, and session management.

### Backend Components

| File | Class/Function | Description |
|------|----------------|-------------|
| `endpoints/auth.py` | `login()` | Validate credentials, initiate MFA |
| `endpoints/auth.py` | `verify_mfa()` | Verify TOTP, issue JWT |
| `endpoints/auth.py` | `refresh()` | Refresh access token |
| `endpoints/auth.py` | `logout()` | Invalidate session |
| `services/auth_service.py` | `AuthService` | Business logic |
| `core/security.py` | `create_jwt()` | Generate JWT tokens |
| `core/security.py` | `verify_password()` | bcrypt comparison |

### API Endpoints

```
POST /api/v1/auth/login          # Username/password login
POST /api/v1/auth/mfa/verify     # Verify TOTP code
POST /api/v1/auth/refresh        # Refresh JWT token
POST /api/v1/auth/logout         # End session
GET  /api/v1/auth/me             # Get current user
```

### Database Tables
- `users` - User accounts
- `sessions` - Active sessions (Redis)

---

## 2️⃣ Patient Module

### Purpose
Manage patient demographics, encounters, allergies, and lab results.

### Backend Components

| File | Class/Function | Description |
|------|----------------|-------------|
| `endpoints/patients.py` | `get_patients()` | List patients (paginated) |
| `endpoints/patients.py` | `get_patient()` | Get single patient |
| `endpoints/patients.py` | `get_encounter()` | Get current encounter |
| `endpoints/patients.py` | `get_medications()` | Active medications |
| `endpoints/patients.py` | `get_allergies()` | Patient allergies |
| `endpoints/patients.py` | `get_labs()` | Recent lab results |
| `services/patient_service.py` | `PatientService` | Business logic |

### API Endpoints

```
GET  /api/v1/patients                      # List patients
GET  /api/v1/patients/{id}                 # Get patient details
GET  /api/v1/patients/{id}/encounters      # Get encounters
GET  /api/v1/patients/{id}/medications     # Get medications
GET  /api/v1/patients/{id}/allergies       # Get allergies
GET  /api/v1/patients/{id}/labs            # Get lab results
```

### Frontend Components
- `PatientList.tsx` - Paginated patient list
- `PatientChart.tsx` - Full patient view
- `PatientBanner.tsx` - Header component
- `MedicationList.tsx` - Medication display
- `AllergyBadge.tsx` - Allergy indicators

---

## 3️⃣ De-Identification Module

### Purpose
Remove PHI before AI processing, store mappings, re-identify after.

### Backend Components

| File | Class/Function | Description |
|------|----------------|-------------|
| `endpoints/deid.py` | `deidentify()` | Remove PHI from data |
| `endpoints/deid.py` | `reidentify()` | Merge PHI back |
| `services/deid_service.py` | `DeIDService` | Core logic |
| `utils/deid_patterns.py` | `PHI_PATTERNS` | Regex patterns |
| `utils/deid_patterns.py` | `detect_phi()` | Detect PHI in text |
| `utils/deid_patterns.py` | `tokenize_phi()` | Replace with tokens |

### PHI Types Detected (18 HIPAA Safe Harbor)

```python
PHI_PATTERNS = {
    "name": r"[A-Z][a-z]+ [A-Z][a-z]+",
    "dob": r"\d{1,2}/\d{1,2}/\d{4}",
    "ssn": r"\d{3}-\d{2}-\d{4}",
    "mrn": r"MRN[:\s]*\d+",
    "phone": r"\(\d{3}\)\s*\d{3}-\d{4}",
    "email": r"[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+",
    "address": r"\d+\s+[A-Za-z]+ (St|Ave|Rd|Dr|Ln|Blvd)",
    "dates": r"\d{1,2}/\d{1,2}/\d{4}|\d{4}-\d{2}-\d{2}",
    # ... more patterns
}
```

### API Endpoints

```
POST /api/v1/deid/deidentify   # De-identify patient data
POST /api/v1/deid/reidentify   # Re-identify AI output
```

### Storage
- MongoDB `deid_mappings` collection (encrypted, 2-hour TTL)

---

## 4️⃣ AI Service Module

### Purpose
Interface with LLM (GPT-4/Ollama) for clinical content generation.

### Backend Components

| File | Class/Function | Description |
|------|----------------|-------------|
| `services/ai_service.py` | `AIService` | LLM interface |
| `services/ai_service.py` | `generate_discharge()` | Discharge summary |
| `services/ai_service.py` | `suggest_medications()` | Rx suggestions |
| `services/rag_service.py` | `RAGService` | Context retrieval |
| `prompts/discharge_summary.txt` | Template | Discharge prompt |
| `prompts/prescription_suggest.txt` | Template | Prescription prompt |

### Configuration

```python
# config.py
class AISettings:
    PROVIDER = "openai"  # or "ollama"
    OPENAI_MODEL = "gpt-4"
    OLLAMA_MODEL = "llama2:13b"
    MAX_TOKENS = 2000
    TEMPERATURE = 0.3  # Lower for clinical accuracy
```

### Error Handling
- Timeout after 60 seconds
- Retry 3 times on failure
- Fallback to simpler model if available

---

## 5️⃣ Discharge Module

### Purpose
Orchestrate the rapid discharge workflow.

### Backend Components

| File | Class/Function | Description |
|------|----------------|-------------|
| `endpoints/discharge.py` | `initiate()` | Start workflow |
| `endpoints/discharge.py` | `get_status()` | Check progress |
| `endpoints/discharge.py` | `get_preview()` | Get draft for review |
| `endpoints/discharge.py` | `approve()` | Sign and finalize |
| `services/discharge_service.py` | `DischargeService` | Orchestrator |

### API Endpoints

```
POST /api/v1/discharge/initiate              # Start discharge
GET  /api/v1/discharge/status/{workflowId}   # Check status
GET  /api/v1/discharge/preview/{documentId}  # Get draft
POST /api/v1/discharge/approve               # Sign document
```

### Workflow States

```
INITIATED → AGGREGATING → DEIDENTIFYING → GENERATING → 
REIDENTIFYING → READY_FOR_REVIEW → APPROVED → FINALIZED
```

### Frontend Components
- `DischargePage.tsx` - Main workflow page
- `DischargeWorkflow.tsx` - Step indicator
- `DischargeSummaryEditor.tsx` - Edit interface
- `SignatureCapture.tsx` - E-signature

---

## 6️⃣ Prescription Module

### Purpose
Handle AI-assisted prescription suggestions and CDS validation.

### Backend Components

| File | Class/Function | Description |
|------|----------------|-------------|
| `endpoints/prescription.py` | `suggest()` | Get AI suggestions |
| `endpoints/prescription.py` | `validate()` | Run CDS checks |
| `endpoints/prescription.py` | `prescribe()` | Create prescription |
| `services/prescription_service.py` | `PrescriptionService` | Orchestrator |

### API Endpoints

```
POST /api/v1/prescription/suggest           # Get AI suggestions
POST /api/v1/prescription/validate          # Validate with CDS
POST /api/v1/prescription/prescribe         # Create prescription
GET  /api/v1/prescription/{id}              # Get prescription
```

### Frontend Components
- `PrescriptionPage.tsx` - Main module
- `AISuggestionCard.tsx` - Display suggestions
- `CDSAlertPanel.tsx` - Show CDS results
- `DrugSearch.tsx` - Manual drug search

---

## 7️⃣ CDS (Clinical Decision Support) Module

### Purpose
Perform drug safety checks (interactions, allergies, dosing).

### Backend Components

| File | Class/Function | Description |
|------|----------------|-------------|
| `endpoints/cds.py` | `validate()` | Run all checks |
| `endpoints/cds.py` | `check_interactions()` | DDI check |
| `endpoints/cds.py` | `check_allergies()` | Allergy cross-react |
| `endpoints/cds.py` | `check_renal_dosing()` | eGFR-based dosing |
| `services/cds_service.py` | `CDSService` | Check logic |
| `utils/drug_database.py` | Drug interaction data |

### CDS Checks Implemented (Prototype)

| Check | Description | Severity |
|-------|-------------|----------|
| Drug-Drug Interaction | Check for known DDIs | SEVERE, MODERATE, MILD |
| Allergy Cross-Reactivity | Check for class allergies | CONTRAINDICATED |
| Renal Dosing | Adjust for eGFR | ADJUST, CAUTION |
| Duplicate Therapy | Check for duplicates | WARNING |

### API Endpoints

```
POST /api/v1/cds/validate                 # Run all checks
POST /api/v1/cds/check-interaction        # DDI only
POST /api/v1/cds/check-allergy            # Allergy only
```

---

## 8️⃣ Audit Module

### Purpose
Log all PHI access and clinical actions for compliance.

### Backend Components

| File | Class/Function | Description |
|------|----------------|-------------|
| `middleware/audit.py` | `AuditMiddleware` | Auto-log requests |
| `services/audit_service.py` | `AuditService` | Manual logging |
| `services/audit_service.py` | `log_phi_access()` | PHI access log |
| `services/audit_service.py` | `log_prescription()` | Rx log |

### Audit Event Types

```python
class AuditEventType(Enum):
    PHI_ACCESS = "phi_access"
    PHI_EXPORT = "phi_export"
    PRESCRIPTION_CREATED = "prescription_created"
    PRESCRIPTION_MODIFIED = "prescription_modified"
    DISCHARGE_SIGNED = "discharge_signed"
    LOGIN = "login"
    LOGOUT = "logout"
    MFA_VERIFIED = "mfa_verified"
```

### Database Table

```sql
CREATE TABLE audit_logs (
    id UUID PRIMARY KEY,
    event_type VARCHAR(50) NOT NULL,
    user_id UUID REFERENCES users(id),
    patient_id UUID,
    resource_type VARCHAR(50),
    resource_id VARCHAR(100),
    action VARCHAR(20),
    ip_address INET,
    user_agent TEXT,
    details JSONB,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
```

---

**Next:** [05_api_contracts.md](./05_api_contracts.md)
