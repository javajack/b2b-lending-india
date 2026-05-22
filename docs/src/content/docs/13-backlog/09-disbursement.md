---
title: "13.9 Disbursement"
description: Pre-disbursement checklist, payout, escrow, UTR tracking, reconciliation.
sidebar:
  order: 10
---

## User stories

- As an ops user, I want a single screen with all pre-disbursement checks for fast clearance.
- As a borrower, I want UTR confirmation within minutes of disbursement.
- As a co-lender, I want my share funded into the escrow and disbursed cleanly.

## API requirements

- `POST /disbursements`, `POST /disbursements/{id}/approve`, `POST /disbursements/{id}/execute`.
- `GET /disbursements/{id}/status`.

## Data model

- `disbursement_instruction`, `payout_attempt`, `utr`, `escrow_movement`.

## UI screens

- Ops: pre-disbursement checklist + execute.
- Borrower: disbursement notification.

## Backend services

- Disbursement service.
- Payout adaptor (sponsor bank API + payout aggregator).
- Escrow management (for co-lending).

## External integrations

- Sponsor bank, RazorpayX / Cashfree Payouts.

## Test cases

- Disbursement executes after all checks pass.
- UTR captured and surfaced.
- Co-lending escrow flow correctly splits and rejoins.
- Returned funds reverse loan booking.

## Edge cases

- Sponsor-bank API timeout → idempotency prevents double-payout.
- Bank account changed mid-flow.
- Co-lender's funds not yet in escrow.
- NACH not active.

## Acceptance criteria

- Disbursement latency from sanction → UTR `< 2 hours` typical.
- Daily reconciliation exception rate `< 0.5%`.
- Co-lending disbursement integrity verified.
