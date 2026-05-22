---
title: "13.3 KYB and KYC"
description: PAN, Aadhaar offline, V-CIP, CKYC, GST / Udyam / MCA, beneficial owner, sanctions / PEP.
sidebar:
  order: 4
---

## User stories

- As a borrower, I want to complete KYC via video without visiting a branch.
- As an entity borrower, I want to map my beneficial owners once and reuse for related loans.
- As a compliance officer, I want sanctions screening to fire automatically.
- As an analyst, I want to see the CKYC record fetched for a repeat borrower so I can skip duplicate verification.

## API requirements

- `POST /kyc/individual`, `POST /kyc/vcip/schedule`, `GET /kyc/vcip/{id}`.
- `POST /kyb/entity`, `POST /kyb/{id}/bo`.
- `POST /ckyc/search`, `/download`, `/upload`, `/update`.
- `POST /sanctions/screen`.

## Data model

- `kyc_record`, `kyb_record`, `ovd_proof`, `vcip_session`, `ckyc_record`, `sanctions_screen`, `bo_node`.

## UI screens

- Borrower: KYC flow per OVD type; V-CIP session UX.
- Analyst: KYC review queue; CKYC fetch result; sanctions hit disposition.

## Backend services

- KYC orchestration service (vendor-agnostic).
- CKYC connector.
- Sanctions screening service.

## External integrations

- Karza / Signzy / IDfy / Hyperverge.
- CKYCR / CERSAI.
- Sanctions vendor (AML Watcher / World-Check).

## Test cases

- Aadhaar offline XML signature validates.
- V-CIP session record retained and accessible.
- CKYC duplicate handled by download.
- Sanctions hit triggers review queue.
- BO graph multi-tier mapping.

## Edge cases

- PAN-Aadhaar name mismatch fuzzy match.
- V-CIP fail due to network.
- CKYC API down → queue + retry.
- BO out-of-country.

## Acceptance criteria

- KYC success rate `> 90%` first-attempt.
- CKYC upload success rate `> 95%`.
- Sanctions screen on every onboarding + periodic.
- BO completeness verified before sanction.
