# 💾 PrediTrain Prototype - Database Design
## Complete Schema Definitions

**Version:** 1.0 | **Document:** 06 of 10

---

## Database Architecture

| Database | Purpose | Tables/Collections |
|----------|---------|-------------------|
| **PostgreSQL** | Relational data | users, patients, encounters, medications, prescriptions, labs, audit_logs |
| **MongoDB** | Documents | discharge_documents, deid_mappings |
| **Redis** | Cache | sessions, api_cache |

---

## 1️⃣ PostgreSQL Schemas

### Users Table
```sql
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    role VARCHAR(50) NOT NULL CHECK (role IN ('physician', 'nurse', 'pharmacist', 'admin')),
    npi VARCHAR(10),
    mfa_enabled BOOLEAN DEFAULT TRUE,
    mfa_secret VARCHAR(255),
    is_active BOOLEAN DEFAULT TRUE,
    last_login TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_users_email ON users(email);
```

### Patients Table
```sql
CREATE TABLE patients (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    mrn VARCHAR(50) UNIQUE NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    date_of_birth DATE NOT NULL,
    gender VARCHAR(20),
    phone VARCHAR(20),
    email VARCHAR(255),
    address JSONB,
    primary_care_provider_id UUID REFERENCES users(id),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_patients_mrn ON patients(mrn);
CREATE INDEX idx_patients_name ON patients(last_name, first_name);
```

### Encounters Table
```sql
CREATE TABLE encounters (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    patient_id UUID REFERENCES patients(id) NOT NULL,
    encounter_number VARCHAR(50) UNIQUE NOT NULL,
    encounter_class VARCHAR(50) CHECK (encounter_class IN ('inpatient', 'outpatient', 'emergency')),
    status VARCHAR(50) DEFAULT 'in-progress',
    admit_date TIMESTAMPTZ NOT NULL,
    discharge_date TIMESTAMPTZ,
    admit_reason TEXT,
    attending_physician_id UUID REFERENCES users(id),
    location JSONB,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_encounters_patient ON encounters(patient_id);
CREATE INDEX idx_encounters_status ON encounters(status);
```

### Diagnoses Table
```sql
CREATE TABLE diagnoses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    patient_id UUID REFERENCES patients(id) NOT NULL,
    encounter_id UUID REFERENCES encounters(id),
    icd10_code VARCHAR(10) NOT NULL,
    description TEXT NOT NULL,
    diagnosis_type VARCHAR(20) CHECK (diagnosis_type IN ('primary', 'secondary', 'admitting')),
    status VARCHAR(20) DEFAULT 'active',
    recorded_by UUID REFERENCES users(id),
    recorded_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_diagnoses_patient ON diagnoses(patient_id);
```

### Medications Table
```sql
CREATE TABLE medications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    patient_id UUID REFERENCES patients(id) NOT NULL,
    encounter_id UUID REFERENCES encounters(id),
    name VARCHAR(255) NOT NULL,
    dose VARCHAR(50),
    frequency VARCHAR(50),
    route VARCHAR(50),
    status VARCHAR(20) DEFAULT 'active',
    start_date DATE NOT NULL,
    end_date DATE,
    prescribed_by UUID REFERENCES users(id),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_medications_patient ON medications(patient_id);
CREATE INDEX idx_medications_active ON medications(patient_id) WHERE status = 'active';
```

### Allergies Table
```sql
CREATE TABLE allergies (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    patient_id UUID REFERENCES patients(id) NOT NULL,
    allergen VARCHAR(255) NOT NULL,
    allergen_type VARCHAR(50) CHECK (allergen_type IN ('drug', 'food', 'environment', 'other')),
    reaction TEXT,
    severity VARCHAR(20) CHECK (severity IN ('mild', 'moderate', 'severe', 'life-threatening')),
    status VARCHAR(20) DEFAULT 'active',
    recorded_by UUID REFERENCES users(id),
    recorded_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_allergies_patient ON allergies(patient_id);
```

### Lab Results Table
```sql
CREATE TABLE lab_results (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    patient_id UUID REFERENCES patients(id) NOT NULL,
    encounter_id UUID REFERENCES encounters(id),
    test_name VARCHAR(255) NOT NULL,
    loinc_code VARCHAR(20),
    value DECIMAL(15,5),
    value_string VARCHAR(255),
    unit VARCHAR(50),
    reference_range VARCHAR(50),
    interpretation VARCHAR(20),
    is_critical BOOLEAN DEFAULT FALSE,
    collected_at TIMESTAMPTZ,
    resulted_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_labs_patient ON lab_results(patient_id);
CREATE INDEX idx_labs_critical ON lab_results(patient_id) WHERE is_critical = TRUE;
```

