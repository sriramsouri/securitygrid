---
title: "Strengthening Trust Through Governance Decisions"
date: 2026-12-14
source: "ISACA"
publication: "ISACA Journal, vol. 5, 2026"
topics: [risk-management, iso-27001, firewall-policy, change-management]
summary: "Every firewall exception is a governance decision, and most of them are unsigned. A critical read of the Decision Accountability Traceability Model."
takeaways:
  - "Organisations are good at seeing risk and weak at deciding about it. Dashboards show exposure, but rarely who accepted it, why, or until when."
  - "The proposed model (risk signals, aggregation, executive decision, residual risk ownership, monitoring) is the standard risk loop. Its value is the emphasis on the decision record as the unit of governance."
  - "The paper offers no data, and its CrowdStrike example is hypothetical. It is a practitioner viewpoint, not a validated model."
  - "It leaves out the hard parts: authority by severity, decisions under crisis speed, third-party risk, and why people avoid owning risk."
view: "I agree with the diagnosis and would push further: tie acceptance authority to risk severity, make every acceptance expire, pre-delegate incident decisions, and treat vendor auto-update and shared-responsibility boundaries as explicit risk decisions."
---

The latest ISACA Journal (vol. 5, 2026) carries a piece by Pongpisit Wuttidittachotti and Pigulthong Kaewduangta, "Strengthening Trust Through Governance Decisions". Its argument is simple: organisations have become very good at seeing risk and very bad at deciding about it. Dashboards show exposure, but nobody can show who accepted it, why, or until when. The authors call this the decision accountability gap.

I agree with the diagnosis. In network security I see it weekly. A temporary any/any rule for a partner migration. A patch deferred to the next maintenance window. A legacy OT segment left flat because re-addressing it is "next year". Each of those is a risk acceptance. Almost none of them are recorded as one. They live in a ticket comment or a chat thread, and when the auditor or the incident reviewer asks who decided, the honest answer is "everyone, sort of".

The authors' model has five stages: risk signals, aggregation into business impact, an executive decision, residual risk ownership, and monitoring. Read critically, that is the standard risk loop from ISO 31000 and Risk IT, and ISO/IEC 27001 (clause 6.1.3) already requires risk owners to accept residual risk. The paper also offers no data, and its CrowdStrike example describes what *would* happen under the model rather than what any organisation did. So the model is not new. What is valuable is the emphasis: the decision record, not the risk register, is the unit of governance.

Where I would push further:

**Authority must match severity.** A risk acceptance signed by someone without the authority to choose otherwise is theatre. A delegation-of-authority matrix by risk rating is the first control I would build.

**Acceptances must expire.** Most of the firewall rules I have cleaned up were "temporary". An acceptance with no end date is a permanent decision nobody took.

**Incidents need pre-delegated decisions.** In a major outage, nobody writes a decision record first. Decide in advance who may restore what, accept which workaround, and approve which disclosure, then keep a live decision log and ratify it at the post-incident review.

**The biggest implicit decisions are about third parties.** The July 2024 CrowdStrike outage is usually told as a response story. For me the governance lesson is earlier: thousands of organisations had implicitly accepted a vendor pushing kernel-level updates to every endpoint at once, with no staged rollout under their control. Nobody signed that. Vendor auto-update and shared-responsibility boundaries belong in the risk register as explicit decisions.

**Accountability needs safety.** If owning a decision means owning the blame, people will avoid decisions. Recording the options considered and the context at the time protects the decision maker as much as it exposes them.

**Measure it.** I would track the share of high risks with an in-date decision record, the number of expired acceptances still live, time from risk identified to decision, and exceptions with no owner or expiry.

A minimal decision record needs only a few fields: the decision (accept, mitigate, transfer or avoid), the options considered, the rationale against risk appetite, the decision maker and their authority tier, the residual risk owner, any conditions, an expiry date with reevaluation triggers, and links to evidence.

The same journal issue has a software supply chain case study that shows what good looks like: fixed decision classes, a mandatory justification taxonomy, dual sign-off and signed commits in Git. That is decision traceability as code, and it is where governance is heading.

My takeaway: trust is not built by seeing more risk. It is built when you can show, for any exposure, who decided, on what basis, and when they will decide again.

*Reference: Wuttidittachotti, P.; Kaewduangta, P.; "Strengthening Trust Through Governance Decisions," ISACA Journal, vol. 5, 2026, pp. 49–54.*
