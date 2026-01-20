# 📁 PrediTrain Prototype - Project Structure
## Complete Directory Layout for 4-Month Development

**Version:** 1.0 | **Document:** 01 of 10

---

## 🗂️ Complete Project Structure

```
preditrain-prototype/
│
├── 📁 frontend/                          # React Application
│   ├── public/
│   │   ├── index.html
│   │   ├── favicon.ico
│   │   └── manifest.json
│   │
│   ├── src/
│   │   ├── 📁 assets/
│   │   │   ├── images/
│   │   │   ├── icons/
│   │   │   └── fonts/
│   │   │
│   │   ├── 📁 components/
│   │   │   ├── common/
│   │   │   │   ├── Button.tsx
│   │   │   │   ├── Input.tsx
│   │   │   │   ├── Modal.tsx
│   │   │   │   ├── Card.tsx
│   │   │   │   ├── Table.tsx
│   │   │   │   ├── Loading.tsx
│   │   │   │   ├── Alert.tsx
│   │   │   │   └── index.ts
│   │   │   │
│   │   │   ├── clinical/
│   │   │   │   ├── PatientCard.tsx
│   │   │   │   ├── PatientBanner.tsx
│   │   │   │   ├── VitalsDisplay.tsx
│   │   │   │   ├── MedicationList.tsx
│   │   │   │   ├── AllergyBadge.tsx
│   │   │   │   ├── DiagnosisList.tsx
│   │   │   │   └── LabResults.tsx
│   │   │   │
│   │   │   ├── discharge/
│   │   │   │   ├── DischargeWorkflow.tsx
│   │   │   │   ├── DischargeSummaryEditor.tsx
│   │   │   │   ├── DischargeReviewPanel.tsx
│   │   │   │   ├── MedicationReconciliation.tsx
│   │   │   │   ├── FollowUpScheduler.tsx
│   │   │   │   └── SignatureCapture.tsx
│   │   │   │
│   │   │   ├── prescription/
│   │   │   │   ├── PrescriptionModule.tsx
│   │   │   │   ├── AISuggestionCard.tsx
│   │   │   │   ├── CDSAlertPanel.tsx
│   │   │   │   ├── DrugSearch.tsx
│   │   │   │   ├── DoseCalculator.tsx
│   │   │   │   └── PharmacySelector.tsx
│   │   │   │
│   │   │   └── layout/
│   │   │       ├── MainLayout.tsx
│   │   │       ├── Sidebar.tsx
│   │   │       ├── Header.tsx
│   │   │       └── Footer.tsx
│   │   │
│   │   ├── 📁 pages/
│   │   │   ├── auth/
│   │   │   │   ├── LoginPage.tsx
│   │   │   │   └── MFAPage.tsx
│   │   │   │
│   │   │   ├── dashboard/
│   │   │   │   └── Dashboard.tsx
│   │   │   │
│   │   │   ├── patients/
│   │   │   │   ├── PatientList.tsx
│   │   │   │   └── PatientChart.tsx
│   │   │   │
│   │   │   ├── discharge/
│   │   │   │   └── DischargePage.tsx
│   │   │   │
│   │   │   ├── prescription/
│   │   │   │   └── PrescriptionPage.tsx
│   │   │   │
│   │   │   └── settings/
│   │   │       └── SettingsPage.tsx
│   │   │
│   │   ├── 📁 hooks/
│   │   │   ├── useAuth.ts
│   │   │   ├── usePatient.ts
│   │   │   ├── useDischarge.ts
│   │   │   ├── usePrescription.ts
│   │   │   ├── useCDS.ts
│   │   │   └── useWebSocket.ts
│   │   │
│   │   ├── 📁 store/
│   │   │   ├── store.ts
│   │   │   ├── authSlice.ts
│   │   │   ├── patientSlice.ts
│   │   │   ├── dischargeSlice.ts
│   │   │   └── prescriptionSlice.ts
│   │   │
│   │   ├── 📁 services/
│   │   │   ├── api.ts               # Axios instance
│   │   │   ├── authService.ts
│   │   │   ├── patientService.ts
│   │   │   ├── dischargeService.ts
│   │   │   ├── prescriptionService.ts
│   │   │   └── cdsService.ts
│   │   │
│   │   ├── 📁 types/
│   │   │   ├── patient.ts
│   │   │   ├── encounter.ts
│   │   │   ├── medication.ts
│   │   │   ├── discharge.ts
│   │   │   ├── prescription.ts
│   │   │   └── user.ts
│   │   │
│   │   ├── 📁 utils/
│   │   │   ├── formatters.ts
│   │   │   ├── validators.ts
│   │   │   ├── dateUtils.ts
│   │   │   └── constants.ts
│   │   │
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   │
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   └── .env.example
│
├── 📁 backend/                           # FastAPI Application
│   ├── app/
│   │   ├── 📁 api/
│   │   │   ├── v1/
│   │   │   │   ├── endpoints/
│   │   │   │   │   ├── auth.py
│   │   │   │   │   ├── users.py
│   │   │   │   │   ├── patients.py
│   │   │   │   │   ├── encounters.py
│   │   │   │   │   ├── discharge.py
│   │   │   │   │   ├── prescription.py
│   │   │   │   │   ├── cds.py
│   │   │   │   │   ├── deid.py
│   │   │   │   │   └── health.py
│   │   │   │   │
│   │   │   │   ├── router.py
│   │   │   │   └── deps.py           # Dependencies
│   │   │   │
│   │   │   └── __init__.py
│   │   │
│   │   ├── 📁 core/
│   │   │   ├── config.py             # Settings
│   │   │   ├── security.py           # JWT, password hashing
│   │   │   ├── exceptions.py         # Custom exceptions
│   │   │   └── __init__.py
│   │   │
│   │   ├── 📁 models/
│   │   │   ├── user.py
│   │   │   ├── patient.py
│   │   │   ├── encounter.py
│   │   │   ├── medication.py
│   │   │   ├── prescription.py
│   │   │   ├── discharge.py
│   │   │   ├── allergy.py
│   │   │   ├── lab_result.py
│   │   │   └── audit_log.py
│   │   │
│   │   ├── 📁 schemas/
│   │   │   ├── user.py
│   │   │   ├── patient.py
│   │   │   ├── encounter.py
│   │   │   ├── medication.py
│   │   │   ├── prescription.py
│   │   │   ├── discharge.py
│   │   │   ├── deid.py
│   │   │   └── cds.py
│   │   │
│   │   ├── 📁 services/
│   │   │   ├── auth_service.py
│   │   │   ├── patient_service.py
│   │   │   ├── encounter_service.py
│   │   │   ├── discharge_service.py
│   │   │   ├── prescription_service.py
│   │   │   ├── cds_service.py
│   │   │   ├── deid_service.py
│   │   │   ├── ai_service.py
│   │   │   ├── rag_service.py
│   │   │   └── audit_service.py
│   │   │
│   │   ├── 📁 db/
│   │   │   ├── database.py           # PostgreSQL connection
│   │   │   ├── mongodb.py            # MongoDB connection
│   │   │   ├── redis.py              # Redis connection
│   │   │   └── migrations/
│   │   │       └── versions/
│   │   │
│   │   ├── 📁 middleware/
│   │   │   ├── auth.py
│   │   │   ├── audit.py
│   │   │   └── cors.py
│   │   │
│   │   ├── 📁 utils/
│   │   │   ├── deid_patterns.py      # PHI regex patterns
│   │   │   ├── icd10_lookup.py
│   │   │   ├── drug_database.py
│   │   │   └── fhir_mapper.py
│   │   │
│   │   └── main.py                   # FastAPI app entry
│   │
│   ├── 📁 tests/
│   │   ├── unit/
│   │   │   ├── test_deid.py
│   │   │   ├── test_cds.py
│   │   │   ├── test_discharge.py
│   │   │   └── test_prescription.py
│   │   │
│   │   ├── integration/
│   │   │   ├── test_discharge_flow.py
│   │   │   └── test_prescription_flow.py
│   │   │
│   │   └── conftest.py
│   │
│   ├── 📁 data/
│   │   ├── seed_patients.json
│   │   ├── drug_interactions.json
│   │   ├── icd10_codes.json
│   │   └── sample_guidelines.json
│   │
│   ├── requirements.txt
│   ├── pyproject.toml
│   ├── alembic.ini
│   ├── Dockerfile
│   └── .env.example
│
├── 📁 ai/                                # AI/ML Components
│   ├── 📁 prompts/
│   │   ├── discharge_summary.txt
│   │   ├── prescription_suggest.txt
│   │   └── clinical_reasoning.txt
│   │
│   ├── 📁 rag/
│   │   ├── indexer.py
│   │   ├── retriever.py
│   │   └── embeddings.py
│   │
│   ├── 📁 deid/
│   │   ├── detector.py
│   │   ├── tokenizer.py
│   │   └── patterns.py
│   │
│   └── 📁 models/
│       └── README.md                 # Model download instructions
│
├── 📁 docs/                              # Documentation
│   ├── api/
│   │   └── openapi.yaml
│   ├── architecture/
│   ├── runbooks/
│   └── user-guides/
│
├── 📁 scripts/
│   ├── setup.sh
│   ├── seed_data.py
│   ├── generate_mocks.py
│   └── run_tests.sh
│
├── 📁 docker/
│   ├── Dockerfile.frontend
│   ├── Dockerfile.backend
│   └── nginx.conf
│
├── docker-compose.yml
├── docker-compose.dev.yml
├── .gitignore
├── .env.example
├── README.md
└── Makefile
```

