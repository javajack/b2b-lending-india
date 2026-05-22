---
title: "5.3 Core data model"
description: Every entity from the product modules, with key fields, relations, and storage strategy. PostgreSQL schemas per module; event sourcing for accounting-affecting entities.
sidebar:
  order: 4
---

## Storage strategy

- **PostgreSQL** as the primary OLTP store.
- **One logical schema per module** (acquisition, application, kyc, ingestion, ...). Cross-schema access only via service APIs, not direct joins.
- **Event sourcing** for accounting-affecting entities (loans, repayments, charges, classifications). Current state is a materialised view of events.
- **Object storage (S3)** for documents, raw vendor responses, evidence packages.
- **Vault / KMS** for sensitive PII; tokens in main DB, clear text only via authorised service.

## Core entities

The full list of entities below maps `1:1` with the product modules in [Section 3](/b2b-lending-india/03-product-modules/). Each lists the important fields and relations.

### Borrower / business

#### `borrower`

Top-level identity of a customer.

- `id`, `created_at`, `updated_at`.
- `type` — individual / proprietorship / partnership / llp / pvt_ltd / pub_ltd / huf / trust / society.
- `display_name`.
- `primary_mobile_token`, `primary_email_token`.
- `pan_token`.
- `kyc_status`, `risk_category` (low / medium / high).
- `created_via_channel_id`.

#### `business_entity`

For non-individual borrowers.

- `id`, `borrower_id` FK.
- `legal_name`, `trade_name`.
- `gstin_token`, `udyam_no`, `cin_or_llpin`.
- `pan_token`.
- `date_of_incorporation`, `date_of_commencement`.
- `industry_nic_code`, `business_sub_category`.
- `registered_address`, `principal_place_address`, `operational_locations[]`.
- `annual_turnover_self_declared`, `turnover_validated_from_gst`.
- `num_employees`, `business_vintage_years`.
- `working_capital_cycle_days_estimated`.

#### `promoter`

Natural persons controlling / representing the entity.

- `id`, `business_entity_id` FK.
- `name`, `dob`, `gender`, `nationality`.
- `pan_token`, `aadhaar_ref_token`.
- `mobile_token`, `email_token`.
- `role` — director / partner / proprietor / authorised signatory.
- `shareholding_pct`.
- `permanent_address`, `current_address`.
- `kyc_status`, `kyc_method`.
- `din_or_pin` (for directors).

#### `beneficial_owner`

For entities with shareholding above thresholds; recursive graph.

- `id`, `business_entity_id`, `parent_bo_id` (nullable for ultimate BO).
- `bo_natural_person_promoter_id` (FK to `promoter`).
- `ownership_pct_direct`, `ownership_pct_effective`.
- `verification_status`.

### Channel and attribution

#### `channel`

- `id`, `type` (direct / dsa / ca / anchor / embedded / partner), `name`.

#### `partner` (under channel)

- `id`, `channel_id`, `name`, `agreement_ref`.
- `kyc_status`.

#### `sub_agent`

- `id`, `partner_id`, `name`.

#### `lead`

- `id`, `created_at`, `borrower_pan_token`, `mobile_token`.
- `channel_id`, `partner_id`, `sub_agent_id`, `campaign_id`.
- `utm_source`, `utm_medium`, `utm_campaign`.
- `status`, `stage`.

### Application

#### `application`

- `id`, `borrower_id` FK, `created_at`, `updated_at`.
- `status` — draft / submitted / under_review / approved / declined / withdrawn / disbursed.
- `lead_id`, `channel_id`, `partner_id`, `sub_agent_id`.
- `loan_product_id`, `loan_amount_sought`, `tenure_sought`, `purpose_code`.
- `decision_engine_decision_id` (FK, nullable).
- `sanction_id` (FK, nullable).
- `application_version`.

#### `application_section_data`

- `application_id`, `section_name`, `data_json`, `last_saved_at`.

#### `existing_debt`

- `id`, `application_id`, `lender`, `outstanding`, `emi`, `tenure`, `vintage`.

#### `application_bank_account`

- `id`, `application_id`, `bank`, `ifsc`, `account_number_token`, `account_type`, `is_collection`, `is_disbursement`, `verified_via_penny_drop`.

#### `consent`

- `id`, `borrower_id`, `purpose`, `data_categories[]`.
- `granted_at`, `expires_at`, `revoked_at`.
- `version_of_policy`, `ip`, `device_fingerprint`.
- `vendor` (e.g., AA name), `vendor_consent_ref`.

#### `document` (uploaded)

- `id`, `application_id` or `loan_id`, `type`, `vendor_or_borrower_source`.
- `object_store_uri`, `hash`.
- `uploaded_at`, `verified_at`, `verified_by`.

