# Full Research Brief — B2B Lending India

**Saved:** 2026-05-22
**Source:** User-supplied prompt, dumped verbatim for traceability.
**Purpose:** Source of truth for the docs generated under `../docs/src/content/docs/`. Re-read this whenever the docs need extension, audit, or re-derivation.

---

You are an expert India fintech architect, NBFC lending systems consultant, co-lending implementation specialist, RBI compliance analyst, credit-risk product manager, and senior software architect.

Your task is to produce a complete, source-validated research and implementation blueprint for building a modern Indian NBFC lending business and lending technology platform.

The business may support all of the following models:

1. Full-stack NBFC lending from own balance sheet
2. Managed AUM / private credit style lending
3. Co-lending with banks/NBFCs
4. Lending Service Provider / LSP model
5. Loan origination platform
6. Loan marketplace
7. Embedded lending through partners
8. Supply-chain finance
9. Invoice discounting / receivables finance
10. Dealer/vendor/distributor finance
11. SME/MSME working-capital lending
12. Term loans
13. Merchant cash-flow loans
14. Secured loans
15. Unsecured business loans
16. Loan against property / collateral-backed lending
17. Anchor-led ecosystem lending
18. DSA/channel-led lending
19. CA/accounting/Tally/GST-led SME credit origination
20. Hybrid physical + digital lending operations

The output must be exhaustive, practical, India-specific, and implementation-oriented.

Do not give generic fintech theory. Treat this as if a team in India will use your answer to design the actual lending platform, operating model, vendor integrations, data architecture, risk engine, compliance workflows, and product roadmap.

Use verified public sources wherever possible. Cite all important claims with source URLs. Prefer RBI, NPCI, UIDAI, CKYC/CERSAI, Account Aggregator ecosystem sources, credit bureau documentation, major fintech vendor pages, bank/NBFC public documents, investor presentations, and credible industry reports.

Assume the target company wants to build a platform supporting:

- ₹30 crore own/managed lending participation
- ₹70 crore+ partner NBFC/bank co-lending participation
- SME/MSME working-capital loans
- Ticket size ₹20 lakh to ₹50 lakh initially
- Average loan tenure 60 to 180 days
- Repeat borrower journeys
- Platform fee per disbursal
- Origination fee
- Annual SaaS/platform fee from partner lenders
- Implementation/setup fee
- Servicing fee
- Potential DLG/FLDG within RBI-permitted framework
- Heavy use of GST, bank statement, bureau, KYC, CKYC, Account Aggregator, Tally/accounting data, invoices, eNACH/NACH, eSign, eStamp, and repayment monitoring

The research must cover every feature, module, integration, workflow, risk-control, compliance obligation, data point, and tech component needed for such a business.

[Sections 1–15 as in original prompt — see the docs at ../docs/src/content/docs/ for the executed answer.]

---

## Additional constraint (verbatim)

Bias the research toward an India SME working-capital platform where borrower acquisition is through CA networks, Tally/GST/accounting data, distributor/vendor ecosystems, and repeat short-tenure lending. The platform should eventually support co-lending with banks/NBFCs but begin with one NBFC partner or owned NBFC book.

Do not over-index on consumer lending, BNPL, personal loans, or app-only lending. Focus on SME/MSME cash-flow-backed credit.

ALSO dont use repeat DO NOT superpowers plugin here. Work your way out.

---

## Sections expected in the answer

1. Business models and operating structures
2. RBI and regulatory framework
3. Complete product module map (A–P)
4. External integrations and vendors
5. Data model and system architecture
6. Underwriting implementation details
7. Co-lending implementation details
8. LOS/LMS build vs buy
9. Operations and team design
10. Unit economics and financial model (3 scenarios)
11. Risk register
12. MVP roadmap (Phases 0–7)
13. Detailed implementation backlog (21 epics)
14. Tech stack recommendation (Java/Spring/PostgreSQL bias)
15. Final recommendation (90-day plan, 12-month roadmap, fatal mistakes)

The full structured answer lives in `../docs/src/content/docs/01-business-models/` through `../docs/src/content/docs/15-final-recommendation/`.
