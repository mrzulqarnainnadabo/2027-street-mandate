# Civic Mandate Nigeria

> Understand citizenship. Participate meaningfully. Make community priorities visible.

A non-partisan civic learning and community participation product of **ISEYC** (Initiative for Sustainable Evolution for Youth and Community).

**Live:** https://2027-street-mandate.vercel.app

## What this is

Civic Mandate Nigeria helps people understand citizenship, rights and responsibilities, how federal, state and local institutions work, and how to participate constructively in public life. It also gives citizens a structured way to document a concrete community priority, identify a relevant public duty and locate the issue geographically.

Only human-reviewed **Published** community records appear in public record views. Civic learning and participation guidance is educational information, not legal advice or an official institutional decision.

## Public experiences

- **Civic Learning** (`/learn`) — citizenship, rights, responsibilities and practical civic knowledge.
- **Explore Institutions** (`/explore`) — understand government levels, public duties and routes for constructive participation.
- **Civic Pulse** (`/`) — published community mandates organized by public duty.
- **State Civic Brief** (`/brief?state=Kaduna`) — State × Duty × Office summary (+ copy / print).
- **Published-record synthesis** (`/intelligence`) — a synthesis of published records only, not national public opinion.
- **Mandate page** (`/mandate/[id]`) — a single published record.
- **Status receipt** (`/status/[id]`) — private submission reference, not the public wall.
- **Community observations** (`/report`) — separate intake for specific observed conditions; not a demand or petition.
- **Community Observation API** (`/api/v1/community-observations`) — published-only records after dual review.
- **Evidence Vault API** (`/api/v1/evidence-records`) — published source-linked evidence after dual review.

## How it fits the ISEYC system

The **Nigeria Development & Evidence Observatory (NDEO)** is the shared evidence and geographic intelligence infrastructure for all ISEYC departments. **Civic Brain** explains public issues using authorized, source-attributed evidence. **Civic Mandate** owns civic learning, public participation and human-reviewed published community records. Their data responsibilities and publication rules remain distinct.

This is **not** a poll, ranking, endorsement, candidate comparison or campaign tool.

**Pilot framing:** Published rows are a reviewed public record — not a survey of all Nigerians. Publication is not independent verification, proof of the underlying allegation, or evidence that an institution has acted. See [docs/PILOT-STANDARD.md](docs/PILOT-STANDARD.md) and [the public methodology](https://2027-street-mandate.vercel.app/methodology).

## Lifecycle (operators)

```
Citizen learns about civic rights, duties and institutions
  → Citizen participates or documents a community priority
  → Private submission is received
  → ISEYC reviews for clarity, safety, evidence and publication suitability
  → Status = Published only after human review
  → published record appears in public views
  → operator may track documented institutional response/follow-up internally
```

### Operator docs

- [Pilot standard](docs/PILOT-STANDARD.md)
- [Mandate-to-response protocol](docs/mandate-to-response-protocol.md)
- [Public data boundary](docs/public-data-boundary.md)
- [Operator pilot checklist](docs/operator-pilot-checklist.md)
- [Community Observations v0.1](docs/COMMUNITY-OBSERVATIONS-V1.md)
- [Evidence Vault API v0.1](docs/EVIDENCE-VAULT-API-V1.md)

Without **Publish**, the wall correctly shows **zero published**. That is an **empty public record**, not a system failure.
