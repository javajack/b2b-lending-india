---
title: "5.4 Events and async"
description: Event bus, async processing, idempotency, retries, DLQ, schema management, event sourcing for accounting-affecting flows.
sidebar:
  order: 5
---

## Why events

Lending is inherently event-driven — sanction triggers documentation, documentation triggers disbursement, disbursement triggers LMS activation, every repayment triggers ledger updates and classification. Modeling these as **synchronous chains** is fragile (one slow downstream → all blocked) and unauditable.

Events give you:

- **Loose coupling** between modules.
- **Audit trail** by default (events are immutable).
- **Replay capability** for reconciliation and recovery.
- **Easy fan-out** to new consumers (analytics, partner, audit).

## Event bus choice

- **Kafka (MSK on AWS, or self-managed)**: industry standard, partitioning, ordering guarantees per partition, large ecosystem.
- **RabbitMQ**: simpler operations; lower throughput; better for command-pattern.
- **AWS SQS + SNS**: managed; simpler than Kafka; less throughput.

For this platform, **Kafka** is recommended once volume exceeds `~1000 events/sec`. At MVP, **RabbitMQ or SQS+SNS suffices** and reduces operational overhead.

## Event taxonomy

Events are namespaced by module:

- `application.created`
- `application.submitted`
- `kyc.individual.completed`
- `kyb.entity.completed`
- `data.bank_statement.parsed`
- `data.gst.pulled`
- `data.bureau.pulled`
- `decision.run.completed`
- `decision.approved` / `decision.declined` / `decision.referred`
- `deviation.approved`
- `sanction.issued`
- `document.generated`
- `kfs.acknowledged`
- `esign.completed`
- `mandate.active`
- `disbursement.executed`
- `loan.activated`
- `accrual.posted`
- `repayment.received` / `repayment.allocated`
- `bounce.received`
- `classification.changed`
- `provision.computed`
- `loan.closed`
- `lender_share.posted` (co-lending)
- `settlement.completed`
- `dlg.invoked`
- `audit.event` (cross-cutting)

## Schema management

- Every event has a schema in a **schema registry** (Confluent Schema Registry, AWS Glue Schema Registry, or homegrown).
- **JSON Schema or Avro** with backward-compatibility rules.
- Schemas versioned; consumers tolerate optional new fields.

## Idempotency

Every event-producing API call carries an **idempotency key** (UUID); every consumer dedupes by key.

Internal pattern:

- Producer: include `idempotency_key` in event metadata; equal to the request's idempotency key.
- Consumer: maintains `seen_idempotency_keys` table per consumer per topic; check + insert + process atomically.

## Retries and DLQ

- **Transient failures** (network, vendor 5xx) → retry with exponential backoff.
- **Permanent failures** (schema mismatch, business-rule violation) → dead-letter queue (DLQ).
- **DLQ inspection UI** for ops to triage and re-process.
- **Alerting** on DLQ size growth.

## Ordering and partitioning

For events that need ordering (e.g., all repayments on the same loan), partition by `loan_id`. Kafka guarantees order within a partition.

## Event sourcing for accounting flows

Loan-affecting writes (disbursement, accrual, repayment, charge, classification, write-off) are **append-only events** on the `loan_event` table (and emitted on Kafka).

Current state (`current_outstanding`, `current_classification`) is **derived** via projections. The projection is fed by the event stream.

Benefits:

- **Auditability** — every state change is explicit and immutable.
- **Time travel** — query the loan's state at any past timestamp.
- **Reconciliation** — replay against an alternate projection to verify.

Cost:

- **Complexity** — projections must be carefully built.
- **Storage** — events accumulate.
- **Skill** — event-sourcing patterns require team discipline.

Recommendation: **event source the LMS module from day 1**; other modules use simpler state-machine patterns.

## Common patterns

### Outbox

Producers write event records to an **outbox** table in the same transaction as the business change. A separate process publishes from outbox to bus. Avoids dual-write inconsistency.

### Saga

For multi-step workflows that span modules (sanction → docs → disbursement), use **sagas** orchestrated by the workflow engine ([5.5](/b2b-lending-india/05-architecture/workflow-and-rules-engines/)). Saga handles compensating actions on failure.

### CQRS (selective)

Read models distinct from write models. Useful for high-read entities (borrower view, loan view) where reads dominate writes.

## Observability

- **Event lag** monitoring — consumer lag per topic.
- **Throughput** per topic and per consumer.
- **DLQ size** alerts.
- **Schema-incompatibility** alerts.
- **Per-event tracing** via distributed-tracing IDs propagated through events.
