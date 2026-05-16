"use client";

import Link from "next/link";
import { useEffect } from "react";
import "./styles.scss";

export default function DpoaasPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, []);

  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    if (!els.length) return;
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -80px 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const faqs = document.querySelectorAll(".faq");
    const handlers = [];
    faqs.forEach((el) => {
      const fn = () => {
        const wasOpen = el.classList.contains("is-open");
        faqs.forEach((o) => o.classList.remove("is-open"));
        if (!wasOpen) el.classList.add("is-open");
      };
      el.addEventListener("click", fn);
      handlers.push([el, fn]);
    });
    return () => handlers.forEach(([el, fn]) => el.removeEventListener("click", fn));
  }, []);

  useEffect(() => {
    const form = document.querySelector("#dpoaasForm");
    if (!form) return;
    const onSubmit = (e) => {
      e.preventDefault();
      const btn = form.querySelector(".form__submit");
      if (btn) {
        btn.textContent = "Message received — we will respond within 24h";
        btn.style.background = "#3D1670";
        btn.style.color = "#FAF6FC";
      }
    };
    form.addEventListener("submit", onSubmit);
    return () => form.removeEventListener("submit", onSubmit);
  }, []);

  return (
    <>
      {/* Page intro */}
      <section className="page-intro">
        <div className="container">
          <div className="page-intro__crumb">Engagement · DPO-as-a-Service</div>
          <h1 className="page-intro__title display reveal">A senior DPO on retainer — <em>named</em>, accountable, regulator-facing.</h1>
          <p className="page-intro__lede reveal">For organisations that need a Data Protection Officer function but cannot justify — or cannot recruit — a full-time hire. A named senior practitioner carries the role, signed onto your engagement letter, ready to be listed in regulatory filings and to take the call when the regulator does.</p>

          <div className="intake-summary reveal" style={{ marginTop: "48px" }}>
            <div className="intake-summary__item">
              <h5>Minimum term</h5>
              <p>12 months<br />Three-tier service intensity</p>
            </div>
            <div className="intake-summary__item">
              <h5>Fee model</h5>
              <p>Monthly retainer, fixed<br />Quarterly review of scope</p>
            </div>
            <div className="intake-summary__item">
              <h5>Response SLA</h5>
              <p>2 hours for critical<br />Defined matrix below</p>
            </div>
          </div>
        </div>
      </section>

      {/* What the DPO does */}
      <section className="section">
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">01 — What the DPO does</span>
              <h2 className="display h2 sec-head__title mt-m">Six functions, <em>carried</em> as the DPO.</h2>
            </div>
            <div className="sec-head__intro">
              <p>The DPOaaS engagement is not advisory adjacent to your DPO function — it <em>is</em> the function. The named practitioner sits in the role, with the responsibilities and the accountability that come with it across KSA PDPL, India DPDP Act, UAE PDPL and any GDPR scope in your operations.</p>
            </div>
          </div>

          <div className="services-grid reveal">
            <div className="service">
              <span className="service__no">F-01</span>
              <h3 className="service__title">Regulator liaison</h3>
              <p className="service__desc">Named contact on filings to SDAIA, UAE Data Office, India DPDP Board and equivalent GCC regulators. Drafts and signs regulator-facing correspondence. Leads inspection response when it happens.</p>
              <ul className="service__list">
                <li>Named in registration filings</li>
                <li>Inspection response lead</li>
                <li>Regulatory correspondence sign-off</li>
              </ul>
            </div>
            <div className="service">
              <span className="service__no">F-02</span>
              <h3 className="service__title">Privacy program oversight</h3>
              <p className="service__desc">Standing oversight of the operational privacy program — RoPA currency, policy review cycle, control effectiveness, training delivery. The annual privacy audit lands on the DPO's desk.</p>
              <ul className="service__list">
                <li>Quarterly program health review</li>
                <li>RoPA currency &amp; control effectiveness</li>
                <li>Annual privacy audit ownership</li>
              </ul>
            </div>
            <div className="service">
              <span className="service__no">F-03</span>
              <h3 className="service__title">DSR &amp; breach decisioning</h3>
              <p className="service__desc">Authoritative decision-maker on Data Subject Request escalations, breach severity rating, regulator notification thresholds and individual notification scoping. The decision is the DPO's; the playbook is what we built.</p>
              <ul className="service__list">
                <li>DSR escalation decisions</li>
                <li>Breach severity rating &amp; notification call</li>
                <li>Individual-impact assessment</li>
              </ul>
            </div>
            <div className="service">
              <span className="service__no">F-04</span>
              <h3 className="service__title">DPIA approval gate</h3>
              <p className="service__desc">Mandatory DPIA review and approval gate for high-risk processing. The DPO does not run the DPIA — your project teams do — but the DPO signs it before the processing starts. Same gate, every time.</p>
              <ul className="service__list">
                <li>DPIA scope &amp; methodology review</li>
                <li>Sign-off authority on high-risk processing</li>
                <li>Transfer Impact Assessment review</li>
              </ul>
            </div>
            <div className="service">
              <span className="service__no">F-05</span>
              <h3 className="service__title">Internal advisory &amp; training</h3>
              <p className="service__desc">Standing advisory line for legal, IT, marketing and product teams. Quarterly all-hands privacy training. Targeted role-specific training for high-risk functions. The DPO is reachable; ambiguity gets answered.</p>
              <ul className="service__list">
                <li>Standing advisory line, monthly &amp; ad-hoc</li>
                <li>Quarterly all-hands training</li>
                <li>Role-specific deep-dives</li>
              </ul>
            </div>
            <div className="service">
              <span className="service__no">F-06</span>
              <h3 className="service__title">Board &amp; committee reporting</h3>
              <p className="service__desc">Quarterly written report to the audit, risk or governance committee. Annual board readout with material risks, regulatory horizon and recommended decisions. Plain language, no padding.</p>
              <ul className="service__list">
                <li>Quarterly written committee report</li>
                <li>Annual board readout</li>
                <li>Ad-hoc material-incident briefings</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Service tiers */}
      <section className="section section--alt" style={{ background: "rgba(239,230,248,0.4)" }}>
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">02 — Service tiers</span>
              <h2 className="display h2 sec-head__title mt-m">Three intensity <em>levels.</em></h2>
            </div>
            <div className="sec-head__intro">
              <p>The DPOaaS engagement comes in three shapes. The right tier depends on regulatory exposure, jurisdictional spread, organisational size and how much in-house privacy capacity already exists. We will tell you honestly which fits at scoping — and we are happy to step you up or down at the quarterly review if it changes.</p>
            </div>
          </div>

          <div className="tier-grid reveal">
            <div className="tier">
              <span className="tier__no">Tier 01 · Light</span>
              <h3 className="tier__name">Named DPO Advisory</h3>
              <div className="tier__retainer">SAR 18 — 24k <small>/ month</small></div>
              <div className="tier__hours">Up to 16 hours / month</div>
              <p className="tier__desc">Named DPO function for organisations with an in-house privacy lead who need senior cover, escalation support and regulator-facing standing — not day-to-day operational delivery.</p>
              <ul className="tier__list">
                <li>Named DPO on regulator filings</li>
                <li>Monthly 90-minute oversight call</li>
                <li>DPIA approval gate (up to 4 / month)</li>
                <li>Breach decisioning &amp; escalation</li>
                <li>Quarterly committee report</li>
                <li>Annual board readout</li>
              </ul>
            </div>
            <div className="tier tier--feature">
              <span className="tier__pop">Most common</span>
              <span className="tier__no">Tier 02 · Standard</span>
              <h3 className="tier__name">Active Fractional DPO</h3>
              <div className="tier__retainer">SAR 38 — 55k <small>/ month</small></div>
              <div className="tier__hours">Up to 40 hours / month</div>
              <p className="tier__desc">The most common arrangement. Active operational involvement — DSR oversight, vendor reviews, training delivery, regulator liaison — with a named senior fractional DPO embedded into your governance cycle.</p>
              <ul className="tier__list">
                <li>Everything in Tier 01</li>
                <li>Active DSR oversight &amp; escalation handling</li>
                <li>Vendor &amp; third-party privacy review</li>
                <li>Quarterly all-hands training delivery</li>
                <li>Standing advisory line (legal, IT, product)</li>
                <li>Annual privacy audit ownership</li>
              </ul>
            </div>
            <div className="tier">
              <span className="tier__no">Tier 03 · Senior</span>
              <h3 className="tier__name">Senior DPO + Team</h3>
              <div className="tier__retainer">SAR 75k+ <small>/ month</small></div>
              <div className="tier__hours">Up to 80 hours / month, team-supported</div>
              <p className="tier__desc">For multi-jurisdictional groups with complex regulatory exposure. Senior DPO supported by a named privacy analyst and on-call specialist counsel — typically for groups operating across three+ jurisdictions or with active regulator scrutiny.</p>
              <ul className="tier__list">
                <li>Everything in Tier 02</li>
                <li>Named privacy analyst on the engagement</li>
                <li>On-call specialist counsel access</li>
                <li>Weekly cadence with privacy team</li>
                <li>Multi-jurisdiction regulatory liaison</li>
                <li>Active inspection-response readiness</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Monthly cadence */}
      <section className="section">
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">03 — How it actually runs</span>
              <h2 className="display h2 sec-head__title mt-m">A predictable <em>cadence.</em></h2>
            </div>
            <div className="sec-head__intro">
              <p>The retainer is not "call us when something is on fire." There is a documented cadence — monthly, quarterly, annually — that keeps the program healthy and stops privacy from being something only attended to in crisis. Here is what it looks like in practice.</p>
            </div>
          </div>

          <div className="cadence reveal">
            <div className="cadence__col">
              <span className="cadence__period">Monthly</span>
              <h3 className="cadence__title">Operating cycle</h3>
              <div className="cadence__list">
                <div className="cadence__item"><h5>Oversight call (90 min)</h5><p>Status of active casework, DSR queue, DPIA pipeline, vendor reviews, regulatory horizon items.</p></div>
                <div className="cadence__item"><h5>Active casework</h5><p>DSR escalations, breach assessments, contract reviews, ad-hoc legal &amp; product advisory.</p></div>
                <div className="cadence__item"><h5>DPIA approval gate</h5><p>Standing review window for new high-risk processing requests. Sign-off or rework.</p></div>
                <div className="cadence__item"><h5>Written status note</h5><p>Brief monthly summary to your governance lead, capturing decisions taken and items pending.</p></div>
              </div>
            </div>
            <div className="cadence__col">
              <span className="cadence__period">Quarterly</span>
              <h3 className="cadence__title">Health review</h3>
              <div className="cadence__list">
                <div className="cadence__item"><h5>Program health review</h5><p>Deep review of RoPA currency, control effectiveness, training adoption, vendor risk register.</p></div>
                <div className="cadence__item"><h5>Committee report</h5><p>Written report to audit / risk / governance committee. Material risks, top decisions, no padding.</p></div>
                <div className="cadence__item"><h5>Regulatory horizon scan</h5><p>What's changed in the regulators we cover, what's coming, what it means for your program.</p></div>
                <div className="cadence__item"><h5>Tier review</h5><p>Honest check-in on whether the current tier is still right. Step up, down or stay — your call.</p></div>
              </div>
            </div>
            <div className="cadence__col">
              <span className="cadence__period">Annually</span>
              <h3 className="cadence__title">Strategic readout</h3>
              <div className="cadence__list">
                <div className="cadence__item"><h5>Annual privacy audit</h5><p>Full internal audit against the regulators in scope. Findings register, severity-rated, owner-assigned.</p></div>
                <div className="cadence__item"><h5>Board readout</h5><p>90-minute board session — current state, top three risks, recommended next-year priorities, decisions sought.</p></div>
                <div className="cadence__item"><h5>Training refresh</h5><p>All-hands annual privacy training delivery. Role-specific deep-dives for high-risk functions.</p></div>
                <div className="cadence__item"><h5>Engagement renewal</h5><p>Review of the past 12 months, scope adjustment, next-year retainer agreement. Honest exit option built in.</p></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SLA matrix */}
      <section className="section approach" style={{ paddingTop: "0", background: "transparent", color: "var(--ink)" }}>
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow" style={{ color: "var(--violet)" }}>04 — Service Level Agreement</span>
              <h2 className="display h2 sec-head__title mt-m" style={{ color: "var(--ink)" }}>Response times, <em>contracted.</em></h2>
            </div>
            <div className="sec-head__intro">
              <p style={{ color: "var(--ink-soft)" }}>A retainer without an SLA is a marketing claim. Here is the matrix that goes into the engagement letter — by severity, with named first-response and resolution targets, and the channel that triggers each tier.</p>
            </div>
          </div>

          <div className="reveal">
            <table className="sla-table">
              <thead>
                <tr>
                  <th>Severity</th>
                  <th>First response</th>
                  <th>Resolution target</th>
                  <th>Channel</th>
                  <th>Examples</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td data-label="Severity"><span className="sla-sev">Critical<small>Material harm or regulator window active</small></span><br /><span className="sla-tag sla-tag--critical">Critical</span></td>
                  <td data-label="First response"><span className="sla-time">2 hours</span><br /><small>24/7 incl. weekends</small></td>
                  <td data-label="Resolution target"><span className="sla-time">Same day</span><br /><small>72-hour regulator clock</small></td>
                  <td data-label="Channel">Phone + email<br /><small>Direct DPO line</small></td>
                  <td data-label="Examples">Confirmed personal-data breach. Active regulator inspection letter. Court / law-enforcement order received.</td>
                </tr>
                <tr>
                  <td data-label="Severity"><span className="sla-sev">High<small>Time-bound decision required</small></span><br /><span className="sla-tag sla-tag--high">High</span></td>
                  <td data-label="First response"><span className="sla-time">1 working day</span><br /><small>Working hours</small></td>
                  <td data-label="Resolution target"><span className="sla-time">3 working days</span></td>
                  <td data-label="Channel">Email or call<br /><small>Engagement portal</small></td>
                  <td data-label="Examples">DPIA sign-off needed for active project. Contract review for vendor onboarding. DSR escalation.</td>
                </tr>
                <tr>
                  <td data-label="Severity"><span className="sla-sev">Standard<small>Routine advisory</small></span><br /><span className="sla-tag sla-tag--standard">Standard</span></td>
                  <td data-label="First response"><span className="sla-time">1 working day</span></td>
                  <td data-label="Resolution target"><span className="sla-time">5 working days</span></td>
                  <td data-label="Channel">Email<br /><small>Engagement portal</small></td>
                  <td data-label="Examples">Policy interpretation question. New-jurisdiction quick scan. Marketing-campaign privacy review.</td>
                </tr>
                <tr>
                  <td data-label="Severity"><span className="sla-sev">Low<small>Background / planning</small></span><br /><span className="sla-tag sla-tag--low">Low</span></td>
                  <td data-label="First response"><span className="sla-time">2 working days</span></td>
                  <td data-label="Resolution target"><span className="sla-time">10 working days</span></td>
                  <td data-label="Channel">Email or scheduled call</td>
                  <td data-label="Examples">Strategic privacy planning. Training-content review. Long-term roadmap input.</td>
                </tr>
              </tbody>
            </table>
            <p style={{ marginTop: "24px", fontSize: "13.5px", lineHeight: "1.6", color: "var(--ink-soft)", maxWidth: "80ch" }}>
              <strong style={{ fontFamily: "var(--font-display)", fontWeight: "500", color: "var(--ink)" }}>Severity is set by the DPO, not by the requester.</strong> If you log a request as Standard but the practitioner sees a Critical issue, it gets escalated and the Critical SLA applies. The reverse is also true — overflagging gets calmly recalibrated. The point of the matrix is honest response, not gaming the priority scale.
            </p>
          </div>
        </div>
      </section>

      {/* Who carries the badge */}
      <section className="section section--alt" style={{ background: "rgba(239,230,248,0.4)" }}>
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">05 — Who carries the role</span>
              <h2 className="display h2 sec-head__title mt-m">A <em>named</em> senior, on the engagement letter.</h2>
            </div>
            <div className="sec-head__intro">
              <p>The DPO is named. There is no "team that picks up" model. The same senior practitioner sits in the role for the duration of the retainer, attends every quarterly committee, signs every regulator filing and is the contact when the regulator calls.</p>
            </div>
          </div>

          <div className="dpo-lead reveal">
            <div className="dpo-lead__portrait">
              <svg viewBox="0 0 200 250" preserveAspectRatio="xMidYMid slice">
                <rect width="200" height="250" fill="#EFE6F8"/>
                <circle cx="100" cy="100" r="42" fill="#6B2FB5" opacity="0.55"/>
                <path d="M40 250 Q40 170 100 170 Q160 170 160 250" fill="#A77BE8" opacity="0.7"/>
                <text
                  x="100"
                  y="108"
                  fontFamily="Fraunces, serif"
                  fontSize="44"
                  fontStyle="italic"
                  fill="#3D1670"
                  textAnchor="middle"
                  fontWeight="500"
                >
                  DP
                </text>
              </svg>
            </div>
            <div>
              <h3 className="dpo-lead__name">Privacy Operations Lead</h3>
              <span className="dpo-lead__role">Director — DPOaaS Practice</span>
              <p className="dpo-lead__bio">Runs the firm's fractional DPO bench. Personally fronts retained DPO mandates for healthcare, edtech and hospitality clients across the GCC. Named in regulatory registrations across SDAIA, the UAE Data Office and the India DPDP Board.</p>
              <p className="dpo-lead__bio">For multi-jurisdiction engagements, additional senior practitioners are named as deputy DPOs for the specific regulators in scope. The lead carries the role; the bench carries the depth.</p>
              <div className="dpo-lead__creds">
                <span>CIPP/E</span><span>CIPM</span><span>CIPT</span><span>ISO 27701 LI</span><span>SDAIA aligned</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Right fit / wrong fit */}
      <section className="section">
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">06 — Fit test</span>
              <h2 className="display h2 sec-head__title mt-m">When DPOaaS is, <em>and is not,</em> the right shape.</h2>
            </div>
            <div className="sec-head__intro">
              <p>DPOaaS is the right answer for some organisations and the wrong one for others. The two columns below are the honest test we apply at scoping — and what we will tell you, candidly, on the first call.</p>
            </div>
          </div>

          <div className="two-col reveal">
            <div>
              <h3 style={{ fontFamily: "var(--font-display)", fontWeight: "500", fontSize: "22px", color: "var(--ink)", marginBottom: "24px" }}>Strong fit</h3>
              <div className="two-col__list">
                <div className="two-col__item">
                  <h4>Regulatory exposure but no DPO</h4>
                  <p>Operating across one or more regulated jurisdictions where a named DPO is either required by law or effectively required by stakeholder expectation, with no in-house hire in place.</p>
                </div>
                <div className="two-col__item">
                  <h4>Cannot recruit at the seniority required</h4>
                  <p>You have looked. The market for senior DPOs in KSA, the GCC and India is thin and slow. A retained senior is a faster, often better, alternative to an 18-month search.</p>
                </div>
                <div className="two-col__item">
                  <h4>Mid-size organisation</h4>
                  <p>Large enough to have meaningful regulatory exposure, small enough that a full-time senior DPO at SAR 600k+ annual cost is hard to justify on internal economics.</p>
                </div>
                <div className="two-col__item">
                  <h4>Multi-jurisdiction exposure</h4>
                  <p>Operating across two+ of KSA, UAE, the wider GCC and India — where a single in-house DPO would struggle to maintain regulator-facing fluency in all of them.</p>
                </div>
              </div>
            </div>
            <div>
              <h3 style={{ fontFamily: "var(--font-display)", fontWeight: "500", fontSize: "22px", color: "var(--ink)", marginBottom: "24px" }}>Probably <em style={{ fontStyle: "italic", color: "var(--violet)" }}>not</em> a fit</h3>
              <div className="two-col__list">
                <div className="two-col__item">
                  <h4>Senior in-house DPO already in place</h4>
                  <p>If you have a senior DPO running a working program, you may need a standing advisory retainer for senior backup — not a replacement DPO function. Different shape, smaller commitment.</p>
                </div>
                <div className="two-col__item">
                  <h4>Highly regulated sector requiring full-time embed</h4>
                  <p>Some regulated sectors (notably retail banking, certain telecoms) effectively require a full-time on-site DPO. We can run an embedded interim DPO mandate while you recruit, but DPOaaS will not satisfy the requirement.</p>
                </div>
                <div className="two-col__item">
                  <h4>Project-shaped requirement</h4>
                  <p>If what's actually needed is a finite deliverable — RoPA build, DPIA library, program build — a project engagement is the right shape. Don't pay a 12-month retainer for a 12-week problem.</p>
                </div>
                <div className="two-col__item">
                  <h4>Organisations not committed to acting on advice</h4>
                  <p>The DPO function only works if the organisation is willing to be told no occasionally and willing to remediate when it is. We will not be the right firm for organisations that want a DPO badge without DPO governance.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What's NOT in scope */}
      <section className="section section--alt" style={{ background: "rgba(239,230,248,0.4)" }}>
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">07 — Scope boundaries</span>
              <h2 className="display h2 sec-head__title mt-m">What the retainer <em>does not</em> cover.</h2>
            </div>
            <div className="sec-head__intro">
              <p>Honest scope boundaries are agreed in the engagement letter. The retainer is not a blank cheque, and it is not a substitute for primary legal counsel, internal compliance teams or specialist platforms. Here is what's outside the line.</p>
            </div>
          </div>

          <div className="boundary-list reveal">
            <div className="boundary">
              <span className="boundary__no">N — 01</span>
              <div>
                <h3 className="boundary__title">Primary legal counsel</h3>
                <p className="boundary__desc">The DPO is not your General Counsel. We frame regulatory exposure and surface legal questions; we do not provide legal opinion as primary counsel. Your in-house or external lawyers retain that role.</p>
              </div>
            </div>
            <div className="boundary">
              <span className="boundary__no">N — 02</span>
              <div>
                <h3 className="boundary__title">Major project delivery</h3>
                <p className="boundary__desc">Significant build work — full program implementation, multi-system DPIA library, large transfer mechanism work — is contracted as a separate project engagement, not absorbed into the retainer hour bucket.</p>
              </div>
            </div>
            <div className="boundary">
              <span className="boundary__no">N — 03</span>
              <div>
                <h3 className="boundary__title">Platform licences &amp; tooling cost</h3>
                <p className="boundary__desc">Privacy platform subscriptions (OneTrust, Securiti, BigID, etc.), DSR portal licences and consent-management tooling are not included. Platform-neutral selection support is included; the licence cost is yours.</p>
              </div>
            </div>
            <div className="boundary">
              <span className="boundary__no">N — 04</span>
              <div>
                <h3 className="boundary__title">Cybersecurity operations</h3>
                <p className="boundary__desc">The DPO advises on the privacy implications of security incidents. We do not run your SOC, perform pen testing or operate security tooling. That is a separate cybersecurity engagement.</p>
              </div>
            </div>
            <div className="boundary">
              <span className="boundary__no">N — 05</span>
              <div>
                <h3 className="boundary__title">Travel beyond standard hubs</h3>
                <p className="boundary__desc">Travel to Riyadh, Bengaluru and Mumbai for committee and board sessions is included. Travel beyond those locations (regional offices, on-site investigation, regulator hearings) is billed at cost on prior agreement.</p>
              </div>
            </div>
            <div className="boundary">
              <span className="boundary__no">N — 06</span>
              <div>
                <h3 className="boundary__title">Litigation support &amp; expert witness</h3>
                <p className="boundary__desc">If a privacy matter goes to litigation, expert-witness work is contracted separately at a different rate structure. The retainer covers operational DPO function, not testimony preparation.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">08 — Common questions</span>
              <h2 className="display h2 sec-head__title mt-m">Things people <em>ask</em> at scoping.</h2>
            </div>
            <div className="sec-head__intro">
              <p>The questions below come up on most first calls. If yours is not here, the intake form is the right place — a senior member of the practice will respond within one working day.</p>
            </div>
          </div>

          <div className="faq-list reveal">
            <div className="faq">
              <div className="faq__q">Can the DPO be named in our regulatory filings?<span className="faq__sign">＋</span></div>
              <div className="faq__a">Yes — that is the central feature of the engagement. The named DPO is listed in your registrations with SDAIA, the UAE Data Office, the India DPDP Board and equivalent GCC regulators where a DPO contact is required. The DPO carries the regulator-facing accountability for the role; the firm carries the resourcing accountability behind them.</div>
            </div>
            <div className="faq">
              <div className="faq__q">What happens during the DPO's leave or unavailability?<span className="faq__sign">＋</span></div>
              <div className="faq__a">Every DPOaaS engagement names a deputy DPO from the practice bench at engagement-letter signing. The deputy is briefed at quarterly cadence and steps in for the named DPO during planned leave or short-term absence. For Tier 03 engagements, the deputy is in active rotation throughout. There is no scenario in which your DPO function goes dark.</div>
            </div>
            <div className="faq">
              <div className="faq__q">Can the DPO sign DPIAs and other formal artefacts?<span className="faq__sign">＋</span></div>
              <div className="faq__a">Yes. The DPO carries sign-off authority on DPIAs, Transfer Impact Assessments, breach-notification decisions and the annual privacy audit. The DPO does not sign organisational legal documents (contracts, NDAs, etc.) — those go to your legal counsel. The boundary between privacy sign-off and legal sign-off is documented in the engagement letter.</div>
            </div>
            <div className="faq">
              <div className="faq__q">What if we need the DPO in the middle of the night?<span className="faq__sign">＋</span></div>
              <div className="faq__a">For Critical-severity items the SLA is 2-hour first response, 24/7 including weekends, via the direct DPO line. In practice, breach assessments and active inspection letters arrive at unsociable hours and we are set up for that. For everything else, response is within working hours of the relevant region (KSA / India).</div>
            </div>
            <div className="faq">
              <div className="faq__q">Can we transition to an in-house DPO later?<span className="faq__sign">＋</span></div>
              <div className="faq__a">Yes — and we encourage it for organisations who reach the scale where it makes sense. The retainer includes a documented handoff workstream: artefact transfer, regulator-relationship transition, knowledge transfer to the incoming hire. Typical transition runs 60-90 days, with the retainer continuing at reduced tier during the overlap.</div>
            </div>
            <div className="faq">
              <div className="faq__q">What if our exposure outgrows the tier we started on?<span className="faq__sign">＋</span></div>
              <div className="faq__a">Tier review is a standing item on every quarterly committee. Stepping up (Tier 01 → 02 or 02 → 03) takes effect at the next month boundary at pro-rata fee adjustment. There is no commercial penalty for outgrowing your tier — the engagement letter is built to scale with you.</div>
            </div>
            <div className="faq">
              <div className="faq__q">Can we exit the retainer if it isn't working?<span className="faq__sign">＋</span></div>
              <div className="faq__a">After the 12-month minimum term, the engagement runs on rolling 90-day notice. Within the minimum term, exit is by mutual agreement — and we have agreed to it before, when the fit was honestly wrong. Privacy oversight only works when both sides are committed; we do not insist on a contract when the working relationship is broken.</div>
            </div>
            <div className="faq">
              <div className="faq__q">Can the DPO cover sister entities or new acquisitions?<span className="faq__sign">＋</span></div>
              <div className="faq__a">Sister entities under the same group are typically absorbed into the existing engagement at scoping. Acquired entities are added at the next quarterly review with a tier reassessment — sometimes the addition fits within current tier hours, sometimes it triggers a step up. We propose the change in writing and you decide.</div>
            </div>
          </div>
        </div>
      </section>

      {/* Booking form */}
      <section className="section" style={{ paddingTop: "0" }}>
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">09 — Brief the DPO function</span>
              <h2 className="display h2 sec-head__title mt-m">Tell us about the <em>regulator surface.</em></h2>
            </div>
            <div className="sec-head__intro">
              <p>A senior member of the practice will respond within one working day with a proposed scoping call. Submissions go to a practitioner — never a sales desk.</p>
            </div>
          </div>

          <form className="form reveal" id="dpoaasForm" style={{ maxWidth: "920px" }}>
            <div className="form__row">
              <div className="form__field">
                <label htmlFor="d-name">Full name</label>
                <input type="text" id="d-name" name="name" required />
              </div>
              <div className="form__field">
                <label htmlFor="d-org">Organisation</label>
                <input type="text" id="d-org" name="organisation" required />
              </div>
            </div>
            <div className="form__row">
              <div className="form__field">
                <label htmlFor="d-role">Your role</label>
                <input type="text" id="d-role" name="role" placeholder="CEO · CFO · COO · GC · CISO" />
              </div>
              <div className="form__field">
                <label htmlFor="d-email">Work email</label>
                <input type="email" id="d-email" name="email" required />
              </div>
            </div>
            <div className="form__row">
              <div className="form__field">
                <label htmlFor="d-tier">Indicative tier interest</label>
                <select id="d-tier" name="tier" required>
                  <option value="">Select…</option>
                  <option>Tier 01 — Named DPO Advisory (light, ~16 hrs/mo)</option>
                  <option>Tier 02 — Active Fractional DPO (standard, ~40 hrs/mo)</option>
                  <option>Tier 03 — Senior DPO + Team (~80 hrs/mo)</option>
                  <option>Not yet sure — recommend during scoping</option>
                </select>
              </div>
              <div className="form__field">
                <label htmlFor="d-jurisdictions">Jurisdictions in scope</label>
                <select id="d-jurisdictions" name="jurisdictions" required>
                  <option value="">Select…</option>
                  <option>KSA only</option>
                  <option>UAE only</option>
                  <option>India only</option>
                  <option>KSA + UAE</option>
                  <option>KSA + India</option>
                  <option>KSA + UAE + India</option>
                  <option>GCC-wide (multiple)</option>
                  <option>Multi-jurisdiction including GDPR</option>
                </select>
              </div>
            </div>
            <div className="form__row">
              <div className="form__field">
                <label htmlFor="d-current">Current DPO arrangement</label>
                <select id="d-current" name="current">
                  <option value="">Select…</option>
                  <option>No DPO function in place</option>
                  <option>Compliance lead, not formally a DPO</option>
                  <option>In-house DPO, junior or transitioning</option>
                  <option>In-house DPO, senior — backup needed</option>
                  <option>External counsel handling ad-hoc</option>
                  <option>Other (specify in brief)</option>
                </select>
              </div>
              <div className="form__field">
                <label htmlFor="d-driver">Primary driver for this engagement</label>
                <select id="d-driver" name="driver">
                  <option value="">Select…</option>
                  <option>Regulator-facing requirement (filings)</option>
                  <option>Active regulator engagement / inspection</option>
                  <option>Pre-IPO / acquisition diligence readiness</option>
                  <option>Recent breach or near-miss</option>
                  <option>Board mandate following audit</option>
                  <option>Senior privacy hire unsuccessful</option>
                  <option>Other (specify in brief)</option>
                </select>
              </div>
            </div>
            <div className="form__row">
              <div className="form__field">
                <label htmlFor="d-entities">Entities in scope</label>
                <select id="d-entities" name="entities">
                  <option value="">Select…</option>
                  <option>1 entity</option>
                  <option>2 — 5 entities</option>
                  <option>6 — 10 entities</option>
                  <option>10+ entities</option>
                  <option>Not yet defined</option>
                </select>
              </div>
              <div className="form__field">
                <label htmlFor="d-start">Preferred start window</label>
                <select id="d-start" name="start">
                  <option value="">Select…</option>
                  <option>Within 2 weeks (urgent)</option>
                  <option>Within 1 month</option>
                  <option>1 — 3 months out</option>
                  <option>3+ months out</option>
                  <option>Flexible</option>
                </select>
              </div>
            </div>
            <div className="form__row">
              <div className="form__field form__field--full">
                <label htmlFor="d-brief">Brief the practice</label>
                <textarea id="d-brief" name="brief" placeholder="A few lines on the regulator surface, what's driving the timing, and what the board / committee is expecting from a DPO function." rows="5"></textarea>
              </div>
            </div>
            <button type="submit" className="btn btn--primary form__submit">Brief the practice
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
            </button>
            <p style={{ marginTop: "18px", fontFamily: "var(--font-mono)", fontSize: "10.5px", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--ink-soft)" }}>
              Senior practitioner response within 1 working day · Submissions are not passed to a sales desk
            </p>
          </form>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-band">
        <div className="container">
          <div className="cta-band__inner reveal">
            <h2 className="cta-band__title">Or talk it through <em>first.</em></h2>
            <div>
              <p className="cta-band__intro">Not sure if DPOaaS is the right shape for what you are trying to do — or which tier fits? A 30-minute scoping call costs nothing. We will tell you honestly whether the retainer is the right answer, whether a Readiness Review or interim DPO would land better, or whether your situation calls for an in-house hire instead.</p>
              <Link href="/contact" className="btn btn--primary">Schedule a call <span className="btn__arrow"></span></Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
