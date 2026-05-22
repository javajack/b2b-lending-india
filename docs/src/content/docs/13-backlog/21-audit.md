---
title: "13.21 Audit"
description: Audit log, evidence packaging, internal-audit workflows, external-audit support.
sidebar:
  order: 22
---

## User stories

- As an internal auditor, I want to query any action with full context.
- As an external auditor, I want the evidence package for any loan.
- As a system, I want every state change emitted to the audit log.

## API requirements

- `GET /audit/events?actor={a}&resource={r}&from={t}&to={t}`.
- `GET /loans/{id}/evidence-package`.

## Data model

- `audit_event` (hash-chained), `evidence_package`.

## UI screens

- Auditor console: search, drill-down.

## Backend services

- Audit service.
- Evidence-package service.

## External integrations

- None directly.

## Test cases

- Audit event emitted for every state change.
- Hash chain validates integrity.
- Evidence package retrievable per loan.
- Search supports actor / resource / time.

## Edge cases

- Audit log gap detected.
- Concurrent edits with race.

## Acceptance criteria

- Hash-chain integrity verified daily.
- Evidence package for any loan in `< 5 minutes`.
- External audit fully supportable.
