---
title: "13.8 Documentation"
description: KFS, loan agreement, DPN, PG, mandate, eSign, eStamp, archival.
sidebar:
  order: 9
---

## User stories

- As a borrower, I want to eSign all documents on my phone.
- As a compliance officer, I want every issued doc archived with audit-grade integrity.
- As an analyst, I want the evidence package on demand.

## API requirements

- `POST /documents/{type}/generate`.
- `POST /esign/sessions`, `GET /esign/sessions/{id}`.
- `POST /estamp/sessions`.
- `POST /mandates/create`.
- `GET /loans/{id}/evidence-package`.

## Data model

- `template`, `issued_document`, `esign_session`, `estamp_session`, `mandate`, `evidence_package`.

## UI screens

- Borrower: KFS view + acknowledge, agreement eSign flow.
- Admin: template management.
- Analyst: evidence package retrieval.

## Backend services

- Document service.
- eSign orchestration.
- eStamp orchestration.
- DMS / archival.

## External integrations

- Leegality / Digio / SignDesk / SHCIL.

## Test cases

- KFS generated in chosen language.
- Multi-signer eSign flow.
- eStamp issued per state.
- Mandate ack received.
- Evidence package assembled.

## Edge cases

- Aadhaar OTP fail → alternate vendor.
- Multi-signer dropout.
- eStamp state-unavailable.
- Template version drift between issuance and re-print.

## Acceptance criteria

- KFS issued + acknowledged for every loan.
- eSign success `> 90%` first-attempt with fallback.
- Mandate active before disbursement.
- Evidence package retrievable within minutes.