### Prescriptions Table
```sql
CREATE TABLE prescriptions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    prescription_number VARCHAR(50) UNIQUE NOT NULL,
    patient_id UUID REFERENCES patients(id) NOT NULL,
    encounter_id UUID REFERENCES encounters(id),
    prescriber_id UUID REFERENCES users(id) NOT NULL,
    medication_name VARCHAR(255) NOT NULL,
    dose VARCHAR(50) NOT NULL,
    frequency VARCHAR(50) NOT NULL,
    route VARCHAR(50) NOT NULL,
    quantity INTEGER NOT NULL,
    refills INTEGER DEFAULT 0,
    sig TEXT NOT NULL,
    ai_suggested BOOLEAN DEFAULT FALSE,
    ai_confidence DECIMAL(3,2),
    cds_validated BOOLEAN DEFAULT FALSE,
    status VARCHAR(20) DEFAULT 'active',
    signed_at TIMESTAMPTZ,
    attestation_text TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_prescriptions_patient ON prescriptions(patient_id);
```

### Audit Logs Table
```sql
CREATE TABLE audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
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

CREATE INDEX idx_audit_user ON audit_logs(user_id, created_at DESC);
CREATE INDEX idx_audit_patient ON audit_logs(patient_id, created_at DESC);
CREATE INDEX idx_audit_type ON audit_logs(event_type, created_at DESC);
```

---

## 2️⃣ MongoDB Collections

### discharge_documents
```javascript
{
  "_id": ObjectId("..."),
  "documentId": "DOC-001",
  "patientId": "patient-uuid",
  "encounterId": "encounter-uuid",
  "status": "finalized",  // draft, ready_for_review, finalized
  
  "patient": {
    "name": "John Smith",
    "mrn": "12345",
    "dob": "1968-01-15",
    "admitDate": "2026-01-03",
    "dischargeDate": "2026-01-06"
  },
  
  "content": {
    "hospitalCourse": "...",
    "dischargeDiagnoses": [...],
    "dischargeMedications": [...],
    "followUp": [...],
    "instructions": {...}
  },
  
  "aiMetadata": {
    "model": "gpt-4",
    "confidence": 0.94,
    "generatedAt": ISODate("..."),
    "deidToken": "DEID-abc123"
  },
  
  "signature": {
    "signedBy": "user-uuid",
    "signerName": "Dr. Sarah Johnson, MD",
    "signedAt": ISODate("..."),
    "attestation": "I have reviewed..."
  },
  
  "createdAt": ISODate("..."),
  "updatedAt": ISODate("...")
}
```

### deid_mappings (with TTL)
```javascript
{
  "_id": ObjectId("..."),
  "deidToken": "DEID-abc123",
  "patientId": "patient-uuid",
  "encounterId": "encounter-uuid",
  
  "mappings": {
    "name": {"original": "John Smith", "replacement": "[PATIENT]"},
    "dob": {"original": "1968-01-15", "replacement": "58 y/o"},
    "mrn": {"original": "12345", "replacement": "[REMOVED]"},
    "dates": [
      {"original": "2026-01-03", "replacement": "Day 1"}
    ]
  },
  
  "createdAt": ISODate("..."),
  "expiresAt": ISODate("...")  // TTL index, auto-delete after 2 hours
}

// Create TTL index
db.deid_mappings.createIndex({"expiresAt": 1}, {expireAfterSeconds: 0})
```

---

## 3️⃣ Redis Keys

```
# Session storage
session:{userId}:{sessionId} -> {userId, roles, expiresAt}
TTL: 1 hour

# API response cache
cache:patients:{patientId} -> {patient data}
TTL: 5 minutes

# Rate limiting
ratelimit:{userId}:{endpoint} -> count
TTL: 1 minute
```

---

## 4️⃣ Entity Relationship Diagram

```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│    users     │     │   patients   │     │  encounters  │
├──────────────┤     ├──────────────┤     ├──────────────┤
│ id (PK)      │     │ id (PK)      │     │ id (PK)      │
│ email        │     │ mrn          │     │ patient_id FK│──┐
│ password_hash│  ┌──│ first_name   │  ┌──│ attending_id │  │
│ role         │  │  │ last_name    │  │  │ status       │  │
│ npi          │──┘  │ date_of_birth│  │  │ admit_date   │  │
└──────────────┘     └──────────────┘  │  └──────────────┘  │
       │                    │          │         │          │
       │                    │          │         │          │
       ▼                    ▼          │         ▼          │
┌──────────────┐     ┌──────────────┐  │  ┌──────────────┐  │
│prescriptions │     │ medications  │  │  │  diagnoses   │  │
├──────────────┤     ├──────────────┤  │  ├──────────────┤  │
│ id (PK)      │     │ id (PK)      │  │  │ id (PK)      │  │
│ patient_id FK│◀────│ patient_id FK│◀─┼──│ patient_id FK│◀─┤
│ prescriber_id│     │ encounter_id │  │  │ encounter_id │  │
│ medication   │     │ name         │  │  │ icd10_code   │  │
└──────────────┘     └──────────────┘  │  └──────────────┘  │
                                       │                    │
                     ┌──────────────┐  │  ┌──────────────┐  │
                     │  allergies   │  │  │ lab_results  │  │
                     ├──────────────┤  │  ├──────────────┤  │
                     │ id (PK)      │  │  │ id (PK)      │  │
                     │ patient_id FK│◀─┴──│ patient_id FK│◀─┘
                     │ allergen     │     │ test_name    │
                     └──────────────┘     └──────────────┘
```

---

**Next:** [07_functional_requirements.md](./07_functional_requirements.md)
