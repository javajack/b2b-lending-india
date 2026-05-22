---
title: "13.10 LMS"
description: Loan account, schedule, accrual, classification, provisioning, repayment, charges, closure.
sidebar:
  order: 11
---

## User stories

- As an ops user, I want daily classification and provisioning to run automatically.
- As a borrower, I want a clear statement showing principal, interest, fees, dues.
- As an auditor, I want every loan event traceable.

## API requirements

- `POST /loans`, `GET /loans/{id}`.
- `GET /loans/{id}/schedule`.
- `POST /loans/{id}/repayments`, `POST /loans/{id}/charges`.
- `POST /loans/{id}/prepayment`, `POST /loans/{id}/foreclose`.
- `POST /loans/{id}/restructure`.
- `POST /loans/{id}/writeoff`.
- `POST /loans/{id}/close`.
- `GET /loans/{id}/statement`.

## Data model

- `loan_account`, `loan_event` (append-only), `schedule_line`, `interest_accrual`, `charge`, `repayment`, `allocation`, `classification_snapshot`, `provision`, `restructuring`, `writeoff`, `lender_share`.

## UI screens

- Ops: loan dashboard, exception queue.
- Borrower: account view, statement, payment.

## Backend services

- LMS core.
- Daily batch (accrual, classification, provisioning).
- Repayment processor.

## External integrations

- Sponsor bank for NACH presentation + bounce file.
- Payment gateway / UPI AutoPay for borrower-initiated payments.

## Test cases

- Schedule generation per product variant.
- Daily accrual correct on weekends + holidays.
- Bounce processed, fee applied.
- Restructure downgrade per IRACP.
- Upgrade only on full clearance.

## Edge cases

- Repayment received before due date.
- Partial NACH success.
- Multi-loan borrower with mixed performance.
- GST rate change mid-loan.

## Acceptance criteria

- Daily classification runs without manual intervention.
- Schedule + accrual mathematically auditable.
- Co-lending share segregation verified.
- Statement on demand within seconds.
