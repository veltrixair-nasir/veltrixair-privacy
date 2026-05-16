"use client";

import Link from "next/link";
import { useEffect } from "react";
import "./styles.scss";

export default function ProjectEngagementPage() {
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
    const form = document.querySelector("#projectForm");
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
          <div className="page-intro__crumb">Engagement · Project-Based</div>
          <h1 className="page-intro__title display reveal">
            Finite work, with a <em>named deliverable</em> at the end.
          </h1>
          <p className="page-intro__lede reveal">
            When the scope is defined, the deliverable is finite, and the timeline has an end-date — a project engagement is the right shape. SOW-driven, milestone-billed, senior practitioner-led from kickoff to closeout. Six common project archetypes; bespoke scope welcome.
          </p>

          <div className="intake-summary reveal" style={{ marginTop: 48 }}>
            <div className="intake-summary__item">
              <h5>Typical duration</h5>
              <p>
                4 — 16 weeks<br />Larger programs phase-gated
              </p>
            </div>
            <div className="intake-summary__item">
              <h5>Fee model</h5>
              <p>
                Fixed-fee against signed SOW<br />Milestone-billed (25/25/25/25)
              </p>
            </div>
            <div className="intake-summary__item">
              <h5>Closeout</h5>
              <p>
                Documented handoff to your team<br />30-day warranty period included
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What we deliver this way */}
      <section className="section">
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">01 — What we deliver this way</span>
              <h2 className="display h2 sec-head__title mt-m">
                Six common <em>project</em> archetypes.
              </h2>
            </div>
            <div className="sec-head__intro">
              <p>
                Most project engagements fall into one of six shapes. Each has a documented methodology, a defined deliverable set, and a known cadence. We will tell you up front which archetype fits — and where your specific situation deviates from the standard.
              </p>
            </div>
          </div>

          <div className="services-grid reveal">
            <div className="service">
              <span className="service__no">P-01</span>
              <h3 className="service__title">RoPA build &amp; maintenance handoff</h3>
              <p className="service__desc">
                Personal data inventory, processing register and data-flow mapping — built to regulator standard, then handed to your DPO with a maintenance playbook so it stays current.
              </p>
              <ul className="service__list">
                <li>End-to-end data discovery</li>
                <li>Article 30 / clause-anchored register</li>
                <li>Maintenance playbook for ongoing currency</li>
              </ul>
            </div>
            <div className="service">
              <span className="service__no">P-02</span>
              <h3 className="service__title">DPIA library &amp; methodology rollout</h3>
              <p className="service__desc">
                A complete DPIA library covering all high-risk processing, plus the methodology and templates so your team can run new DPIAs without us in the room.
              </p>
              <ul className="service__list">
                <li>Full library of completed DPIAs</li>
                <li>Methodology, templates, decision trees</li>
                <li>Training for in-house DPIA owners</li>
              </ul>
            </div>
            <div className="service">
              <span className="service__no">P-03</span>
              <h3 className="service__title">End-to-end privacy program build</h3>
              <p className="service__desc">
                From governance framework to operating model to policies, controls and training — the full program built and embedded, with documented evidence trail throughout.
              </p>
              <ul className="service__list">
                <li>Governance &amp; operating model</li>
                <li>Policies, procedures &amp; controls</li>
                <li>Training rollout and adoption tracking</li>
              </ul>
            </div>
            <div className="service">
              <span className="service__no">P-04</span>
              <h3 className="service__title">Consent &amp; DSR machinery deployment</h3>
              <p className="service__desc">
                Consent capture, preference centre, DSR intake and fulfilment workflow — wired into your existing tools and run through a vendor-neutral platform decision if needed.
              </p>
              <ul className="service__list">
                <li>Consent &amp; preference architecture</li>
                <li>DSR workflow and SLA wiring</li>
                <li>Platform selection (vendor-neutral)</li>
              </ul>
            </div>
            <div className="service">
              <span className="service__no">P-05</span>
              <h3 className="service__title">Cross-border transfer mechanism build</h3>
              <p className="service__desc">
                SCCs, BCRs, transfer impact assessments and contractual addenda — built for the specific corridors that matter to your business: KSA → India, UAE → EU, India → US, GCC intra-group.
              </p>
              <ul className="service__list">
                <li>Corridor-specific TIAs</li>
                <li>SCC / BCR drafting and execution</li>
                <li>Onward-transfer governance</li>
              </ul>
            </div>
            <div className="service">
              <span className="service__no">P-06</span>
              <h3 className="service__title">Vendor &amp; third-party risk program</h3>
              <p className="service__desc">
                A standing third-party risk program — onboarding diligence, contractual control, ongoing monitoring — with a vendor risk register your DPO and procurement team share.
              </p>
              <ul className="service__list">
                <li>Vendor onboarding diligence pack</li>
                <li>Standard contractual clauses library</li>
                <li>Ongoing vendor risk register</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Lifecycle */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">02 — How a project runs</span>
              <h2 className="display h2 sec-head__title mt-m">
                Five phases, <em>SOW-anchored.</em>
              </h2>
            </div>
            <div className="sec-head__intro">
              <p>
                Every project follows the same lifecycle. The shape is consistent; the duration of each phase scales to the size of the engagement. You will know which phase you are in, what the next milestone is, and what the gate criteria are to move forward.
              </p>
            </div>
          </div>

          <div className="lifecycle reveal">
            <div className="lifecycle__phase">
              <span className="lifecycle__no">PHASE 01</span>
              <h4 className="lifecycle__title">Discovery</h4>
              <p className="lifecycle__desc">
                Initial scoping conversation. We understand the problem, the regulator surface, the stakeholders and the constraints. NDA executed before any artefacts are exchanged.
              </p>
              <span className="lifecycle__dur">Typical: 1 week</span>
            </div>
            <div className="lifecycle__phase">
              <span className="lifecycle__no">PHASE 02</span>
              <h4 className="lifecycle__title">Scoping &amp; SOW</h4>
              <p className="lifecycle__desc">
                Detailed scope-of-work document — deliverable list, timeline, milestone billing schedule, named practice lead, success criteria. You sign it before we start.
              </p>
              <span className="lifecycle__dur">Typical: 1 week</span>
            </div>
            <div className="lifecycle__phase">
              <span className="lifecycle__no">PHASE 03</span>
              <h4 className="lifecycle__title">Engagement letter</h4>
              <p className="lifecycle__desc">
                Formal engagement letter executed. Kickoff call scheduled. Working calendar published. First-milestone deliverable date communicated to all stakeholders.
              </p>
              <span className="lifecycle__dur">Typical: 3 — 5 days</span>
            </div>
            <div className="lifecycle__phase">
              <span className="lifecycle__no">PHASE 04</span>
              <h4 className="lifecycle__title">Delivery</h4>
              <p className="lifecycle__desc">
                The work itself. Weekly status meetings against milestone schedule. Quality-gate review before each deliverable handoff. Documented evidence trail throughout.
              </p>
              <span className="lifecycle__dur">Typical: 4 — 14 weeks</span>
            </div>
            <div className="lifecycle__phase">
              <span className="lifecycle__no">PHASE 05</span>
              <h4 className="lifecycle__title">Closeout &amp; handoff</h4>
              <p className="lifecycle__desc">
                Final deliverable acceptance, handoff session with your team, lessons-learned summary, 30-day warranty period for clarification questions and minor adjustments.
              </p>
              <span className="lifecycle__dur">Typical: 1 — 2 weeks</span>
            </div>
          </div>
        </div>
      </section>

      {/* Project archetypes — case sketches */}
      <section className="section section--alt" style={{ background: "rgba(239,230,248,0.4)" }}>
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">03 — Real shapes</span>
              <h2 className="display h2 sec-head__title mt-m">
                What past projects <em>looked</em> like.
              </h2>
            </div>
            <div className="sec-head__intro">
              <p>
                A handful of project shapes from recent engagements — sectors and entity counts altered for confidentiality, but durations and fee bands are accurate. Use them as a calibration reference for how your project might be sized.
              </p>
            </div>
          </div>

          <div className="archetype-list reveal">
            <div className="archetype">
              <span className="archetype__no">A — 01</span>
              <div>
                <span className="archetype__sector">Hospitality · Multi-property GCC</span>
                <h3 className="archetype__title">RoPA build for multi-entity hospitality group</h3>
                <p className="archetype__desc">
                  Personal data inventory and Record of Processing across six properties and three legal entities in KSA and UAE, including loyalty program and biometric access systems. Maintenance handoff to in-house DPO.
                </p>
              </div>
              <div className="archetype__meta">
                <div className="archetype__meta-item"><h6>Duration</h6><p>8 weeks</p></div>
                <div className="archetype__meta-item"><h6>Team</h6><p>2 senior + 1 PM</p></div>
              </div>
              <div className="archetype__fee">SAR 145k<small>fixed-fee</small></div>
            </div>

            <div className="archetype">
              <span className="archetype__no">A — 02</span>
              <div>
                <span className="archetype__sector">Healthcare · Hospital network India</span>
                <h3 className="archetype__title">DPIA library for healthcare network (24 systems)</h3>
                <p className="archetype__desc">
                  DPIA library covering 24 clinical and operational systems including EHR, telehealth platform, lab interfaces and patient-facing apps. Methodology rollout and training for in-house owners.
                </p>
              </div>
              <div className="archetype__meta">
                <div className="archetype__meta-item"><h6>Duration</h6><p>12 weeks</p></div>
                <div className="archetype__meta-item"><h6>Team</h6><p>3 senior + 1 PM</p></div>
              </div>
              <div className="archetype__fee">SAR 220k<small>fixed-fee</small></div>
            </div>

            <div className="archetype">
              <span className="archetype__no">A — 03</span>
              <div>
                <span className="archetype__sector">Education / EdTech · Five entities India</span>
                <h3 className="archetype__title">Full DPDP program build, edtech group (5 entities)</h3>
                <p className="archetype__desc">
                  End-to-end DPDP Act 2023 program: governance framework, policies, RoPA, DPIAs, consent &amp; DSR workflow, training rollout. UAE Child Digital Safety overlay for the international segment.
                </p>
              </div>
              <div className="archetype__meta">
                <div className="archetype__meta-item"><h6>Duration</h6><p>16 weeks</p></div>
                <div className="archetype__meta-item"><h6>Team</h6><p>4 senior + 1 PM</p></div>
              </div>
              <div className="archetype__fee">SAR 380k<small>phase-billed</small></div>
            </div>

            <div className="archetype">
              <span className="archetype__no">A — 04</span>
              <div>
                <span className="archetype__sector">Retail · Multi-channel KSA</span>
                <h3 className="archetype__title">Consent &amp; DSR deployment, KSA omnichannel retail</h3>
                <p className="archetype__desc">
                  Consent capture across web, mobile and in-store, preference centre, DSR intake and fulfilment workflow. Vendor-neutral platform selection ahead of deployment, integration with existing CRM.
                </p>
              </div>
              <div className="archetype__meta">
                <div className="archetype__meta-item"><h6>Duration</h6><p>10 weeks</p></div>
                <div className="archetype__meta-item"><h6>Team</h6><p>2 senior + 1 engineer</p></div>
              </div>
              <div className="archetype__fee">SAR 165k<small>fixed-fee</small></div>
            </div>

            <div className="archetype">
              <span className="archetype__no">A — 05</span>
              <div>
                <span className="archetype__sector">Logistics · Cross-border fleet</span>
                <h3 className="archetype__title">Cross-border transfer mechanism build, GCC fleet operator</h3>
                <p className="archetype__desc">
                  Transfer impact assessments for KSA-UAE-Bahrain corridor, SCCs and intra-group data transfer agreements, telematics-data governance framework. Onward-transfer controls for OEM partners.
                </p>
              </div>
              <div className="archetype__meta">
                <div className="archetype__meta-item"><h6>Duration</h6><p>6 weeks</p></div>
                <div className="archetype__meta-item"><h6>Team</h6><p>2 senior</p></div>
              </div>
              <div className="archetype__fee">SAR 125k<small>fixed-fee</small></div>
            </div>

            <div className="archetype">
              <span className="archetype__no">A — 06</span>
              <div>
                <span className="archetype__sector">B2B SaaS · Pre-IPO India</span>
                <h3 className="archetype__title">Vendor risk program for pre-IPO SaaS, 180+ vendors</h3>
                <p className="archetype__desc">
                  Vendor onboarding diligence pack, standard contractual clauses library, ongoing vendor risk register with classification across 180+ third parties, integration with procurement workflow.
                </p>
              </div>
              <div className="archetype__meta">
                <div className="archetype__meta-item"><h6>Duration</h6><p>14 weeks</p></div>
                <div className="archetype__meta-item"><h6>Team</h6><p>3 senior + 1 PM</p></div>
              </div>
              <div className="archetype__fee">SAR 295k<small>phase-billed</small></div>
            </div>
          </div>
        </div>
      </section>

      {/* Fee bands */}
      <section className="section">
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">04 — Fee structure</span>
              <h2 className="display h2 sec-head__title mt-m">
                Fixed-fee, <em>banded</em> by size.
              </h2>
            </div>
            <div className="sec-head__intro">
              <p>
                Three rough size bands. The exact fee is fixed in the SOW before kickoff — no time-and-materials creep, no scope-driven billing increases without a formal change order. Milestone billing tied to phase completion, with a 30-day warranty period after closeout.
              </p>
            </div>
          </div>

          <div className="fee-bands reveal">
            <div className="fee-band">
              <span className="fee-band__tier">Tier 01</span>
              <h3 className="fee-band__name">Focused project</h3>
              <div className="fee-band__amount">SAR 80 — 150k</div>
              <p className="fee-band__detail">
                Single workstream, single jurisdiction, defined deliverable set. 4 — 6 weeks typical.
              </p>
              <ul className="fee-band__list">
                <li>RoPA build (single entity)</li>
                <li>Targeted DPIA library</li>
                <li>Single-corridor TIA &amp; SCC build</li>
                <li>Breach playbook deployment</li>
              </ul>
            </div>
            <div className="fee-band fee-band--feature">
              <span className="fee-band__tier">Tier 02 · Most common</span>
              <h3 className="fee-band__name">Standard project</h3>
              <div className="fee-band__amount">SAR 180 — 350k</div>
              <p className="fee-band__detail">
                Multi-workstream, two-to-three jurisdictions, multi-entity scope. 8 — 12 weeks typical.
              </p>
              <ul className="fee-band__list">
                <li>RoPA build (multi-entity)</li>
                <li>DPIA library across 15 — 30 systems</li>
                <li>Consent &amp; DSR machinery deployment</li>
                <li>Vendor risk program (mid-scale)</li>
              </ul>
            </div>
            <div className="fee-band">
              <span className="fee-band__tier">Tier 03</span>
              <h3 className="fee-band__name">Program build</h3>
              <div className="fee-band__amount">SAR 400k+</div>
              <p className="fee-band__detail">
                Full program, multi-jurisdiction, group-wide. 12 — 16+ weeks, phase-gated billing.
              </p>
              <ul className="fee-band__list">
                <li>End-to-end privacy program</li>
                <li>Multi-jurisdiction transfer mechanism</li>
                <li>Group-wide vendor risk program</li>
                <li>DPDP / PDPL / GDPR concurrent build</li>
              </ul>
            </div>
          </div>

          <p style={{ marginTop: 36, fontSize: 14, lineHeight: 1.6, color: "var(--ink-soft)", maxWidth: "80ch" }}>
            <strong style={{ fontFamily: "var(--font-display)", fontWeight: 500, color: "var(--ink)" }}>Always included:</strong>{" "}
            senior practitioner time, all interviews and document review, draft and final deliverables, weekly status meetings, quality-gate review before each handoff, 30-day post-closeout warranty period.
            <br /><br />
            <strong style={{ fontFamily: "var(--font-display)", fontWeight: 500, color: "var(--ink)" }}>Never bundled in:</strong>{" "}
            third-party platform licences, travel beyond Riyadh / Bengaluru / Mumbai (billed at cost), legal opinion as primary counsel, ongoing operational running costs after closeout.
          </p>
        </div>
      </section>

      {/* Engagement governance */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">05 — Engagement governance</span>
              <h2 className="display h2 sec-head__title mt-m">
                How we <em>actually run</em> a project.
              </h2>
            </div>
            <div className="sec-head__intro">
              <p>
                Six operating principles applied to every project engagement. They are not aspirational — they are how we structure the work so the deliverable arrives on schedule and survives external review.
              </p>
            </div>
          </div>

          <div className="gov-grid reveal">
            <div className="gov-grid__item">
              <span className="gov-grid__no">01</span>
              <h3 className="gov-grid__title">Single point of accountability</h3>
              <p className="gov-grid__desc">
                One named senior practice lead on the SOW. Same person on the kickoff call, the weekly status, the quality gate, and the closeout — for the entire project.
              </p>
            </div>
            <div className="gov-grid__item">
              <span className="gov-grid__no">02</span>
              <h3 className="gov-grid__title">Weekly status, against milestones</h3>
              <p className="gov-grid__desc">
                Weekly written status update mapped to milestone schedule. Red / amber / green per workstream. Issues flagged the week they appear, not the week they bite.
              </p>
            </div>
            <div className="gov-grid__item">
              <span className="gov-grid__no">03</span>
              <h3 className="gov-grid__title">Quality gate before handoff</h3>
              <p className="gov-grid__desc">
                Every deliverable goes through internal QC against firm methodology before it reaches you. Findings register reviewed for clause-anchoring; methodology checked for regulatory currency.
              </p>
            </div>
            <div className="gov-grid__item">
              <span className="gov-grid__no">04</span>
              <h3 className="gov-grid__title">Documented evidence trail</h3>
              <p className="gov-grid__desc">
                Every interview, document reviewed, decision taken — logged. The audit trail is itself a deliverable, handed to your DPO at closeout for use in future regulator reviews.
              </p>
            </div>
            <div className="gov-grid__item">
              <span className="gov-grid__no">05</span>
              <h3 className="gov-grid__title">Change-order discipline</h3>
              <p className="gov-grid__desc">
                Scope changes get written change orders, not informal email creep. Cost and timeline impact agreed before the change is executed. No surprise invoices at the end.
              </p>
            </div>
            <div className="gov-grid__item">
              <span className="gov-grid__no">06</span>
              <h3 className="gov-grid__title">Closeout, then warranty</h3>
              <p className="gov-grid__desc">
                Formal closeout meeting, lessons-learned summary, named handoff to your team. 30-day warranty for clarification questions and minor adjustments at no additional cost.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Fit / not fit */}
      <section className="section section--alt" style={{ background: "rgba(239,230,248,0.4)" }}>
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">06 — Right fit, wrong fit</span>
              <h2 className="display h2 sec-head__title mt-m">
                When a project is <em>and isn&apos;t</em> the answer.
              </h2>
            </div>
            <div className="sec-head__intro">
              <p>
                A project engagement is not the right shape for every privacy problem. The two columns below are the honest test we apply at scoping — and what we will tell you, candidly, on the first call.
              </p>
            </div>
          </div>

          <div className="two-col reveal">
            <div>
              <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 500, fontSize: 22, color: "var(--ink)", marginBottom: 24 }}>
                Project is the right shape when
              </h3>
              <div className="two-col__list">
                <div className="two-col__item">
                  <h4>Scope is definable in advance</h4>
                  <p>You know what the deliverable looks like — RoPA, DPIA library, consent platform, transfer mechanism. The shape of &ldquo;done&rdquo; is clear.</p>
                </div>
                <div className="two-col__item">
                  <h4>Timeline has an end</h4>
                  <p>The work has a finite arc. There&apos;s a board date, a regulator deadline, a diligence window — and the project is sized to land before it.</p>
                </div>
                <div className="two-col__item">
                  <h4>Stakeholders are available</h4>
                  <p>You can commit DPO, IT, legal and business stakeholder time during the delivery window. Privacy projects fail when the inputs aren&apos;t available.</p>
                </div>
                <div className="two-col__item">
                  <h4>Internal team can take handoff</h4>
                  <p>There&apos;s an in-house DPO or compliance team who will own the deliverable after closeout. Without that, you may need a DPOaaS retainer instead.</p>
                </div>
              </div>
            </div>
            <div>
              <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 500, fontSize: 22, color: "var(--ink)", marginBottom: 24 }}>
                Project is <em style={{ fontStyle: "italic", color: "var(--violet)" }}>not</em> the right shape when
              </h3>
              <div className="two-col__list">
                <div className="two-col__item">
                  <h4>You need standing oversight</h4>
                  <p>If the requirement is ongoing senior privacy oversight rather than a finite deliverable, you need a DPOaaS retainer, not a project.</p>
                </div>
                <div className="two-col__item">
                  <h4>Scope is genuinely unknown</h4>
                  <p>If you can&apos;t yet articulate the deliverable, start with a Readiness Review. The output will tell you what projects you actually need.</p>
                </div>
                <div className="two-col__item">
                  <h4>You need second-opinion only</h4>
                  <p>If you have an in-house DPO and just need senior backup or escalation cover, that&apos;s a standing advisory retainer — much smaller commitment.</p>
                </div>
                <div className="two-col__item">
                  <h4>Active regulator inspection</h4>
                  <p>If a regulator letter has already arrived and the inspection is in seven days, this is the wrong shape. Speak to us about an interim DPO or breach response retainer.</p>
                </div>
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
              <span className="eyebrow">07 — Common questions</span>
              <h2 className="display h2 sec-head__title mt-m">
                Things people <em>ask</em> on the first call.
              </h2>
            </div>
            <div className="sec-head__intro">
              <p>
                The questions below come up at scoping. If yours is not here, the intake form below is the right place — a senior member of the practice will respond within one working day.
              </p>
            </div>
          </div>

          <div className="faq-list reveal">
            <div className="faq">
              <div className="faq__q">
                How big can a project actually be?<span className="faq__sign">＋</span>
              </div>
              <div className="faq__a">
                In practice, anywhere from a 4-week single-workstream RoPA build to a 16-week multi-jurisdiction program. Beyond 16 weeks, we phase the engagement into sub-projects with separate SOWs and gates between them — both for billing discipline and so you have a defined exit point at each phase if priorities shift.
              </div>
            </div>
            <div className="faq">
              <div className="faq__q">
                Can you run multiple parallel projects?<span className="faq__sign">＋</span>
              </div>
              <div className="faq__a">
                Yes — multi-track engagements are common, especially for groups running concurrent program builds across business units. Each track gets its own SOW, named lead and milestone schedule, with a single coordinating practice lead across all of them. We will not run more parallel tracks than we can senior-staff to the standard the firm holds.
              </div>
            </div>
            <div className="faq">
              <div className="faq__q">
                What happens if scope grows mid-flight?<span className="faq__sign">＋</span>
              </div>
              <div className="faq__a">
                A formal change order. Cost and timeline impact agreed in writing before the change is executed. We will not absorb scope creep silently and we will not surprise you with an inflated invoice at closeout — both are bad for the relationship and both are avoidable with discipline at scoping.
              </div>
            </div>
            <div className="faq">
              <div className="faq__q">
                Can we add internal team members alongside yours?<span className="faq__sign">＋</span>
              </div>
              <div className="faq__a">
                Strongly encouraged. A &ldquo;shadowed&rdquo; engagement — where one of your in-house team works alongside our practice lead — is the cleanest way to ensure handoff sticks. We bake shadowing into the SOW at no additional cost; the only requirement is that the shadowed person can commit the time.
              </div>
            </div>
            <div className="faq">
              <div className="faq__q">
                What if we are not happy with a deliverable?<span className="faq__sign">＋</span>
              </div>
              <div className="faq__a">
                Built-in QC gates mean it should not happen — but if it does, we revise it. Each milestone has a written acceptance criterion in the SOW. If the deliverable does not meet that criterion, we rework it at no additional cost. The 30-day post-closeout warranty period covers minor adjustments and clarification questions in the same way.
              </div>
            </div>
            <div className="faq">
              <div className="faq__q">
                What does the handoff to our team actually look like?<span className="faq__sign">＋</span>
              </div>
              <div className="faq__a">
                A formal closeout session — typically 90 minutes — where the named practice lead walks your team through the deliverables, the methodology, the maintenance approach and the open items. Followed by a written lessons-learned summary, the full evidence trail, and a 30-day window for any clarification questions.
              </div>
            </div>
            <div className="faq">
              <div className="faq__q">
                Can a project become an ongoing retainer afterwards?<span className="faq__sign">＋</span>
              </div>
              <div className="faq__a">
                Often, yes. Many clients move from a program-build project to a DPOaaS retainer or a standing advisory arrangement once the program is operational. Both are scoped and contracted separately — we don&apos;t bundle a retainer into the project SOW because the commercial test is different.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Booking form */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">08 — Brief the project</span>
              <h2 className="display h2 sec-head__title mt-m">
                Tell us what <em>&ldquo;done&rdquo;</em> looks like.
              </h2>
            </div>
            <div className="sec-head__intro">
              <p>
                A senior member of the practice will respond within one working day with proposed scoping. Submissions go to a practitioner — never a sales desk.
              </p>
            </div>
          </div>

          <form className="form reveal" id="projectForm" style={{ maxWidth: 920 }}>
            <div className="form__row">
              <div className="form__field">
                <label htmlFor="p-name">Full name</label>
                <input type="text" id="p-name" name="name" required />
              </div>
              <div className="form__field">
                <label htmlFor="p-org">Organisation</label>
                <input type="text" id="p-org" name="organisation" required />
              </div>
            </div>
            <div className="form__row">
              <div className="form__field">
                <label htmlFor="p-role">Your role</label>
                <input type="text" id="p-role" name="role" placeholder="DPO · CISO · GC · CFO · CEO" />
              </div>
              <div className="form__field">
                <label htmlFor="p-email">Work email</label>
                <input type="email" id="p-email" name="email" required />
              </div>
            </div>
            <div className="form__row">
              <div className="form__field">
                <label htmlFor="p-archetype">Project archetype (best match)</label>
                <select id="p-archetype" name="archetype" required defaultValue="">
                  <option value="">Select…</option>
                  <option>RoPA build &amp; maintenance handoff</option>
                  <option>DPIA library &amp; methodology rollout</option>
                  <option>End-to-end privacy program build</option>
                  <option>Consent &amp; DSR machinery deployment</option>
                  <option>Cross-border transfer mechanism build</option>
                  <option>Vendor / third-party risk program</option>
                  <option>Other / bespoke (describe in brief)</option>
                </select>
              </div>
              <div className="form__field">
                <label htmlFor="p-jurisdiction">Primary jurisdiction</label>
                <select id="p-jurisdiction" name="jurisdiction" required defaultValue="">
                  <option value="">Select…</option>
                  <option>KSA — Saudi Arabia PDPL</option>
                  <option>UAE — Federal PDPL</option>
                  <option>India — DPDP Act 2023</option>
                  <option>GCC (Qatar / Bahrain / Kuwait)</option>
                  <option>EU / UK — GDPR</option>
                  <option>Multi-jurisdiction (specify in brief)</option>
                </select>
              </div>
            </div>
            <div className="form__row">
              <div className="form__field">
                <label htmlFor="p-size">Estimated project size</label>
                <select id="p-size" name="size" defaultValue="">
                  <option value="">Select…</option>
                  <option>Tier 1 — Focused (4 — 6 weeks)</option>
                  <option>Tier 2 — Standard (8 — 12 weeks)</option>
                  <option>Tier 3 — Program build (12 — 16+ weeks)</option>
                  <option>Not yet sure — help us scope</option>
                </select>
              </div>
              <div className="form__field">
                <label htmlFor="p-deadline">Hard deadline (if any)</label>
                <input type="text" id="p-deadline" name="deadline" placeholder="e.g. board meeting Q2, regulator submission, IPO Q4" />
              </div>
            </div>
            <div className="form__row">
              <div className="form__field">
                <label htmlFor="p-entities">Entities in scope</label>
                <select id="p-entities" name="entities" defaultValue="">
                  <option value="">Select…</option>
                  <option>1 entity</option>
                  <option>2 — 5 entities</option>
                  <option>6 — 10 entities</option>
                  <option>10+ entities</option>
                  <option>Not yet defined</option>
                </select>
              </div>
              <div className="form__field">
                <label htmlFor="p-team">In-house team capacity</label>
                <select id="p-team" name="team" defaultValue="">
                  <option value="">Select…</option>
                  <option>Strong — DPO + privacy team</option>
                  <option>Moderate — DPO, no team</option>
                  <option>Light — compliance lead, no DPO</option>
                  <option>None yet — building in parallel</option>
                </select>
              </div>
            </div>
            <div className="form__row">
              <div className="form__field form__field--full">
                <label htmlFor="p-brief">What does &ldquo;done&rdquo; look like?</label>
                <textarea
                  id="p-brief"
                  name="brief"
                  placeholder="A few lines on the deliverable, the regulator surface, any constraints we should know about, and the date by which the project needs to land."
                  rows="5"
                ></textarea>
              </div>
            </div>
            <button type="submit" className="btn btn--primary form__submit">
              Brief the practice
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </button>
            <p style={{ marginTop: 18, fontFamily: "var(--font-mono)", fontSize: "10.5px", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--ink-soft)" }}>
              Senior practitioner response within 1 working day · Submissions are not passed to a sales desk
            </p>
          </form>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-band">
        <div className="container">
          <div className="cta-band__inner reveal">
            <h2 className="cta-band__title">
              Not sure yet whether project is the <em>right shape?</em>
            </h2>
            <div>
              <p className="cta-band__intro">
                A 30-minute scoping call costs nothing. We will tell you honestly whether a project engagement is the right answer for what you are trying to do — or whether a Readiness Review, a DPOaaS retainer or an embedded interim DPO would land better. Sometimes the answer is none of the above, and we will tell you that too.
              </p>
              <Link href="/contact" className="btn btn--primary">
                Schedule a call <span className="btn__arrow"></span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
