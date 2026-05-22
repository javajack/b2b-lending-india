---
title: "13.6 Underwriting"
description: Rule + scorecard engine, manual review, deviation, sanction proposal.
sidebar:
  order: 7
---

## User stories

- As a credit head, I want to author rules in the admin without engineering.
- As an analyst, I want to see a case with all scorecard outputs and rule traces.
- As a borrower, I want a fast yes or a clear no with a reason.
- As a CRO, I want to approve / reject deviations per the delegation matrix.

## API requirements

- `POST /decisions/run`.
- `POST /policies` (with version + sandbox).
- `POST /decisions/{id}/deviation`.
- `GET /cases/{id}`, `POST /cases/{id}/recommend`, `POST /cases/{id}/approve`.

## Data model

- `policy`, `rule`, `scorecard`, `decision_run`, `deviation`, `risk_grade`.

## UI screens

- Admin: policy editor with sandbox.
- Analyst: case view, queue, recommend, deviation request.
- Approver: deviation queue.

## Backend services

- Decision engine.
- Policy management.
- Manual review service.
- Deviation workflow.

## External integrations

- None directly (consumes data from ingestion module).

## Test cases

- Rule fires on data input.
- Sandbox replays prod app against new policy.
- Deviation routes per matrix.
- Decision trace stored.

## Edge cases

- New data mid-decision triggers re-run.
- Conflicting rules — precedence applied.
- Policy bug declines genuine borrowers — sandbox catches.
- Champion-challenger conflicting outcomes.

## Acceptance criteria

- Decision in `< 60 seconds` for full-auto path.
- Policy editable by non-engineers.
- Every decision auditable end-to-end.
- Deviation rate trackable per channel / analyst.
