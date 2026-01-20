# 🔌 PrediTrain Prototype - API Contracts
## Complete REST API Specifications

**Version:** 1.0 | **Document:** 05 of 10 | **Base URL:** `/api/v1`

---

## 🔐 Authentication Headers

All protected endpoints require:
```http
Authorization: Bearer <jwt_token>
Content-Type: application/json
```

---

## 1️⃣ Auth Endpoints

### POST `/auth/login`
```json
// Request
{
  "email": "dr.smith@hospital.org",
  "password": "securepassword123"
}

// Response 200 (MFA Required)
{
  "mfaRequired": true,
  "mfaToken": "temp-token-abc123",
  "mfaMethods": ["totp"]
}

// Response 200 (No MFA)
{
  "accessToken": "eyJhbG...",
  "refreshToken": "ref-token...",
  "user": {
    "id": "user-uuid",
    "email": "dr.smith@hospital.org",
    "name": "Dr. John Smith",
    "role": "physician"
  }
}
```

### POST `/auth/mfa/verify`
```json
// Request
{
  "mfaToken": "temp-token-abc123",
  "code": "123456"
}

// Response 200
{
  "accessToken": "eyJhbG...",
  "refreshToken": "ref-token...",
  "expiresIn": 3600,
  "user": {...}
}
```

### POST `/auth/refresh`
```json
// Request
{
  "refreshToken": "ref-token..."
}

// Response 200
{
  "accessToken": "new-eyJhbG...",
  "expiresIn": 3600
}
```

---

## 2️⃣ Patient Endpoints

### GET `/patients`
```json
// Query: ?page=1&limit=20&search=smith

// Response 200
{
  "patients": [
    {
      "id": "patient-uuid",
      "mrn": "12345",
      "name": "John Smith",
      "dateOfBirth": "1968-01-15",
      "gender": "male",
      "currentEncounter": {
        "id": "encounter-uuid",
        "status": "in-progress",
        "admitDate": "2026-01-03T10:30:00Z",
        "location": "ICU Room 301"
      }
    }
  ],
  "total": 150,
  "page": 1,
  "limit": 20
}
```

### GET `/patients/{patientId}`
```json
// Response 200
{
  "id": "patient-uuid",
  "mrn": "12345",
  "name": {"given": "John", "family": "Smith"},
  "dateOfBirth": "1968-01-15",
  "gender": "male",
  "phone": "555-123-4567",
  "email": "john@email.com",
  "address": {...},
  "primaryCareProvider": "Dr. Williams"
}
```

### GET `/patients/{patientId}/medications`
```json
// Response 200
{
  "medications": [
    {
      "id": "med-uuid",
      "name": "Metformin",
      "dose": "1000mg",
      "frequency": "BID",
      "route": "oral",
      "status": "active",
      "startDate": "2025-06-15"
    }
  ]
}
```

### GET `/patients/{patientId}/allergies`
```json
// Response 200
{
  "allergies": [
    {
      "id": "allergy-uuid",
      "allergen": "Sulfa drugs",
      "type": "drug",
      "reaction": "rash",
      "severity": "moderate"
    }
  ]
}
```

### GET `/patients/{patientId}/labs`
```json
// Query: ?limit=20

// Response 200
{
  "labs": [
    {
      "id": "lab-uuid",
      "name": "eGFR",
      "value": 45,
      "unit": "mL/min/1.73m2",
      "referenceRange": ">60",
      "interpretation": "low",
      "resultDate": "2026-01-04T08:00:00Z"
    }
  ]
}
```

---

## 3️⃣ De-ID Endpoints

### POST `/deid/deidentify`
```json
// Request
{
  "patientId": "patient-uuid",
  "encounterId": "encounter-uuid",
  "data": {
    "text": "John Smith, DOB 01/15/1968, was admitted...",
    "demographics": {
      "name": "John Smith",
      "dob": "1968-01-15",
      "mrn": "12345"
    },
    "clinical": {
      "diagnoses": [...],
      "medications": [...]
    }
  }
}

// Response 200
{
  "deidToken": "DEID-abc123",
  "deidentifiedData": {
    "text": "[PATIENT], 58 y/o, was admitted...",
    "demographics": {
      "age": 58,
      "biologicalSex": "male"
    },
    "clinical": {
      "diagnoses": [...],
      "medications": [...]
    }
  },
  "phiRemoved": ["name", "dob", "mrn"],
  "expiresAt": "2026-01-06T12:00:00Z"
}
```

### POST `/deid/reidentify`
```json
// Request
{
  "deidToken": "DEID-abc123",
  "aiOutput": {
    "text": "[PATIENT] is a 58-year-old male..."
  }
}

// Response 200
{
  "reidentifiedOutput": {
    "text": "John Smith is a 58-year-old male...",
    "patientHeader": {
      "name": "John Smith",
      "mrn": "12345",
      "dob": "01/15/1968"
    }
  }
}
```

---

## 4️⃣ Discharge Endpoints

### POST `/discharge/initiate`
```json
// Request
{
  "patientId": "patient-uuid",
  "encounterId": "encounter-uuid",
  "physicianId": "user-uuid",
  "dischargeDate": "2026-01-06"
}

// Response 202
{
  "workflowId": "WF-001",
  "status": "processing",
  "estimatedSeconds": 120
}
```

