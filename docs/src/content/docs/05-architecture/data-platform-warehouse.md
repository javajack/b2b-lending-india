---
title: "5.6 Data platform and warehouse"
description: OLTP vs OLAP split, warehouse choice, ETL / ELT, dbt, BI layer, feature store for ML.
sidebar:
  order: 7
---

## Why a separate warehouse

OLTP (PostgreSQL) is optimised for **per-borrower / per-loan transactional reads and writes**. Analytics (cohort vintage, dashboards, board MIS, ECL, fraud analytics, model training) need **columnar storage with optimised aggregation**. Running analytics directly on OLTP kills both — analytics is slow and OLTP performance degrades.

Build the data platform from MVP. Skipping it means the analytics module is built on hacks and never recovers.

## Architecture

```
   Production OLTP (PostgreSQL multi-AZ)
        │
        │  CDC (Debezium / native logical replication)
        │  + scheduled extracts for slow-changing
        ▼
   Raw / Bronze layer in warehouse
        │
        │  dbt (or Spark) transforms
        ▼
   Cleansed / Silver layer
        │
        │  dbt models
        ▼
   Modelled / Gold layer (star schemas, aggregates)
        │
        ├── BI tool (Metabase / Superset / Looker / Tableau)
        ├── Operational dashboards
        ├── Compliance reports
        ├── Board MIS
        └── ML feature store
```

## Warehouse choice

| Option | Best for | Cost shape |
| --- | --- | --- |
| **Snowflake** | Best balance of DX, perf, ops | Compute-credit + storage |
| **Amazon Redshift** | AWS-native; tight integration | Cluster cost |
| **Google BigQuery** | GCP; serverless; pay-per-query | Query cost (can surprise) |
| **ClickHouse (managed or self-hosted)** | Very fast on large volumes; self-host attractive | Lower cost at scale; ops effort |
| **PostgreSQL + extensions (Citus, etc.)** | Smallest scale | Familiar but limited at scale |

For India NBFC starting at `₹30 Cr` book → `₹500 Cr` over 3 years: **Snowflake or ClickHouse** are the right sustained choices. ClickHouse if cost-sensitive and ops capacity exists; Snowflake if speed-of-delivery matters more.

## ETL / ELT

- **CDC (Change Data Capture)** from PostgreSQL using Debezium → Kafka → warehouse.
- For events on Kafka (loan_event, repayments, classifications), pipe directly to warehouse (Bronze).
- For occasional batch (vendor MIS files, bank statements), scheduled batch jobs.

## dbt

Use **dbt** (data build tool) for SQL-based transformations from Bronze → Silver → Gold.

- Versioned models in git.
- Tested with assertions.
- Lineage visible.
- Standard practice in modern analytics teams.

## BI

- **Metabase** for self-serve dashboards; lowest TCO; broad usability.
- **Superset** for self-host alternative.
- **Looker / Tableau / PowerBI** for enterprise rigor at higher cost.

## Feature store (for ML)

When ML models enter production (likely Phase 4):

- **Feast** (`feast.dev`) open-source feature store.
- **Tecton** managed feature store.
- **Custom on top of Snowflake** — common pattern.

The platform's features (BSA-derived metrics, GST-derived metrics, behaviour features) should be defined **once** in the feature store and served both to training and to real-time decisioning.

## Model registry and monitoring

- **MLflow** for model registry + experiment tracking.
- Model monitoring — drift, calibration, decision-distribution — built either as dbt models on the decision_run table, or via specialised tooling (Arize, Fiddler, Evidently).

## Compliance reporting from the warehouse

Regulatory reports (RBI returns, bureau monthly files) are best generated from the warehouse — cleansed, modelled data with reproducibility. The reporting module ([3.N](/b2b-lending-india/03-product-modules/n-reporting-compliance/)) reads from Gold tables.

## Operational concerns

- **Latency** — CDC lag typically `< 1 min`; acceptable for analytics. For real-time dashboards, augment with streaming aggregations.
- **Data quality** — assertions in dbt; anomaly detection on key metrics.
- **PII handling in warehouse** — minimised; tokens preferred; access strictly RBAC'd; masking for non-need-to-know.
- **Cost** — Snowflake/BigQuery can surprise; budget alerts mandatory.

## What the warehouse is NOT

- Not the operational source of truth — always reconcile back to OLTP for any cash-affecting decision.
- Not the place to store raw vendor PDFs (use object store).
- Not the place to compute current loan balance (use OLTP/event-source projection).
