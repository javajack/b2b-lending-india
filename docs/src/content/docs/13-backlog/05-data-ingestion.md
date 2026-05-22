---
title: "13.5 Data ingestion"
description: Bank statement (PDF + AA), GST returns, Tally, MCA, bureau, invoices, periodic refresh.
sidebar:
  order: 6
---

## User stories

- As a borrower, I want to authorise my bank data via AA in one click.
- As an analyst, I want all data from a borrower in one data-room view.
- As a system, I want to refresh GST and bank data automatically for active borrowers.

## API requirements

- `POST /data/aa/consent-request`, `POST /data/aa/fetch`.
- `POST /data/bank-statement/upload`.
- `POST /data/gst/pull`.
- `POST /data/tally/upload`.
- `POST /data/mca/fetch`.
- `POST /data/bureau/pull`.
- `GET /borrowers/{id}/data-room`.

## Data model

- `data_pull`, `bank_statement`, `gst_report`, `tally_export`, `bureau_report`, `mca_snapshot`, `invoice`.

## UI screens

- Borrower: AA consent flow; PDF upload; GST OTP.
- Analyst: data room with cross-source highlights and reconciliation flags.

## Backend services

- Ingestion orchestration service.
- Per-source adaptors (AA, BSA, GST, MCA, bureau, Tally).
- Normalisation service.

## External integrations

- Setu / FinBox AA, Perfios / FinBox BSA, Cygnet / Webtel GSP, Karza / Probe42 MCA, all 4 CICs.

## Test cases

- AA fetch successful and persisted.
- PDF parse and stored.
- GST returns parsed; metrics extracted.
- Bureau pull cached, not duplicated.
- Periodic refresh job runs.

## Edge cases

- Tampered PDF flagged.
- AA partial data — some accounts not selected.
- GST not filed for recent period.
- Bureau no-hit.

## Acceptance criteria

- AA fetch success `> 90%`.
- PDF parse success `> 90%`.
- All data persisted to data room within `5 minutes` of successful pull.
- Periodic refresh on schedule.