### GET `/discharge/status/{workflowId}`
```json
// Response 200
{
  "workflowId": "WF-001",
  "status": "ready_for_review",
  "steps": [
    {"name": "aggregation", "status": "completed", "durationMs": 850},
    {"name": "deidentification", "status": "completed", "durationMs": 120},
    {"name": "ai_generation", "status": "completed", "durationMs": 45000},
    {"name": "reidentification", "status": "completed", "durationMs": 80}
  ],
  "documentId": "DOC-001"
}
```

### GET `/discharge/preview/{documentId}`
```json
// Response 200
{
  "documentId": "DOC-001",
  "aiConfidence": 0.94,
  "patient": {
    "name": "John Smith",
    "mrn": "12345",
    "admitDate": "2026-01-03",
    "dischargeDate": "2026-01-06"
  },
  "content": {
    "hospitalCourse": "John Smith is a 58-year-old male...",
    "dischargeDiagnoses": [...],
    "dischargeMedications": [...],
    "followUp": [...],
    "instructions": {...}
  }
}
```

### POST `/discharge/approve`
```json
// Request
{
  "documentId": "DOC-001",
  "modifications": [
    {"field": "followUp[0].timeframe", "newValue": "1 week"}
  ],
  "signature": {
    "attestation": "I have reviewed and approve this discharge summary",
    "timestamp": "2026-01-06T14:32:00Z"
  }
}

// Response 200
{
  "documentId": "DOC-001",
  "status": "finalized",
  "signedBy": "Dr. Sarah Johnson, MD",
  "signedAt": "2026-01-06T14:32:00Z",
  "pdfUrl": "/files/discharge/DOC-001.pdf"
}
```

---

## 5️⃣ Prescription Endpoints

### POST `/prescription/suggest`
```json
// Request
{
  "patientId": "patient-uuid",
  "encounterId": "encounter-uuid",
  "clinicalGoal": "Blood pressure control to <130/80",
  "primaryDiagnosis": {"code": "I10", "display": "Essential hypertension"}
}

// Response 200
{
  "suggestionId": "SUGGEST-001",
  "patientContext": {
    "age": 58,
    "diagnoses": ["I10", "E11.9", "N18.3"],
    "currentMeds": [...],
    "allergies": ["Sulfa drugs"],
    "renalFunction": {"eGFR": 45}
  },
  "suggestions": [
    {
      "rank": 1,
      "medication": {
        "name": "Amlodipine",
        "dose": "5mg",
        "frequency": "once daily"
      },
      "confidence": 0.92,
      "evidenceGrade": "A",
      "rationale": "First-line add-on to ACEi...",
      "cdsStatus": "validated"
    }
  ]
}
```

### POST `/prescription/prescribe`
```json
// Request
{
  "suggestionId": "SUGGEST-001",
  "selectedRank": 1,
  "patientId": "patient-uuid",
  "prescriberId": "user-uuid",
  "medication": {
    "name": "Amlodipine",
    "dose": "5mg",
    "frequency": "once daily",
    "quantity": 30,
    "refills": 3
  },
  "attestation": "I have reviewed and take clinical responsibility"
}

// Response 201
{
  "prescriptionId": "RX-001",
  "status": "created",
  "medication": {...},
  "createdAt": "2026-01-06T10:35:00Z"
}
```

---

## 6️⃣ CDS Endpoints

### POST `/cds/validate`
```json
// Request
{
  "patientId": "patient-uuid",
  "medication": {
    "name": "Amlodipine",
    "dose": "5mg"
  },
  "checks": ["drug_interactions", "allergies", "renal_dosing"]
}

// Response 200
{
  "validationId": "CDS-001",
  "overallStatus": "pass",
  "results": {
    "drug_interactions": {
      "status": "pass",
      "alerts": []
    },
    "allergies": {
      "status": "pass",
      "alerts": []
    },
    "renal_dosing": {
      "status": "pass",
      "adjustment": null,
      "message": "No adjustment needed for eGFR 45"
    }
  }
}

// Response 200 (with alerts)
{
  "validationId": "CDS-002",
  "overallStatus": "warning",
  "results": {
    "drug_interactions": {
      "status": "warning",
      "alerts": [
        {
          "severity": "moderate",
          "interactingDrug": "Simvastatin",
          "message": "Amlodipine may increase simvastatin levels",
          "recommendation": "Consider dose limit of simvastatin 20mg"
        }
      ]
    }
  }
}
```

---

## 🚨 Error Responses

```json
// 400 Bad Request
{
  "error": "validation_error",
  "message": "Invalid request body",
  "details": [{"field": "patientId", "message": "Required field"}]
}

// 401 Unauthorized
{
  "error": "unauthorized",
  "message": "Invalid or expired token"
}

// 403 Forbidden
{
  "error": "forbidden",
  "message": "Insufficient permissions for this resource"
}

// 404 Not Found
{
  "error": "not_found",
  "message": "Patient not found"
}

// 422 CDS Block
{
  "error": "cds_block",
  "message": "Prescription blocked due to severe drug interaction",
  "cdsResult": {...}
}

// 500 Internal Error
{
  "error": "internal_error",
  "message": "An unexpected error occurred"
}
```

---

**Next:** [06_database_design.md](./06_database_design.md)