---

## 🐳 Docker Compose Configuration

```yaml
# docker-compose.yml
version: '3.8'

services:
  # Frontend
  frontend:
    build:
      context: ./frontend
      dockerfile: ../docker/Dockerfile.frontend
    ports:
      - "3000:3000"
    environment:
      - VITE_API_URL=http://localhost:8000
    depends_on:
      - backend
    volumes:
      - ./frontend/src:/app/src

  # Backend API
  backend:
    build:
      context: ./backend
      dockerfile: ../docker/Dockerfile.backend
    ports:
      - "8000:8000"
    environment:
      - DATABASE_URL=postgresql://postgres:password@postgres:5432/preditrain
      - MONGODB_URL=mongodb://mongo:27017/preditrain
      - REDIS_URL=redis://redis:6379
      - OPENAI_API_KEY=${OPENAI_API_KEY}
    depends_on:
      - postgres
      - mongo
      - redis
    volumes:
      - ./backend/app:/app/app

  # PostgreSQL
  postgres:
    image: postgres:15
    ports:
      - "5432:5432"
    environment:
      - POSTGRES_USER=postgres
      - POSTGRES_PASSWORD=password
      - POSTGRES_DB=preditrain
    volumes:
      - postgres_data:/var/lib/postgresql/data

  # MongoDB
  mongo:
    image: mongo:7
    ports:
      - "27017:27017"
    volumes:
      - mongo_data:/data/db

  # Redis
  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data

  # MongoDB Express (Admin UI)
  mongo-express:
    image: mongo-express
    ports:
      - "8081:8081"
    environment:
      - ME_CONFIG_MONGODB_SERVER=mongo
    depends_on:
      - mongo

volumes:
  postgres_data:
  mongo_data:
  redis_data:
```

---

## 🔧 Key Configuration Files

### Backend `.env.example`
```bash
# Database
DATABASE_URL=postgresql://postgres:password@localhost:5432/preditrain
MONGODB_URL=mongodb://localhost:27017/preditrain
REDIS_URL=redis://localhost:6379

# Security
SECRET_KEY=your-secret-key-min-32-chars
JWT_ALGORITHM=HS256
JWT_EXPIRY_HOURS=1

# AI/LLM
OPENAI_API_KEY=sk-xxxxx
OPENAI_MODEL=gpt-4
# OR for local: OLLAMA_URL=http://localhost:11434

# Logging
LOG_LEVEL=INFO
```

### Frontend `.env.example`
```bash
VITE_API_URL=http://localhost:8000
VITE_APP_NAME=PrediTrain
```

---

**Next:** [02_architecture_design.md](./02_architecture_design.md)
