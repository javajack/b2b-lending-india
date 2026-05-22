---
title: "13.12 Co-lending"
description: Partner onboarding, policy mapping, allocation, MIS, settlement, DLG, reporting.
sidebar:
  order: 13
---

## User stories

- As an admin, I want to onboard a new partner with their policy configuration.
- As a system, I want each co-lent loan correctly split and booked.
- As a partner, I want daily MIS in my preferred format.
- As an ops user, I want settlement to reconcile cleanly.

## API requirements

- See [7.3 Co-lending APIs](/b2b-lending-india/07-co-lending-deep-dive/apis-and-contracts/) for the full contract.

## Data model

- `partner_lender`, `partner_policy`, `loan_allocation`, `co_lending_agreement`, `pool`, `dlg_agreement`, `settlement_batch`, `buyback_event`.

## UI screens

- Admin: partner setup, policy mapping.
- Ops: settlement dashboard, exception queue.
- Partner: portfolio MIS portal.

## Backend services

- Co-lending allocation service.
- Settlement service.
- DLG monitoring service.

## External integrations

- Partner systems (API / SFTP).
- Sponsor bank escrow.

## Test cases

- Dual-policy execution.
- Loan split correctly per ratio.
- Daily MIS file generated and submitted.
- Settlement matches expected per period.
- DLG cap monitored.

## Edge cases

- Partner approval delay.
- Partner cap exhausted mid-batch.
- Reconciliation dispute.
- DLG cap approached / breached.

## Acceptance criteria

- One partner live end-to-end.
- Daily MIS + settlement automated.
- Reconciliation exception rate `< 0.5%`.
- DLG cap monitored daily.
