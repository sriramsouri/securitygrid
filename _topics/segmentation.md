---
title: "Network segmentation"
group: "Network security"
order: 2
summary: "Using zones to limit blast radius and lateral movement."
---
## Overview

Segmentation splits a network into zones with controlled paths between them. It limits how far an attacker can move and shrinks the scope of compliance requirements such as PCI DSS.

## Step by step

1. **Classify assets.** Group systems by data sensitivity and function.
2. **Define zones.** For example: user, server, management, DMZ and partner.
3. **Define allowed flows.** Document which zones may talk to which, and on what services.
4. **Enforce.** Use firewalls, VRFs, VLAN ACLs or host-based controls.
5. **Validate.** Test that blocked paths really are blocked, and monitor east-west traffic.

## Key facts

| Approach | Granularity | Typical tool |
|---|---|---|
| Macro-segmentation | Zone level | Firewalls, VRFs |
| Micro-segmentation | Workload level | NSX, host firewalls, cloud security groups |

## In practice

- Isolate the management network first. It's the most valuable zone to an attacker.
- Segmentation without flow documentation becomes a tangle of exceptions.