### KYC / KYB

#### `kyc_record`

- `id`, `promoter_id` or `proprietor_id`.
- `method` (vcip / aadhaar_offline / digilocker / in_person).
- `ovd_type`, `ovd_proof_id` FK.
- `ckyc_kin`, `ckyc_uploaded_at`, `ckyc_status`.
- `sanctions_screen_id` FK.
- `verified_at`, `next_refresh_due_at`.

#### `kyb_record`

- `id`, `business_entity_id` FK.
- `gstin_verification_id`, `udyam_verification_id`, `mca_verification_id`.
- `bo_graph_root_id`.
- `verified_at`, `next_refresh_due_at`.

#### `vcip_session`

- `id`, `kyc_record_id`, `vendor`.
- `started_at`, `completed_at`, `outcome`.
- `recording_uri`, `geo_tag_lat`, `geo_tag_lon`.

#### `sanctions_screen`

- `id`, `subject_type` (person / entity), `subject_id`.
- `vendor`, `screened_at`, `hits[]`.
- `disposition` (clear / false_positive / refer / decline), `disposition_by`.

### Data ingestion

#### `data_pull`

- `id`, `borrower_id`, `data_type` (bank / gst / mca / bureau / tally / aa / itr).
- `vendor`, `consent_ref`, `requested_at`, `completed_at`.
- `status`, `raw_object_uri`, `parsed_object_uri`.

#### `bank_statement`

- `id`, `borrower_id`, `account_ref`, `period_start`, `period_end`.
- `parser_vendor`, `parser_version`.
- `parsed_metrics_json` (ABB, MAB, turnover, bounces, EMIs, etc.).
- `transactions_object_uri` (per-transaction; usually large; in object store).

#### `gst_report`

- `id`, `business_entity_id`, `gstin`, `period_start`, `period_end`.
- `pulled_at`, `vendor`.
- `gstr1_metrics_json`, `gstr3b_metrics_json`, `gstr2a_metrics_json`.

#### `tally_export`

- `id`, `business_entity_id`, `uploaded_at`, `object_uri`.
- `parsed_at`, `parsed_metrics_json` (P&L, BS, ageing, inventory, top debtors, top creditors).

#### `bureau_report`

- `id`, `subject_type` (person / entity), `subject_id`.
- `cic` (cibil / experian / equifax / crif).
- `report_type` (consumer / commercial / msme).
- `pulled_at`, `score`, `parsed_object_uri`, `enquiry_id_at_cic`.

### Decisioning

#### `policy`

- `id`, `product_id`, `partner_id` (nullable), `version`.
- `effective_from`, `effective_to`.
- `rules_json` or `rules_dsl_object_uri`.
- `created_by`, `approved_by`.

#### `decision_run`

- `id`, `application_id`, `policy_version_id`.
- `inputs_snapshot_uri`, `outputs_json`, `trace_uri`.
- `decision` (approve / decline / refer / defer), `reason_codes[]`.
- `recommended_sanction_amount`, `recommended_tenure`, `recommended_rate`.
- `risk_grade`.
- `started_at`, `completed_at`.

#### `deviation`

- `id`, `decision_run_id`, `reason`, `requested_by`, `requested_at`.
- `approved_by`, `approved_at`, `status`.

### Sanction and offer

#### `offer`

- `id`, `decision_run_id`, `valid_until`.
- `amount`, `tenure`, `rate`, `fees_json`.
- `accepted_at`, `accepted_via`.

#### `sanction`

- `id`, `application_id`, `offer_id`, `sanctioned_at`, `sanctioned_by`.
- `amount`, `tenure`, `rate`.
- `conditions_json`.

### Documentation

#### `template`

- `id`, `name`, `type`, `language`, `product_id` (nullable), `partner_id` (nullable).
- `version`, `body_uri`.

#### `issued_document`

- `id`, `loan_id` or `sanction_id`, `template_version_id`.
- `generated_at`, `object_uri`.

#### `esign_session`

- `id`, `document_id`, `signer_promoter_id`.
- `vendor`, `started_at`, `completed_at`.
- `aadhaar_esign_txn_ref`, `audit_uri`.

#### `mandate`

- `id`, `loan_id` or `application_id`, `type` (nach / enach / upi_autopay).
- `vendor`, `npci_ref`, `status` (pending / active / cancelled).
- `borrower_account_id`, `max_debit_amount`, `frequency`, `valid_from`, `valid_to`.

### Disbursement

#### `disbursement_instruction`

- `id`, `loan_id`, `created_at`, `approved_at`, `executed_at`.
- `amount`, `to_account_token`, `to_ifsc`, `to_account_name`.
- `purpose`, `co_lender_share_json` (for co-lent).
- `utr`, `status`.

