---
title: "Firewall policy design"
group: "Network security"
order: 1
summary: "Principles for rule bases that stay secure and auditable over time."
---
## Overview

A firewall is only as good as its rule base. Good design keeps rules least-privilege, easy to read and owned by someone, so they can be reviewed and removed when no longer needed.

## Step by step

1. **Default deny.** Block everything that isn't explicitly allowed, and log the denies.
2. **Least privilege.** Use specific sources, destinations and applications or ports, never "any any".
3. **Order rules.** Put specific rules above general ones, and avoid shadowed rules.
4. **Name and document.** Use consistent object names, and record a business reason, an owner and a ticket for each rule.
5. **Review on a schedule.** Remove unused, expired and duplicate rules.

## Key facts

| Area | Good practice |
|---|---|
| Rule ownership | A named owner and an expiry date for every rule |
| Logging | Log denies and critical allows, and send logs to the SIEM |
| Change | Every change goes through change control |
| Review | At least yearly, more often for high-risk zones |

## In practice

- Rule bloat is usually a governance gap rather than a technical one.
- Tools such as Tufin help analyse rule usage and enforce policy across vendors.
