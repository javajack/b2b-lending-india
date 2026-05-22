---
title: "5.7 Security, IAM, audit"
description: SSO, MFA, RBAC, secrets, encryption, PII tokenisation, audit log integrity, RBI IT-MD alignment.
sidebar:
  order: 8
---

## Identity and access

### SSO

- **SSO** for all internal users (employees, analysts, admins) via Google Workspace / Microsoft Entra ID / Okta.
- **OIDC** to the platform's auth service.
- **No local passwords** for internal users.

### MFA

- **MFA mandatory** for every internal user, every login.
- **TOTP** preferred; hardware keys for privileged accounts.

### RBAC

- **Role library** modelled to operations — borrower-ops, credit-analyst, credit-supervisor, ops-supervisor, collections-agent, collections-supervisor, compliance-officer, internal-auditor, admin, etc.
- **Permissions** granular — read / write / approve / delete; scoped to module + entity + status.
- **Periodic access review** — quarterly per IT MD; system surfaces user-permission matrix for review.

### Joiner / mover / leaver

- New user → request → manager approval → provisioning via SSO.
- Role change → access review for new role.
- Leaver → access revoked across all systems immediately; audit confirms.

### Borrower auth

- **Mobile-OTP + Aadhaar** at onboarding.
- **MPIN / biometric** for borrower portal (if mobile app).
- **OAuth-style consent flow** for embedded scenarios.

### Partner auth

- **mTLS** for partner API integrations.
- **API key + signed request** for additional authentication.
- **Per-partner credentials** rotated periodically.

## Secrets management

- **Vault** (HashiCorp Vault) or **AWS Secrets Manager** / **KMS**.
- **No secrets in code**, in env files committed to repo, or in container images.
- **Automatic rotation** for vendor API keys where vendor supports.
- **Audit log** of every secret read.

## Encryption

- **In transit**: TLS 1.2+ for all external; mTLS for internal between trusted services in production.
- **At rest**: 
  - DB: AES-256 with KMS-managed keys.
  - Object store: SSE-KMS.
  - Backups: encrypted.
- **PII tokenisation**: PAN, Aadhaar, mobile, email, bank account stored as opaque tokens in main DB; clear text only via authorised PII service.

## PII handling

- **PII vault** as a separate service.
- **Tokenisation API** — incoming PII converted to token; clear-text stored encrypted in vault.
- **Detokenisation API** — only callable by services with explicit need; every call logged.
- **Masking in logs** — log scrubbers strip PII from any log lines.
- **Masking in dashboards** — non-need-to-know roles see masked values.

## Audit log

- **Every state-affecting action** logged with: timestamp, actor, action, resource, before-state, after-state, IP, user agent.
- **Hash chain** — each audit event includes a hash of the previous event; tampering detectable.
- **Immutable storage** — Object Lock on S3 bucket for long-term retention.
- **Searchable** — OpenSearch index on audit metadata; raw events in object store.
- **Retention** — per regulatory requirement (typically `8 – 10` years for lending data; longer for some).

## Application security

- **Secure SDLC** — security review at design, code review with security checklist, SAST in CI, DAST in pre-prod, SCA (dependency vulns) continuous.
- **Annual external pen test** — per IT MD.
- **Bug bounty programme** at scale (recommended; not mandatory).
- **Vulnerability management** — defined SLAs per severity.
- **Container security** — image scanning, signing, minimal base images.

## Infrastructure security

- **Network segmentation** — public / DMZ / private / restricted.
- **Bastion + SSH-via-SSO** only for admin access; no direct SSH from public.
- **Egress control** — outbound traffic to vendors via egress proxy with allowlist.
- **Endpoint security** — managed endpoints for employees; data-loss-prevention controls.
- **SIEM / SOC** — log aggregation; threat detection; 24×7 on-call (internal or outsourced) for production incidents.

## Incident response

- **Runbook** per incident type — security, vendor, infrastructure, data-quality, regulatory.
- **On-call rotation**.
- **Severity classification**.
- **Material cyber incident** reported to RBI within **`<= 6 hours`** per IT MD + CERT-In direction.
- **Post-incident review** — RCA, preventive, learnings shared.

## Cloud-specific

- **Multi-account / multi-tenant** isolation — prod / pre-prod / dev separate accounts.
- **AWS Organisations** / equivalents for centralised guardrails.
- **Cloud-config drift detection**.
- **IaC** (Terraform) for everything; manual changes prohibited.
- **GuardDuty / Security Hub** continuous monitoring.

## RBI IT MD alignment

Every control above maps to a clause in the RBI IT MD (Nov 2023). Maintain a **control mapping document** — RBI clause × platform control × evidence — for audit.

## What's intentionally out of scope of this page

- ISO 27001 certification — recommended at year 2 once stable.
- SOC 2 — relevant if SaaS productisation occurs.
- PCI DSS — only if card-data is handled (payment gateway abstracts this; usually out of scope for the lender).
- HIPAA / others — not applicable to Indian lending.
