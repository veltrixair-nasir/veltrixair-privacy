"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import "./styles.scss";

export default function VendorRiskPage() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname !== "/vendor-risk" || typeof window === "undefined") return;
    const syncScroll = () => {
      const hash = window.location.hash;
      if (hash) {
        const id = decodeURIComponent(hash.slice(1));
        const el = document.getElementById(id);
        if (el) {
          requestAnimationFrame(() => {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
          });
          return;
        }
      }
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    };
    syncScroll();
    window.addEventListener("hashchange", syncScroll);
    return () => window.removeEventListener("hashchange", syncScroll);
  }, [pathname]);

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
    if (!faqs.length) return;
    const handlers = [];
    faqs.forEach((el) => {
      const onClick = () => {
        const wasOpen = el.classList.contains("is-open");
        faqs.forEach((o) => o.classList.remove("is-open"));
        if (!wasOpen) el.classList.add("is-open");
      };
      el.addEventListener("click", onClick);
      handlers.push([el, onClick]);
    });
    return () => {
      handlers.forEach(([el, fn]) => el.removeEventListener("click", fn));
    };
  }, []);

  return (
    <>
      {/* Page intro */}
      <section className="page-intro">
        <div className="container">
          <div className="page-intro__crumb">Service · Vendor &amp; Third-Party Risk</div>
          <h1 className="page-intro__title display reveal">
            The breach is most likely to come <em>from a vendor.</em>
          </h1>
          <p className="page-intro__lede reveal">
            Your organisation processes personal data through dozens — sometimes hundreds — of third parties. The regulator does not care which one had the breach. The regulator looks at you, and asks whether you knew the vendor existed, whether the contract held, and whether the diligence was real. We build the program that lets you answer all three.
          </p>

          <div className="reg-stats reveal">
            <div className="reg-stat">
              <div className="reg-stat__num"><em>~</em>60<em>%</em></div>
              <span className="reg-stat__label">Of material breaches</span>
              <p className="reg-stat__source">
                Of large enterprise data breaches over the past 36 months originated at a third-party processor or sub-processor — not the controller&apos;s own infrastructure.
                <span className="reg-stat__cite">Industry breach analyses, 2023 — 2025</span>
              </p>
            </div>
            <div className="reg-stat">
              <div className="reg-stat__num">Art. 28</div>
              <span className="reg-stat__label">GDPR / mirrored in PDPL &amp; DPDP</span>
              <p className="reg-stat__source">
                Controllers carry the obligation to use only processors who provide sufficient guarantees of appropriate technical and organisational measures. The clause has near-equivalents across KSA PDPL, UAE PDPL and India DPDP Act 2023.
                <span className="reg-stat__cite">Mirrored: KSA PDPL Art. 31 · DPDP § 8</span>
              </p>
            </div>
            <div className="reg-stat">
              <div className="reg-stat__num">SDF</div>
              <span className="reg-stat__label">Significant Data Fiduciary</span>
              <p className="reg-stat__source">
                Under DPDP Act 2023, organisations notified as Significant Data Fiduciaries face explicit additional obligations on third-party engagement, breach notification, DPO appointment and audit. Vendor risk is a named pillar of compliance.
                <span className="reg-stat__cite">India DPDP Act 2023 § 10</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What we deliver */}
      <section className="section">
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">01 — What we deliver</span>
              <h2 className="display h2 sec-head__title mt-m">
                A working <em>vendor risk program</em>.
              </h2>
            </div>
            <div className="sec-head__intro">
              <p>
                The deliverable is not a register that your DPO maintains alone, abandoned within six months. The deliverable is a working program — inventory, classification, diligence pack, contractual library, monitoring cadence, breach-response coordination, offboarding protocol — wired into your procurement and security workflows so it stays alive between audits.
              </p>
            </div>
          </div>

          <div className="services-grid reveal">
            <div className="service">
              <span className="service__no">D-01</span>
              <h3 className="service__title">Vendor inventory &amp; classification</h3>
              <p className="service__desc">
                Personal-data-touching vendor inventory built from procurement records, finance ledger, IT system mapping and DSR-flow analysis. Classified by risk tier with a documented methodology your DPO can apply consistently to new vendors.
              </p>
              <ul className="service__list">
                <li>Discovery across 4 — 6 source systems</li>
                <li>4-tier classification methodology</li>
                <li>Sub-processor visibility &amp; mapping</li>
              </ul>
            </div>
            <div className="service">
              <span className="service__no">D-02</span>
              <h3 className="service__title">Onboarding diligence pack</h3>
              <p className="service__desc">
                Tiered diligence questionnaires — long-form for Tier 1 / 2 critical processors, short-form for Tier 3 / 4 minimal-data engagements. Diligence outputs flow into the register; gaps surface before contract execution.
              </p>
              <ul className="service__list">
                <li>Long-form Tier 1 — 2 questionnaire</li>
                <li>Short-form Tier 3 — 4 questionnaire</li>
                <li>Diligence-to-contract handoff workflow</li>
              </ul>
            </div>
            <div className="service">
              <span className="service__no">D-03</span>
              <h3 className="service__title">Contractual controls &amp; DPA library</h3>
              <p className="service__desc">
                Master Data Processing Addendum mapped to the regulators in scope, with jurisdiction-specific Schedule 4 processing-instruction templates and supplementary clauses for sensitive-category, child, or biometric data processing.
              </p>
              <ul className="service__list">
                <li>Master DPA (multi-jurisdiction)</li>
                <li>Schedule 4 processing-instruction templates</li>
                <li>Sensitive-category supplementary clauses</li>
              </ul>
            </div>
            <div className="service">
              <span className="service__no">D-04</span>
              <h3 className="service__title">Cross-border transfer mechanism</h3>
              <p className="service__desc">
                Per-vendor TIA where the corridor demands it. SCC selection (EU 2021/914 modules), India-specific contractual approach for restricted transfers, KSA PDPL approved mechanisms, intra-group BCR architecture for groups operating regionally.
              </p>
              <ul className="service__list">
                <li>Per-vendor Transfer Impact Assessment</li>
                <li>SCC selection &amp; module mapping</li>
                <li>Intra-group BCR architecture (where relevant)</li>
              </ul>
            </div>
            <div className="service">
              <span className="service__no">D-05</span>
              <h3 className="service__title">Ongoing monitoring &amp; attestation</h3>
              <p className="service__desc">
                Annual attestation cycle with re-diligence triggers (M&amp;A, sub-processor change, breach event, control-environment shift). Surveillance window for high-risk Tier 1 vendors with quarterly check-ins instead of annual.
              </p>
              <ul className="service__list">
                <li>Annual attestation cycle &amp; calendar</li>
                <li>Re-diligence trigger criteria</li>
                <li>Tier 1 quarterly surveillance cadence</li>
              </ul>
            </div>
            <div className="service">
              <span className="service__no">D-06</span>
              <h3 className="service__title">Breach response coordination</h3>
              <p className="service__desc">
                Vendor-side breach playbook — notification-receipt protocol, joint investigation governance, regulator notification call (which clock applies, who notifies whom), individual notification scoping where the controller obligation lands on you.
              </p>
              <ul className="service__list">
                <li>Vendor breach notification protocol</li>
                <li>Joint investigation governance</li>
                <li>Regulator notification call decision tree</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Vendor lifecycle pipeline */}
      <section className="section approach">
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">02 — The vendor lifecycle</span>
              <h2 className="display h2 sec-head__title mt-m">
                Six phases, every <em>vendor</em>, every time.
              </h2>
            </div>
            <div className="sec-head__intro">
              <p>
                Every vendor that touches personal data moves through the same six-phase lifecycle. The discipline is not in inventing it — it is in actually applying it consistently to new vendors, and reapplying it when the relationship materially changes.
              </p>
            </div>
          </div>

          <div className="lifecycle-pipe reveal">
            <div className="lifecycle-pipe__phase">
              <span className="lifecycle-pipe__no">PHASE 01</span>
              <h4 className="lifecycle-pipe__title">Discover</h4>
              <p className="lifecycle-pipe__desc">
                Find the vendor. Procurement record, ledger entry, IT integration log — every channel the relationship could have entered through.
              </p>
            </div>
            <div className="lifecycle-pipe__phase">
              <span className="lifecycle-pipe__no">PHASE 02</span>
              <h4 className="lifecycle-pipe__title">Classify</h4>
              <p className="lifecycle-pipe__desc">
                Risk-tier the vendor. Data category, volume, jurisdiction, role (controller / processor / sub-processor), control surface.
              </p>
            </div>
            <div className="lifecycle-pipe__phase">
              <span className="lifecycle-pipe__no">PHASE 03</span>
              <h4 className="lifecycle-pipe__title">Diligence</h4>
              <p className="lifecycle-pipe__desc">
                Tier-appropriate diligence pack — Tier 1 / 2 long-form, Tier 3 / 4 short-form. Outputs feed the register and surface contract gaps.
              </p>
            </div>
            <div className="lifecycle-pipe__phase">
              <span className="lifecycle-pipe__no">PHASE 04</span>
              <h4 className="lifecycle-pipe__title">Contract</h4>
              <p className="lifecycle-pipe__desc">
                DPA execution, Schedule 4 processing instructions, transfer mechanism, sub-processor consent terms. Master library applied; bespoke where the case demands.
              </p>
            </div>
            <div className="lifecycle-pipe__phase">
              <span className="lifecycle-pipe__no">PHASE 05</span>
              <h4 className="lifecycle-pipe__title">Operate</h4>
              <p className="lifecycle-pipe__desc">
                Annual attestation cycle. Re-diligence on triggers (M&amp;A, sub-processor change, breach). Tier 1 quarterly surveillance.
              </p>
            </div>
            <div className="lifecycle-pipe__phase">
              <span className="lifecycle-pipe__no">PHASE 06</span>
              <h4 className="lifecycle-pipe__title">Offboard</h4>
              <p className="lifecycle-pipe__desc">
                Documented offboarding — data return / deletion certification, sub-processor wind-down, register update, ongoing-confidentiality terms.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Classification matrix */}
      <section className="section">
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">03 — Classification matrix</span>
              <h2 className="display h2 sec-head__title mt-m">
                Four tiers, each with its own <em>discipline</em>.
              </h2>
            </div>
            <div className="sec-head__intro">
              <p>
                The vendor risk program treats vendors differently by tier. A SaaS HRIS holding payroll data does not get the same diligence as a coffee-machine-leasing supplier — both are &ldquo;vendors&rdquo;, but only one is a privacy risk surface. The matrix below is the methodology applied at classification.
              </p>
            </div>
          </div>

          <div className="reveal">
            <table className="class-matrix">
              <thead>
                <tr>
                  <th>Tier &amp; profile</th>
                  <th>Diligence depth</th>
                  <th>Contractual controls</th>
                  <th>Monitoring cadence</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td data-label="Tier & profile">
                    <div className="class-tier">
                      <span className="class-tier__num">Tier 01</span>
                      <span className="class-tier__name">Critical processor</span>
                      <span className="class-tier__chip class-tier__chip--critical">Critical</span>
                      <span style={{ fontSize: 12, color: "var(--ink-soft)", marginTop: 6 }}>
                        Sensitive-category data, large volume, primary processor (HRIS, EHR, payroll, customer database)
                      </span>
                    </div>
                  </td>
                  <td data-label="Diligence depth">
                    Long-form questionnaire. SOC 2 Type II / ISO 27701 evidence required. Sub-processor list reviewed. Optional on-site or video walk-through for novel critical engagements.
                  </td>
                  <td data-label="Contractual controls">
                    Full master DPA + jurisdiction-specific Schedule 4 + sensitive-category supplementary clauses. Sub-processor consent regime explicit. Transfer mechanism per corridor.
                  </td>
                  <td data-label="Monitoring cadence">
                    Quarterly surveillance window. Annual full re-diligence. Trigger re-diligence on any sub-processor change, M&amp;A event, or material control-environment shift.
                  </td>
                </tr>
                <tr>
                  <td data-label="Tier & profile">
                    <div className="class-tier">
                      <span className="class-tier__num">Tier 02</span>
                      <span className="class-tier__name">Standard processor</span>
                      <span className="class-tier__chip class-tier__chip--high">High</span>
                      <span style={{ fontSize: 12, color: "var(--ink-soft)", marginTop: 6 }}>
                        Personal data at scale, non-sensitive primary use (CRM, marketing automation, support platform, analytics)
                      </span>
                    </div>
                  </td>
                  <td data-label="Diligence depth">
                    Long-form questionnaire. SOC 2 / ISO 27001 evidence preferred. Sub-processor list reviewed. Diligence reapplied at annual cycle.
                  </td>
                  <td data-label="Contractual controls">
                    Master DPA + jurisdiction-specific Schedule 4. Standard sub-processor consent terms. Transfer mechanism per corridor.
                  </td>
                  <td data-label="Monitoring cadence">
                    Annual attestation cycle. Trigger re-diligence on sub-processor or M&amp;A change. No standing surveillance window.
                  </td>
                </tr>
                <tr>
                  <td data-label="Tier & profile">
                    <div className="class-tier">
                      <span className="class-tier__num">Tier 03</span>
                      <span className="class-tier__name">Sub-processor / occasional</span>
                      <span className="class-tier__chip class-tier__chip--standard">Standard</span>
                      <span style={{ fontSize: 12, color: "var(--ink-soft)", marginTop: 6 }}>
                        Limited or occasional personal data exposure, secondary processor, or data-light operational tools
                      </span>
                    </div>
                  </td>
                  <td data-label="Diligence depth">
                    Short-form questionnaire. Self-attestation acceptable. Inheritable diligence from parent processor where applicable.
                  </td>
                  <td data-label="Contractual controls">
                    Standard DPA terms. Schedule 4 light. Sub-processor consent at parent level (where Tier 1 / 2 parent already covers).
                  </td>
                  <td data-label="Monitoring cadence">
                    Annual attestation only. Re-diligence on material change at parent processor.
                  </td>
                </tr>
                <tr>
                  <td data-label="Tier & profile">
                    <div className="class-tier">
                      <span className="class-tier__num">Tier 04</span>
                      <span className="class-tier__name">No-data &amp; minimal</span>
                      <span className="class-tier__chip class-tier__chip--minimal">Minimal</span>
                      <span style={{ fontSize: 12, color: "var(--ink-soft)", marginTop: 6 }}>
                        Vendor relationship with no personal-data processing in scope, or de minimis incidental exposure
                      </span>
                    </div>
                  </td>
                  <td data-label="Diligence depth">
                    Self-attestation of no-data status. Spot-check during annual cycle. Reclassified up if a privacy-affecting service is added.
                  </td>
                  <td data-label="Contractual controls">
                    No-DPA confirmation language in standard procurement contract. Confidentiality terms baseline.
                  </td>
                  <td data-label="Monitoring cadence">
                    Annual self-attestation. Reclassification triggered by service-scope change.
                  </td>
                </tr>
              </tbody>
            </table>

            <p style={{ marginTop: 24, fontSize: "13.5px", lineHeight: 1.6, color: "var(--ink-soft)", maxWidth: "80ch" }}>
              <strong style={{ fontFamily: "var(--font-display)", fontWeight: 500, color: "var(--ink)" }}>
                Tiering is set by the methodology, not the relationship.
              </strong>{" "}
              A long-standing vendor that handles sensitive-category data is Tier 01 regardless of how comfortable the procurement team is with them. A new vendor that does not touch personal data is Tier 04 regardless of how strategic the partnership is. The methodology is the methodology.
            </p>
          </div>
        </div>
      </section>

      {/* Deliverable set */}
      <section className="section section--alt" style={{ background: "rgba(239,230,248,0.4)" }}>
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">04 — What good looks like</span>
              <h2 className="display h2 sec-head__title mt-m">
                Eight artefacts, <em>handed</em> to your team.
              </h2>
            </div>
            <div className="sec-head__intro">
              <p>
                The full deliverable set at engagement closeout. Each artefact is built to be maintained by your in-house team — methodology documented, templates editable, decision logic explicit. The work survives the engagement.
              </p>
            </div>
          </div>

          <div className="deliv-grid reveal">
            <div className="deliv">
              <span className="deliv__no">01</span>
              <div>
                <h4 className="deliv__title">Vendor inventory register</h4>
                <p className="deliv__desc">
                  Working register of every personal-data-touching vendor, with role, data categories, classification tier, jurisdiction, contract status, monitoring cadence and named owner.
                </p>
              </div>
            </div>
            <div className="deliv">
              <span className="deliv__no">02</span>
              <div>
                <h4 className="deliv__title">Classification methodology</h4>
                <p className="deliv__desc">
                  Documented rules for assigning vendors to Tier 01 — 04 based on data sensitivity, volume, processor role and control surface. Decision tree with worked examples.
                </p>
              </div>
            </div>
            <div className="deliv">
              <span className="deliv__no">03</span>
              <div>
                <h4 className="deliv__title">DPA library &amp; addendums</h4>
                <p className="deliv__desc">
                  Master Data Processing Addendum mapped to KSA PDPL, India DPDP, UAE PDPL and GDPR. Jurisdiction-specific Schedule 4 templates. Sensitive-category supplementary clauses.
                </p>
              </div>
            </div>
            <div className="deliv">
              <span className="deliv__no">04</span>
              <div>
                <h4 className="deliv__title">Diligence questionnaires</h4>
                <p className="deliv__desc">
                  Long-form (Tier 01 — 02) and short-form (Tier 03 — 04) questionnaires. Mapped to control objectives. Self-attestation forms for Tier 04. Editable template format.
                </p>
              </div>
            </div>
            <div className="deliv">
              <span className="deliv__no">05</span>
              <div>
                <h4 className="deliv__title">Transfer Impact Assessment templates</h4>
                <p className="deliv__desc">
                  Per-corridor TIA templates — KSA → India, UAE → EU, India → US, intra-GCC. SCC module-mapping reference. Onward-transfer governance approach.
                </p>
              </div>
            </div>
            <div className="deliv">
              <span className="deliv__no">06</span>
              <div>
                <h4 className="deliv__title">Annual attestation framework</h4>
                <p className="deliv__desc">
                  12-month attestation calendar with vendor-by-vendor schedule, attestation request templates, response evaluation criteria, escalation path for non-compliant or non-responsive vendors.
                </p>
              </div>
            </div>
            <div className="deliv">
              <span className="deliv__no">07</span>
              <div>
                <h4 className="deliv__title">Breach coordination playbook</h4>
                <p className="deliv__desc">
                  Vendor-breach response protocol — notification receipt, severity rating, joint-investigation governance, regulator notification decision tree, individual notification scoping.
                </p>
              </div>
            </div>
            <div className="deliv">
              <span className="deliv__no">08</span>
              <div>
                <h4 className="deliv__title">Offboarding protocol</h4>
                <p className="deliv__desc">
                  Documented offboarding workflow — data return / deletion certification, sub-processor wind-down, register update, ongoing confidentiality, evidence retention for regulator review.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vendor archetypes */}
      <section className="section">
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">05 — In scope, by archetype</span>
              <h2 className="display h2 sec-head__title mt-m">
                The <em>vendor categories</em> we typically classify.
              </h2>
            </div>
            <div className="sec-head__intro">
              <p>
                A working vendor inventory rarely contains fewer than 60 third parties for a mid-size enterprise, and often runs into the hundreds for groups operating across multiple jurisdictions. Below are the categories that consistently appear across the engagements we have run.
              </p>
            </div>
          </div>

          <div className="vendor-archetypes reveal">
            <div className="vendor-arch">
              <svg className="vendor-arch__icon" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.4">
                <rect x="4" y="8" width="24" height="16" rx="2" />
                <path d="M4 14h24M10 8v-3M22 8v-3" />
              </svg>
              <h4 className="vendor-arch__title">Cloud infrastructure</h4>
              <span className="vendor-arch__examples">AWS · Azure · GCP · Oracle Cloud</span>
              <p className="vendor-arch__class">Tier 01 — Critical processor. Cross-border by default; SCCs required.</p>
            </div>
            <div className="vendor-arch">
              <svg className="vendor-arch__icon" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.4">
                <rect x="4" y="6" width="24" height="20" rx="2" />
                <path d="M4 12h24M9 18h14M9 22h10" />
              </svg>
              <h4 className="vendor-arch__title">SaaS platforms</h4>
              <span className="vendor-arch__examples">CRM · HRIS · ERP · Support tools</span>
              <p className="vendor-arch__class">Tier 01 — 02. Often have sub-processors of their own.</p>
            </div>
            <div className="vendor-arch">
              <svg className="vendor-arch__icon" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.4">
                <path d="M6 22 L12 16 L18 20 L26 8M22 8h4v4" />
              </svg>
              <h4 className="vendor-arch__title">Marketing &amp; analytics</h4>
              <span className="vendor-arch__examples">Email · Ad-tech · Web analytics · CDP</span>
              <p className="vendor-arch__class">Tier 02. High-volume processing; consent dependencies.</p>
            </div>
            <div className="vendor-arch">
              <svg className="vendor-arch__icon" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.4">
                <circle cx="11" cy="12" r="4" />
                <circle cx="21" cy="12" r="4" />
                <path d="M5 26c0-3.3 2.7-6 6-6s6 2.7 6 6M15 26c0-3.3 2.7-6 6-6s6 2.7 6 6" />
              </svg>
              <h4 className="vendor-arch__title">HR &amp; payroll</h4>
              <span className="vendor-arch__examples">Payroll bureau · Benefits · Background</span>
              <p className="vendor-arch__class">Tier 01. Sensitive-category data; full diligence pack.</p>
            </div>
            <div className="vendor-arch">
              <svg className="vendor-arch__icon" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.4">
                <circle cx="16" cy="14" r="6" />
                <path d="M16 20v8M10 26h12" />
              </svg>
              <h4 className="vendor-arch__title">Customer support</h4>
              <span className="vendor-arch__examples">Helpdesk · Chat · BPO · Outsourced ops</span>
              <p className="vendor-arch__class">Tier 02. Often involve cross-border BPO arrangements.</p>
            </div>
            <div className="vendor-arch">
              <svg className="vendor-arch__icon" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.4">
                <rect x="6" y="6" width="20" height="20" rx="2" />
                <path d="M11 11h10M11 16h10M11 21h6" />
              </svg>
              <h4 className="vendor-arch__title">Financial services</h4>
              <span className="vendor-arch__examples">Payments · KYC · Credit · Tax</span>
              <p className="vendor-arch__class">Tier 01. Regulated processors; financial-data overlay.</p>
            </div>
            <div className="vendor-arch">
              <svg className="vendor-arch__icon" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.4">
                <path d="M6 12 L16 6 L26 12 L26 22 L16 28 L6 22 Z M6 12 L16 18 L26 12" />
              </svg>
              <h4 className="vendor-arch__title">Logistics &amp; fulfilment</h4>
              <span className="vendor-arch__examples">Couriers · 3PL · Last-mile · Fleet</span>
              <p className="vendor-arch__class">Tier 02 — 03. Customer address &amp; tracking data.</p>
            </div>
            <div className="vendor-arch">
              <svg className="vendor-arch__icon" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.4">
                <path d="M6 22V14l10-8 10 8v8M11 22V18h10v4M11 22h10" />
              </svg>
              <h4 className="vendor-arch__title">Legacy &amp; on-prem</h4>
              <span className="vendor-arch__examples">Maintenance · Hosting · Specialist apps</span>
              <p className="vendor-arch__class">Often missed in modern inventories. Hidden Tier 02 — 03.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Engagement routing */}
      <section className="section section--alt" style={{ background: "rgba(239,230,248,0.4)" }}>
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">06 — How this is delivered</span>
              <h2 className="display h2 sec-head__title mt-m">
                Three engagement <em>shapes</em>.
              </h2>
            </div>
            <div className="sec-head__intro">
              <p>
                Vendor risk work is delivered through one of three engagement shapes — depending on whether you need the program built, the program maintained, or specialist input on a one-off basis. We&apos;ll recommend the right shape at scoping; you can always change later.
              </p>
            </div>
          </div>

          <div className="routing reveal">
            <Link href="/project-engagement" className="route">
              <span className="route__shape">Engagement shape · 01</span>
              <h3 className="route__title">As a project — build the program</h3>
              <p className="route__desc">
                If you need the full program built from zero — inventory, classification, DPA library, attestation framework. Finite scope, fixed-fee, milestone-billed against an SOW. The most common shape for first-time vendor risk programs.
              </p>
              <div className="route__details">
                <div className="route__detail"><span>Typical duration</span><strong>10 — 14 weeks</strong></div>
                <div className="route__detail"><span>Fee band</span><strong>SAR 180k — 350k</strong></div>
                <div className="route__detail"><span>Output</span><strong>Working program + handoff</strong></div>
              </div>
              <div className="route__link">
                See Project Engagement{" "}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </div>
            </Link>

            <Link href="/dpo-as-a-service" className="route">
              <span className="route__shape">Engagement shape · 02</span>
              <h3 className="route__title">Standing — operate the program</h3>
              <p className="route__desc">
                If your program is already built and you need ongoing operational ownership — annual attestation cycle, new-vendor onboarding diligence, breach coordination, register maintenance. Wrapped into a DPOaaS retainer.
              </p>
              <div className="route__details">
                <div className="route__detail"><span>Commitment</span><strong>12-month retainer</strong></div>
                <div className="route__detail"><span>Fee model</span><strong>Monthly tier-based</strong></div>
                <div className="route__detail"><span>Coverage</span><strong>Tier 02 / 03 typical</strong></div>
              </div>
              <div className="route__link">
                See DPOaaS{" "}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </div>
            </Link>

            <Link href="/advisory-retainer" className="route">
              <span className="route__shape">Engagement shape · 03</span>
              <h3 className="route__title">On call — specialist input only</h3>
              <p className="route__desc">
                If your DPO runs the program in-house and just needs senior backup on the harder cases — novel cross-border configurations, vendor refusing standard DPA terms, M&amp;A diligence spike. Block-hour retainer drawn down on demand.
              </p>
              <div className="route__details">
                <div className="route__detail"><span>Commitment</span><strong>12-month, hour-banked</strong></div>
                <div className="route__detail"><span>Fee model</span><strong>SAR 65k — 220k / yr</strong></div>
                <div className="route__detail"><span>Coverage</span><strong>Specialist on call</strong></div>
              </div>
              <div className="route__link">
                See Advisory Retainer{" "}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </div>
            </Link>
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
                Things people <em>ask</em> on first call.
              </h2>
            </div>
            <div className="sec-head__intro">
              <p>
                The questions below come up consistently at scoping. If yours is not here, the contact form below is the right place — a senior member of the practice will respond within one working day.
              </p>
            </div>
          </div>

          <div className="faq-list reveal">
            <div className="faq">
              <div className="faq__q">
                How do you find vendors we don&apos;t know we have?<span className="faq__sign">＋</span>
              </div>
              <div className="faq__a">
                Discovery runs across four to six source systems — procurement records, accounts-payable ledger, IT integration logs, browser/SaaS telemetry, marketing-tag analysis and DSR-flow tracing. We typically find 15 — 25% more vendors than the procurement team had on file. The shadow-IT layer (departmental SaaS subscriptions paid on credit cards) is where most of the missing vendors live.
              </div>
            </div>
            <div className="faq">
              <div className="faq__q">
                Do you negotiate DPAs with vendors directly?<span className="faq__sign">＋</span>
              </div>
              <div className="faq__a">
                For Tier 01 — 02 critical engagements, yes — typically through a tripartite arrangement where your legal team retains primary authority but we draft and run the practitioner-side negotiation. For Tier 03 — 04 we hand the master DPA to your team for execution. The split is documented in the engagement letter and proportioned to the value of practitioner time involved.
              </div>
            </div>
            <div className="faq">
              <div className="faq__q">
                What about vendors who refuse to sign our standard DPA?<span className="faq__sign">＋</span>
              </div>
              <div className="faq__a">
                Common with hyperscale cloud providers, large SaaS platforms and major payment processors — they enforce their own DPA terms and will not sign yours. We map their DPA against our master, identify gaps, and draft supplementary side-letters or addendums for the gaps that matter. Sometimes the answer is &ldquo;their DPA is acceptable and the gap is non-material&rdquo;; sometimes it is &ldquo;this vendor&apos;s terms are not acceptable for sensitive-category processing and you need an alternative.&rdquo; We tell you which.
              </div>
            </div>
            <div className="faq">
              <div className="faq__q">
                Can you cover sub-processors too?<span className="faq__sign">＋</span>
              </div>
              <div className="faq__a">
                Yes, with a tiered approach. Tier 01 vendor sub-processors get reviewed individually as part of the parent diligence. Tier 02 sub-processors are inventoried and the parent&apos;s sub-processor consent terms are reviewed, but we do not run independent diligence on each. Tier 03 / 04 sub-processors are handled at parent level only. The methodology surfaces sub-processor changes as a re-diligence trigger on the parent.
              </div>
            </div>
            <div className="faq">
              <div className="faq__q">
                How often does the register need to be refreshed?<span className="faq__sign">＋</span>
              </div>
              <div className="faq__a">
                The register is a living document, not an annual artefact. New vendors are added at procurement onboarding (with diligence pack triggered by tier). Existing vendors get full attestation refresh annually, and re-diligence on triggered events. Tier 01 vendors have a quarterly surveillance window. The &ldquo;annual refresh&rdquo; model is what fails by month nine; the &ldquo;trigger-driven plus annual&rdquo; model survives.
              </div>
            </div>
            <div className="faq">
              <div className="faq__q">
                What happens when a vendor has a breach?<span className="faq__sign">＋</span>
              </div>
              <div className="faq__a">
                The breach playbook governs: notification receipt logged within hours, severity rating assigned by the DPO (or DPOaaS practice lead), joint-investigation governance triggered, regulator notification clock evaluated for each affected jurisdiction (KSA PDPL, India DPDP, UAE PDPL, GDPR — different clocks), individual notification scoping completed. The vendor is the processor; the controller obligation lands on you, and the playbook makes sure the response is fast enough to land it cleanly.
              </div>
            </div>
            <div className="faq">
              <div className="faq__q">
                Can you handle the security questionnaires that come back to us?<span className="faq__sign">＋</span>
              </div>
              <div className="faq__a">
                Yes — when prospects or customers ask you to fill out their vendor diligence questionnaires (SIG, CAIQ, custom forms), we maintain a master answer library and update it across cycles. Typically delivered through a DPOaaS retainer or a project engagement. The benefit accumulates: the library reduces response time on each subsequent questionnaire significantly.
              </div>
            </div>
            <div className="faq">
              <div className="faq__q">
                Does this cover security risk too, or just privacy?<span className="faq__sign">＋</span>
              </div>
              <div className="faq__a">
                The methodology covers privacy-affecting controls, which overlap substantially with security controls (encryption, access management, breach notification, sub-processor governance) but do not extend to full cybersecurity assurance. For the security-only side — pen testing, red-team exercises, control attestation outside privacy scope — that is a separate cybersecurity engagement, sometimes run in parallel.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-band">
        <div className="container">
          <div className="cta-band__inner reveal">
            <h2 className="cta-band__title">
              Vendor risk is where most <em>programs</em> fail first.
            </h2>
            <div>
              <p className="cta-band__intro">
                A 30-minute scoping call costs nothing. We will tell you honestly what state your vendor risk program is in — and what the right next step is, whether that is a project to build it, a retainer to operate it, or specialist input on a specific vendor question.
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
