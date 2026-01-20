# 🧪 PrediTrain Prototype - Test Strategy
## Comprehensive Testing Approach

**Version:** 1.0 | **Document:** 09 of 10

---

## Test Pyramid

```
                    ┌───────────┐
                    │    E2E    │  ~10 tests
                    │  Browser  │  (Slow, Costly)
                    ├───────────┤
                 ┌──┴───────────┴──┐
                 │  Integration    │  ~30 tests
                 │   API Tests     │  (Medium Speed)
                 ├─────────────────┤
            ┌────┴─────────────────┴────┐
            │       Unit Tests          │  ~100+ tests
            │    Functions/Classes      │  (Fast, Cheap)
            └───────────────────────────┘
```

---

## 1️⃣ Unit Tests

### Backend (Python/pytest)

| Module | Tests | Coverage Target |
|--------|-------|-----------------|
| `auth_service.py` | Login, MFA, JWT | 80% |
| `deid_service.py` | PHI detection, tokenization | 90% |
| `ai_service.py` | Prompt generation, response parsing | 70% |
| `cds_service.py` | DDI, allergy, renal dosing | 90% |
| `discharge_service.py` | Workflow orchestration | 80% |

### Sample Unit Tests

```python
# tests/unit/test_deid.py

def test_detect_name():
    """Should detect patient names in text"""
    text = "John Smith was admitted yesterday"
    result = detect_phi(text, "name")
    assert result == ["John Smith"]

def test_detect_ssn():
    """Should detect SSN patterns"""
    text = "SSN: 123-45-6789"
    result = detect_phi(text, "ssn")
    assert result == ["123-45-6789"]

def test_tokenize_phi():
    """Should replace PHI with tokens"""
    text = "Patient John Smith, DOB 01/15/1968"
    result, mapping = tokenize_phi(text)
    assert "John Smith" not in result
    assert "[PATIENT]" in result or "[NAME" in result
    assert mapping["name"]["original"] == "John Smith"

def test_no_phi_in_output():
    """Should have zero PHI in de-identified output"""
    patient_data = {
        "name": "John Smith",
        "mrn": "12345",
        "dob": "1968-01-15"
    }
    result = deidentify(patient_data)
    output_str = json.dumps(result["deidentifiedData"])
    assert "John Smith" not in output_str
    assert "12345" not in output_str
    assert "1968-01-15" not in output_str
```

```python
# tests/unit/test_cds.py

def test_drug_interaction_detected():
    """Should detect known drug-drug interaction"""
    result = check_drug_interaction("Warfarin", "Aspirin")
    assert result["status"] == "warning"
    assert result["severity"] == "moderate"

def test_no_interaction():
    """Should pass when no interaction exists"""
    result = check_drug_interaction("Amlodipine", "Metformin")
    assert result["status"] == "pass"

def test_allergy_cross_reactivity():
    """Should detect sulfa cross-reactivity"""
    allergies = [{"allergen": "Sulfa drugs"}]
    result = check_allergy("Sulfasalazine", allergies)
    assert result["status"] == "warning"
    assert "sulfa" in result["message"].lower()

def test_renal_dosing_egfr_45():
    """Should recommend dose adjustment for low eGFR"""
    result = check_renal_dosing("Metformin", egfr=45)
    assert result["status"] == "caution"
```

### Frontend (Jest + React Testing Library)

```typescript
// tests/DischargeSummaryEditor.test.tsx

describe('DischargeSummaryEditor', () => {
  it('displays patient information correctly', () => {
    render(<DischargeSummaryEditor patient={mockPatient} />);
    expect(screen.getByText('John Smith')).toBeInTheDocument();
    expect(screen.getByText('MRN: 12345')).toBeInTheDocument();
  });

  it('allows editing hospital course section', async () => {
    render(<DischargeSummaryEditor {...props} />);
    const editButton = screen.getByRole('button', { name: /edit/i });
    await userEvent.click(editButton);
    const textarea = screen.getByRole('textbox');
    expect(textarea).toBeInTheDocument();
  });

  it('requires attestation checkbox before signing', () => {
    render(<DischargeSummaryEditor {...props} />);
    const signButton = screen.getByRole('button', { name: /sign/i });
    expect(signButton).toBeDisabled();
  });
});
```

---

## 2️⃣ Integration Tests

### API Tests (pytest + httpx)

