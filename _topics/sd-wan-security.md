---
title: "SD-WAN security"
group: "Network security"
order: 4
summary: "Securing the overlay, local breakout and the path to SASE."
---
## Overview

SD-WAN routes traffic across multiple links using central policy. That brings agility, but also new exposure: direct internet breakout at branches and a controller that becomes critical infrastructure.

## Step by step

1. **Encrypt the overlay.** Use IPsec tunnels between edges with automated key management.
2. **Segment.** Carry separate VPNs or VRFs for users, guests, OT and payment traffic.
3. **Protect breakout.** Inspect local internet traffic with an on-box firewall or cloud SSE.
4. **Harden the control plane.** Restrict and monitor access to the orchestrator and controllers.
5. **Monitor.** Feed flow and security logs into central monitoring.

## Key facts

| Concept | Meaning |
|---|---|
| Local breakout | Branch traffic goes straight to the internet instead of the data centre |
| SSE | Cloud-delivered security: SWG, CASB, ZTNA and FWaaS |
| SASE | SD-WAN combined with SSE as one service |

## In practice

- Treat the SD-WAN orchestrator like a domain controller: compromising it compromises everything.