### LMS (event-sourced)

#### `loan_account`

- `id`, `borrower_id`, `sanction_id`, `product_id`.
- `activated_at`, `closed_at`.
- `current_outstanding`, `current_classification` (derived from events).

#### `loan_event`

Append-only.

- `id`, `loan_id`, `event_type`, `event_at`, `posted_at`.
- `event_payload_json`.
- `idempotency_key`.

#### `schedule_line`

- `id`, `loan_id`, `due_date`, `principal_due`, `interest_due`, `total_due`.
- `paid_principal`, `paid_interest`, `paid_at`.

#### `repayment`

- `id`, `loan_id`, `received_at`, `amount`.
- `source` (nach / upi_autopay / bank_transfer / pg / qr).
- `allocation_json` (breakdown).
- `reconciled_with` (sponsor bank ref).

#### `charge`

- `id`, `loan_id`, `type`, `amount`, `levied_at`.
- `gst_invoice_id`.

#### `classification_snapshot`

- `id`, `loan_id`, `date`, `class` (standard / sma_0 / sma_1 / sma_2 / npa / sub / doubt / loss).
- `dpd_days`, `principal_overdue`, `interest_overdue`.

#### `provision`

- `id`, `loan_id`, `date`, `class`, `provision_amount`.

#### `writeoff`

- `id`, `loan_id`, `approved_at`, `approved_by`, `amount`, `reason`.

### Collections

#### `collection_case`

- `id`, `loan_id`, `opened_at`, `closed_at`.
- `current_bucket`, `assigned_to`.

#### `collection_call` / `field_visit` / `ptp` / `settlement_offer` / `legal_notice`

As described in [3.K](/b2b-lending-india/03-product-modules/k-collections/).

### Co-lending

#### `partner_lender`

- `id`, `name`, `master_co_lending_agreement_ref`.
- `escrow_account_id`, `mis_format_config`.

#### `partner_policy`

- `id`, `partner_lender_id`, `version`.

#### `loan_allocation`

- `id`, `loan_id`, `partner_lender_id`.
- `originator_share_pct`, `partner_share_pct`.
- `originator_share_outstanding`, `partner_share_outstanding`.

#### `dlg_agreement`

- `id`, `partner_lender_id`, `pool_definition`.
- `dlg_amount`, `instrument` (cash / fd / bg), `instrument_ref`.
- `valid_from`, `valid_to`.

#### `settlement`

- `id`, `partner_lender_id`, `period`, `direction` (to_partner / to_originator).
- `amount`, `breakdown_json`, `executed_at`, `bank_ref`.

### Accounting

#### `gl_account`

- `id`, `code`, `name`, `type`.

#### `gl_posting`

- `id`, `transaction_date`, `description`.
- `entries[]` — debit / credit per gl_account.

#### `gst_invoice`

- `id`, `loan_id`, `charge_id`, `borrower_id`.
- `invoice_no`, `invoice_date`, `taxable_value`, `gst_value`, `total`.

### Admin and audit

#### `user` / `role` / `permission` / `tenant`

#### `audit_event`

- `id`, `actor_user_id`, `actor_service_id`, `action`, `resource_type`, `resource_id`.
- `before_state_json`, `after_state_json`.
- `request_ip`, `request_user_agent`, `timestamp`.
- `hash_chain` (for integrity).

## Relations summary

```
borrower 1 — N application
borrower 1 — 1 business_entity (for non-individual)
business_entity 1 — N promoter
business_entity 1 — N beneficial_owner
application 1 — 1 sanction
application 1 — N decision_run
sanction 1 — 1 loan_account
loan_account 1 — N loan_event
loan_account 1 — N schedule_line
loan_account 1 — N repayment
loan_account 1 — N charge
loan_account 1 — 1 loan_allocation (for co-lent)
partner_lender 1 — N loan_allocation
partner_lender 1 — N dlg_agreement
```

## Storage detail

- **PostgreSQL** for everything above except large raw artefacts.
- **Object store (S3 with versioning + Object Lock)** for:
  - Raw vendor responses (BSA PDF parsed JSON, GST report XML, bureau XML, Tally backup).
  - Documents (sanction, KFS, agreement, DPN, PG, NACH).
  - V-CIP recordings.
  - Evidence packages.
  - Audit log archives.
- **Vault / KMS** for clear-text PII (PAN, Aadhaar, mobile, email, bank account).
- **Redis** for cache (decision-engine policy cache, bureau-report cache with TTL).
- **OpenSearch** for log indexing and free-text search of cases / documents.
- **Kafka** for the event bus.
- **Data warehouse** (Snowflake / Redshift / BigQuery / ClickHouse) — read replica for analytics; not OLTP source of truth.
