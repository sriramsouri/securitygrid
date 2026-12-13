---
title: "VPN: IPsec and SSL"
group: "Network security"
order: 3
summary: "Site-to-site and remote access VPNs, and how they compare with ZTNA."
---
## Overview

VPNs create encrypted tunnels over untrusted networks. IPsec is the standard for site-to-site links. SSL/TLS VPNs are common for remote users. Zero Trust Network Access (ZTNA) is increasingly replacing broad remote-access VPNs.

## Step by step

1. **Negotiate the IKE SA.** In IKEv2, the IKE_SA_INIT exchange agrees algorithms and runs Diffie-Hellman.
2. **Authenticate.** The IKE_AUTH exchange authenticates the peers using certificates or a pre-shared key.
3. **Create the Child SA.** IPsec SAs are set up for the protected traffic.
4. **Rekey.** SAs are renewed before their lifetime expires.

## Key facts

| Type | Use | Access scope |
|---|---|---|
| IPsec site-to-site | Branch, partner or cloud links | Network to network |
| SSL/TLS remote access | Remote users | Often broad network access |
| ZTNA | Remote users | Per application, identity-checked |

## In practice

- Prefer IKEv2 with certificates and strong DH groups over IKEv1 with pre-shared keys.
- Remote-access VPN that grants whole subnets is a common lateral-movement path.
