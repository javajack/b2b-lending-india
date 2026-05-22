---
title: "5.5 Workflow and rules engines"
description: Workflow engine choice (Camunda / Temporal / Flowable / custom); rule engine (Drools / decision tables / custom).
sidebar:
  order: 6
---

## Workflow engine

Lending has **many long-running, branching, recoverable workflows**: application lifecycle, sanction-to-disbursement saga, collection lifecycle, restructuring approval, settlement cycles, periodic KYC refresh.

Building these as ad-hoc state machines in services becomes unmaintainable past `5 – 10` flows. Use a dedicated workflow engine.

### Options

| Engine | Strengths | Weaknesses |
| --- | --- | --- |
| **Temporal** (`temporal.io`) | Code-first; durable execution; great DX; rich SDKs (Java, Go, TS); modern | Operational complexity for self-host; SaaS cost |
| **Camunda 8 (Zeebe)** | BPMN visual modelling; good for business-analyst collaboration; mature | Workflow-as-XML; learning curve; some operational complexity |
| **Camunda 7** | BPMN, embeddable inside JVM monolith; widely used in fintech | Older paradigm; EE features in commercial edition |
| **Flowable** | BPMN engine; embeddable; Apache 2 | Smaller ecosystem |
| **Apache Airflow** | Scheduled DAGs; data engineering | Wrong fit for transactional workflows |
| **Custom (state machine in code)** | Simple at start | Becomes a maintenance burden quickly |

### Recommendation

For a Java / Spring shop with mixed transactional and long-running workflows:

- **MVP**: **Camunda 7 embeddable** inside the modular monolith. Low ops, BPMN, familiar to Java fintech teams. Or **Temporal** if the team is comfortable with code-first.
- **Production at scale**: migrate to **Temporal** if engineering culture is code-first; stay with Camunda if BPMN visual modelling is highly valued.

### What goes into the workflow engine

- **Sanction-to-disbursement saga** (multi-step, multi-module).
- **Application lifecycle** (state machine with queries, KYC, decision, manual review).
- **Co-lending allocation + booking handoff** (with retries for partner failures).
- **Settlement cycles** (periodic, with compensation on failure).
- **Collection cycle** per case.
- **Restructuring approval** workflow.
- **DLG invocation** pipeline.
- **Onboarding due-diligence** workflows for partners / vendors.

### What does NOT go into workflow engine

- Per-event handlers (kept in module code).
- Sub-second decisioning (the workflow engine is for orchestration, not hot path).

## Rule engine

Underwriting policy is **rules-heavy** and **changes frequently**. Encoding rules in service code locks domain users out and slows iteration.

### Options

| Engine | Strengths | Weaknesses |
| --- | --- | --- |
| **Drools** | Mature, BPMN+rules from Camunda's old stack; rule-language (DRL) | Heavy, JVM-only, learning curve |
| **JSON Logic / json-logic-java** | Lightweight; rule-as-JSON | Limited expressiveness for complex rules |
| **OpenL Tablets** | Decision tables in Excel format | Niche; Excel-centric |
| **Spring Expression Language (SpEL)** | Lightweight, JVM-native | Not a real rule engine; limited rule management |
| **Custom DSL** | Domain-tailored | Cost to build; maintenance |
| **Decision tables in DB** | Simplest; product team can edit | No version control built-in unless you add |

### Recommendation

For a lending platform with `100 – 500` rules across products / partners / channels, mixed structure:

- **MVP**: **Decision tables in DB + simple JSON Logic** for rule expressions. Editable by ops; version-controlled at table-row level; sandbox via separate DB / staging.
- **Production**: **Drools** if rule complexity grows substantially and rule-engineer hiring is feasible. Otherwise keep the JSON-Logic + decision-table approach with strong tooling around it (sandbox, versioning, audit).

### Rule lifecycle

1. Domain user proposes rule edit in admin console.
2. System generates a draft rule version.
3. Sandbox test against historical applications.
4. Champion-challenger run if requested.
5. Approve + effective date.
6. Production deploy.
7. Per-application execution records exact rule version used.

### Rule trace

Every decision_run captures the **full rule trace** — every rule evaluated, input, intermediate, output, contribution. Stored as JSON for audit / borrower explainability / model performance monitoring.

## Worked example

A typical sanction-to-disbursement workflow combines both engines:

```
[Workflow: SanctionToDisbursement]
  ↓
  1. Wait for kfs.acknowledged event
  ↓
  2. Trigger document generation
     ↓
     [Rule engine: AgreementVersion selection]
     ↓ generates doc IDs
  ↓
  3. Trigger eSign multi-signer flow
     ↓ (long-running; days possible)
  ↓
  4. Trigger eStamp
  ↓
  5. Wait for mandate.active
  ↓
  6. Run pre-disbursement checklist
     ↓
     [Rule engine: PreDisbursementChecks per product]
     ↓
     - if pass: proceed
     - if fail: route to ops queue (workflow waits)
  ↓
  7. Trigger disbursement (sync to payout rail)
  ↓
  8. On utr.captured: emit loan.activated
  ↓
  9. (Workflow complete)

Compensation on failure: revoke documents / cancel mandate / notify.
```

## Operational considerations

- **Workflow engine HA**: if Temporal/Camunda is down, in-progress workflows pause; not data loss but ops impact.
- **Rule engine performance**: rule execution must be `< 200ms` typical for synchronous decision paths. Cache rule sets aggressively.
- **Rule deployment safety**: champion-challenger mandatory for high-impact policy changes.
