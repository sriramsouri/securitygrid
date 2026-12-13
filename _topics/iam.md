---
title: "Identity and access management"
group: "Identity & Zero Trust"
order: 1
summary: "Joiners, movers and leavers, access models and access reviews."
---
## Overview

IAM makes sure the right people have the right access, for the right reasons, for the right length of time. It's the control most other controls depend on.

## Step by step

1. **Identify.** Every user and service has a unique identity.
2. **Authenticate.** Prove identity, with MFA for privileged and remote access.
3. **Authorise.** Grant access by role (RBAC) or attributes (ABAC), following least privilege.
4. **Account.** Log access and activity so actions can be traced.
5. **Review.** Recertify access regularly, and remove it on mover or leaver events.

## Key facts

| Process | Key control |
|---|---|
| Joiner | Role-based access provisioned from HR data |
| Mover | Old access removed when the role changes |
| Leaver | Access disabled on the last day |
| Privileged access | PAM vault, just-in-time access, session recording |

## In practice

- Movers are the most common gap. Access piles up as people change roles.
- Service accounts need owners and reviews too.