```python
# tests/integration/test_discharge_flow.py

@pytest.mark.asyncio
async def test_complete_discharge_workflow():
    """Test full discharge workflow from initiation to signature"""
    
    # Step 1: Login
    login_response = await client.post("/api/v1/auth/login", json={
        "email": "dr.test@hospital.org",
        "password": "testpass123"
    })
    assert login_response.status_code == 200
    token = login_response.json()["accessToken"]
    headers = {"Authorization": f"Bearer {token}"}
    
    # Step 2: Initiate discharge
    init_response = await client.post("/api/v1/discharge/initiate", 
        json={"patientId": "test-patient-id", "encounterId": "test-encounter-id"},
        headers=headers
    )
    assert init_response.status_code == 202
    workflow_id = init_response.json()["workflowId"]
    
    # Step 3: Poll for completion
    for _ in range(30):
        status_response = await client.get(
            f"/api/v1/discharge/status/{workflow_id}",
            headers=headers
        )
        if status_response.json()["status"] == "ready_for_review":
            break
        await asyncio.sleep(2)
    
    assert status_response.json()["status"] == "ready_for_review"
    document_id = status_response.json()["documentId"]
    
    # Step 4: Get preview
    preview_response = await client.get(
        f"/api/v1/discharge/preview/{document_id}",
        headers=headers
    )
    assert preview_response.status_code == 200
    assert "hospitalCourse" in preview_response.json()["content"]
    
    # Step 5: Verify no PHI in AI logs (critical)
    # Check that de-identification worked
    assert preview_response.json()["patient"]["name"] == "John Smith"  # Re-identified
    
    # Step 6: Approve
    approve_response = await client.post("/api/v1/discharge/approve",
        json={
            "documentId": document_id,
            "signature": {"attestation": "I approve", "timestamp": "..."}
        },
        headers=headers
    )
    assert approve_response.status_code == 200
    assert approve_response.json()["status"] == "finalized"
```

### Database Integration

```python
# tests/integration/test_database.py

@pytest.mark.asyncio
async def test_patient_creation_and_retrieval():
    """Test patient CRUD operations"""
    # Create
    patient = await PatientService.create({
        "mrn": "TEST123",
        "firstName": "Test",
        "lastName": "Patient",
        "dateOfBirth": "1990-01-01"
    })
    assert patient.id is not None
    
    # Retrieve
    retrieved = await PatientService.get_by_id(patient.id)
    assert retrieved.mrn == "TEST123"
    
    # Cleanup
    await PatientService.delete(patient.id)
```

---

## 3️⃣ End-to-End Tests

### Browser Tests (Playwright)

```typescript
// tests/e2e/discharge.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Discharge Workflow', () => {
  
  test.beforeEach(async ({ page }) => {
    // Login
    await page.goto('/login');
    await page.fill('[data-testid="email"]', 'dr.test@hospital.org');
    await page.fill('[data-testid="password"]', 'testpass123');
    await page.click('[data-testid="login-button"]');
    await page.fill('[data-testid="mfa-code"]', '123456');
    await page.click('[data-testid="verify-mfa"]');
    await expect(page).toHaveURL('/dashboard');
  });

  test('complete discharge workflow under 10 minutes', async ({ page }) => {
    const startTime = Date.now();
    
    // Navigate to patient
    await page.click('[data-testid="patient-12345"]');
    await page.click('[data-testid="start-discharge"]');
    
    // Wait for AI generation
    await expect(page.locator('[data-testid="discharge-ready"]'))
      .toBeVisible({ timeout: 120000 });
    
    // Verify content displayed
    await expect(page.locator('[data-testid="hospital-course"]')).toBeVisible();
    await expect(page.locator('[data-testid="medications"]')).toBeVisible();
    
    // Sign
    await page.check('[data-testid="attestation-checkbox"]');
    await page.click('[data-testid="sign-button"]');
    
    // Verify success
    await expect(page.locator('[data-testid="success-message"]')).toBeVisible();
    
    const endTime = Date.now();
    const totalMinutes = (endTime - startTime) / 60000;
    expect(totalMinutes).toBeLessThan(10);
  });
});
```

---

## 4️⃣ Security Tests

| Test | Description | Tool |
|------|-------------|------|
| SQL Injection | Test all inputs for SQL injection | SQLMap/Manual |
| XSS | Test for cross-site scripting | OWASP ZAP |
| Auth Bypass | Test endpoints without token | Manual |
| PHI Leakage | Verify no PHI in AI logs | Log analysis |
| Rate Limiting | Verify rate limits enforced | Load test |

---

## 5️⃣ Test Commands

```bash
# Run all unit tests
pytest tests/unit -v --cov=app

# Run integration tests
pytest tests/integration -v

# Run E2E tests
npx playwright test

# Generate coverage report
pytest --cov=app --cov-report=html
```

---

**Next:** [10_sprint_plan.md](./10_sprint_plan.md)
