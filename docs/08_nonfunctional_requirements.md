# 📊 PrediTrain Prototype - Non-Functional Requirements
## Performance, Security, and Quality Specifications

**Version:** 1.0 | **Document:** 08 of 10

---

## NFR Categories

| Category | Requirements | Priority |
|----------|-------------|----------|
| Performance | 8 | Critical |
| Security | 10 | Critical |
| Availability | 4 | High |
| Usability | 5 | High |
| Maintainability | 4 | Medium |
| Scalability | 3 | Medium (Prototype) |

---

## 1️⃣ Performance Requirements

| ID | Requirement | Target | Measurement |
|----|-------------|--------|-------------|
| NFR-PERF-01 | API response time (P95) | < 200ms | Application metrics |
| NFR-PERF-02 | Patient list page load | < 2 seconds | Real User Monitoring |
| NFR-PERF-03 | Patient search results | < 500ms | API latency |
| NFR-PERF-04 | De-identification processing | < 5 seconds | Service metrics |
| NFR-PERF-05 | AI content generation | < 60 seconds | Service metrics |
| NFR-PERF-06 | Complete discharge workflow | < 10 minutes | End-to-end timing |
| NFR-PERF-07 | CDS validation checks | < 3 seconds | Service metrics |
| NFR-PERF-08 | Frontend initial load (LCP) | < 3 seconds | Lighthouse |

### Performance Benchmarks

```
┌────────────────────────────────────────────────────────────────┐
│                    PERFORMANCE TARGETS                          │
├────────────────────────────────────────────────────────────────┤
│                                                                 │
│   API Latency Distribution (Target):                           │
│   ├── P50: < 50ms                                              │
│   ├── P75: < 100ms                                             │
│   ├── P95: < 200ms                                             │
│   └── P99: < 500ms                                             │
│                                                                 │
│   Discharge Workflow Timeline:                                  │
│   ├── Data Aggregation:  < 3 seconds                           │
│   ├── De-identification: < 2 seconds                           │
│   ├── AI Generation:     < 60 seconds                          │
│   ├── Re-identification: < 1 second                            │
│   └── Physician Review:  5-8 minutes (human time)              │
│   ════════════════════════════════════                          │
│   TOTAL:                 < 10 minutes                           │
│                                                                 │
└────────────────────────────────────────────────────────────────┘
```

---

## 2️⃣ Security Requirements

| ID | Requirement | Implementation |
|----|-------------|----------------|
| NFR-SEC-01 | All API traffic over HTTPS (TLS 1.2+) | Nginx/Load balancer |
| NFR-SEC-02 | Passwords hashed with bcrypt (cost 12) | Backend security module |
| NFR-SEC-03 | JWT tokens signed with HS256 | JWT library |
| NFR-SEC-04 | Session timeout after 15 minutes inactivity | Redis TTL + Frontend |
| NFR-SEC-05 | MFA required for all clinical users | TOTP implementation |
| NFR-SEC-06 | PHI never sent to external AI services identifiably | De-ID service |
| NFR-SEC-07 | All PHI access logged to audit trail | Audit middleware |
| NFR-SEC-08 | Role-based access control enforced on all endpoints | RBAC middleware |
| NFR-SEC-09 | SQL injection prevention via parameterized queries | SQLAlchemy ORM |
| NFR-SEC-10 | XSS prevention via React's default escaping | React framework |

### Security Architecture

```
┌────────────────────────────────────────────────────────────────┐
│                    SECURITY LAYERS                              │
├────────────────────────────────────────────────────────────────┤
│                                                                 │
│   Transport Security:                                           │
│   ├── TLS 1.2+ for all connections                             │
│   └── Certificate validation                                    │
│                                                                 │
│   Authentication:                                               │
│   ├── Username/Password + MFA                                  │
│   ├── JWT Tokens (1-hour expiry)                               │
│   └── Refresh tokens (7-day expiry, secure storage)            │
│                                                                 │
│   Authorization:                                                │
│   ├── Role-Based Access Control (RBAC)                         │
│   │   ├── physician: full clinical access                      │
│   │   ├── nurse: read clinical, no prescribe                   │
│   │   ├── pharmacist: pharmacy view, CDS access                │
│   │   └── admin: user management only                          │
│   └── Resource-level permissions                                │
│                                                                 │
│   Data Protection:                                              │
│   ├── PHI de-identified before AI                              │
│   ├── Audit logging for all PHI access                         │
│   └── Database encryption at rest (optional for prototype)     │
│                                                                 │
└────────────────────────────────────────────────────────────────┘
```

---

## 3️⃣ Availability Requirements

| ID | Requirement | Target | Notes |
|----|-------------|--------|-------|
| NFR-AVAIL-01 | System uptime (demo environment) | 99% | Excludes maintenance |
| NFR-AVAIL-02 | Recovery Time Objective (RTO) | < 4 hours | Manual recovery acceptable |
| NFR-AVAIL-03 | Data backup frequency | Daily | PostgreSQL + MongoDB |
| NFR-AVAIL-04 | Graceful degradation on AI failure | Yes | Fallback to manual entry |

---

## 4️⃣ Usability Requirements

| ID | Requirement | Target |
|----|-------------|--------|
| NFR-USE-01 | System learnable by new user | < 30 minutes |
| NFR-USE-02 | Error messages understandable by non-technical users | 100% |
| NFR-USE-03 | Accessible to users with visual impairments (WCAG 2.1 AA) | Best effort |
| NFR-USE-04 | Consistent UI across all pages | Design system |
| NFR-USE-05 | Responsive design (desktop + tablet) | Yes |

---

## 5️⃣ Maintainability Requirements

| ID | Requirement | Target |
|----|-------------|--------|
| NFR-MAINT-01 | Code coverage by unit tests | > 70% |
| NFR-MAINT-02 | All APIs documented (OpenAPI) | 100% |
| NFR-MAINT-03 | Deployment via Docker Compose | Yes |
| NFR-MAINT-04 | Environment configuration via .env | Yes |

---

## 6️⃣ Scalability Requirements (Future)

| ID | Requirement | Prototype | Production |
|----|-------------|-----------|------------|
| NFR-SCALE-01 | Concurrent users | 10 | 1,000 |
| NFR-SCALE-02 | Patients in database | 1,000 | 1,000,000 |
| NFR-SCALE-03 | Horizontal scaling | No | Yes (K8s) |

---

## 7️⃣ Compliance Requirements (Prototype)

| ID | Requirement | Status |
|----|-------------|--------|
| NFR-COMP-01 | PHI de-identified before AI processing | ✅ Implemented |
| NFR-COMP-02 | Audit trail for all PHI access | ✅ Implemented |
| NFR-COMP-03 | MFA for clinical access | ✅ Implemented |
| NFR-COMP-04 | Role-based access control | ✅ Implemented |
| NFR-COMP-05 | Data encryption at rest | 🟡 Optional (production) |
| NFR-COMP-06 | BAA with AI providers | 🟡 Production only |

---

**Next:** [09_test_strategy.md](./09_test_strategy.md)
