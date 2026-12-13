---
title: "Zero Trust architecture"
group: "Identity & Zero Trust"
order: 2
summary: "Never trust, always verify: the NIST model and CISA maturity pillars."
---
## Overview

Zero Trust removes implicit trust based on network location. Every request is authenticated, authorised and checked against policy. NIST SP 800-207 describes the architecture, and the CISA Zero Trust Maturity Model describes how to progress.

## Step by step

1. **Policy engine (PE).** Decides whether to grant access, using identity, device and context signals.
2. **Policy administrator (PA).** Sets up or tears down the session based on that decision.
3. **Policy enforcement point (PEP).** Enforces the decision between the subject and the resource.
4. **Continuous evaluation.** Re-checks trust during the session, not just at login.

## Key facts

| CISA pillar | Example capability |
|---|---|
| Identity | Phishing-resistant MFA |
| Devices | Device health checks |
| Networks | Micro-segmentation, encrypted traffic |
| Applications & workloads | Per-app access |
| Data | Classification and DLP |

The CISA model's maturity stages are Traditional, Initial, Advanced and Optimal.

## In practice

- Start with identity and one high-value application, not the whole network.
