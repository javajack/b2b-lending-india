---
title: "13.11 Collections"
description: Reminders, NACH cycle, dialer, field agent, PTP, settlement, legal.
sidebar:
  order: 12
---

## User stories

- As a borrower, I want reminders before due dates.
- As a collection agent, I want a clear queue and call recording.
- As a supervisor, I want to monitor agent productivity and compliance.
- As a CRO, I want bucket roll-rate visibility.

## API requirements

- `POST /collections/reminders` (or scheduled).
- `POST /collections/calls`, `POST /collections/visits`.
- `POST /collections/ptps`, `POST /collections/settlement-offers`.

## Data model

- `collection_case`, `reminder`, `bounce`, `collection_call`, `field_visit`, `ptp`, `settlement_offer`, `agent`, `legal_notice`.

## UI screens

- Agent: queue, case detail, call disposition.
- Supervisor: agent dashboard, queue management.
- Borrower: payment links + reminder responses.

## Backend services

- Collections orchestration.
- Dialer integration.
- Field-agent app backend.

## External integrations

- Exotel / Knowlarity (dialer + recording).
- SMS / WhatsApp / IVR.
- Payment links via gateway.

## Test cases

- Reminder cadence triggered.
- Bounce auto-escalates to soft.
- PTP captured + auto-reminder.
- Settlement offer flow with approvals.

## Edge cases

- Borrower disputes — pause aggressive collection.
- Agent fails to disclose identity → compliance flag.
- Multi-loan borrower in delinquency.
- Co-lent loan delinquent — partner notified.

## Acceptance criteria

- Reminder coverage `100%`.
- Agent call recording mandatory.
- PTP honour rate trackable.
- Compliance breaches zero (target).
