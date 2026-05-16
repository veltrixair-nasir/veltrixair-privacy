"use client";

import Link from "next/link";
import { useEffect } from "react";
import "./styles.scss";

export default function UaePdplPage() {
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

  return (
    <>
      {/* Page intro */}
      <section className="page-intro">
        <div className="container">
          <div className="page-intro__crumb">Regulation · United Arab Emirates · PDPL</div>
          <h1 className="page-intro__title display reveal">
            UAE PDPL — <em>three regimes</em>, one country.
          </h1>
          <p className="page-intro__lede reveal">
            The UAE&apos;s data protection landscape is genuinely three frameworks operating in parallel — the Federal Personal Data Protection Law for the mainland, the DIFC Data Protection Law for the Dubai International Financial Centre, and the ADGM Data Protection Regulations for the Abu Dhabi Global Market. Most groups operating in the UAE touch at least two; multinationals with financial activities typically touch all three. The first compliance question is not &ldquo;what does the law require&rdquo; — it is &ldquo;which law applies to which entity.&rdquo;
          </p>

          <div className="glance reveal">
            <div className="glance__item">
              <span className="glance__label">Federal PDPL enacted</span>
              <span className="glance__value">2 January 2022<small>Decree-Law No. 45 of 2021</small></span>
            </div>
            <div className="glance__item">
              <span className="glance__label">Executive Regulations</span>
              <span className="glance__value">Pending<small>Anticipated, not yet published</small></span>
            </div>
            <div className="glance__item">
              <span className="glance__label">DIFC amendment</span>
              <span className="glance__value">15 July 2025<small>Amendment Law No. 1 of 2025</small></span>
            </div>
            <div className="glance__item">
              <span className="glance__label">Free-zone regulators</span>
              <span className="glance__value">UAE Data Office<small>Plus DIFC Commissioner &amp; ADGM ODP</small></span>
            </div>
          </div>
        </div>
      </section>

      {/* Three regimes */}
      <section className="section">
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">01 — Three parallel regimes</span>
              <h2 className="display h2 sec-head__title mt-m">
                Federal, DIFC and ADGM. <em>Different</em> rulebooks.
              </h2>
            </div>
            <div className="sec-head__intro">
              <p>
                The UAE is unusual among privacy jurisdictions in operating three substantively different regimes side by side. Federal PDPL governs the mainland and most non-financial free zones. DIFC and ADGM operate independent, GDPR-aligned regimes within their respective financial free zones. A group with a mainland LLC, a DIFC subsidiary and an ADGM-registered entity faces three distinct rulebooks — three regulators, three penalty regimes, three sets of operational obligations.
              </p>
            </div>
          </div>

          <div className="regime-panel reveal">
            <div className="regime regime--federal">
              <span className="regime__badge">Mainland</span>
              <h3 className="regime__name">Federal PDPL</h3>
              <span className="regime__law">Federal Decree-Law No. 45 of 2021</span>
              <div className="regime__field">
                <span className="regime__field-label">Regulator</span>
                <span className="regime__field-value">UAE Data Office</span>
              </div>
              <div className="regime__field">
                <span className="regime__field-label">Coverage</span>
                <span className="regime__field-value">UAE mainland &amp; non-financial free zones</span>
              </div>
              <div className="regime__field">
                <span className="regime__field-label">Lawful basis</span>
                <span className="regime__field-value">Consent default + 8 alternatives</span>
              </div>
              <div className="regime__field">
                <span className="regime__field-label">Status</span>
                <span className="regime__field-value">Awaiting Executive Regulations</span>
              </div>
              <div className="regime__highlight">
                <strong>Distinctive feature</strong>
                Excludes data already covered by sectoral law — health, banking and credit data sit under separate regimes. Onshore application of PDPL is therefore narrower than its scope suggests on first read.
              </div>
            </div>

            <div className="regime regime--difc">
              <span className="regime__badge">Financial free zone · Dubai</span>
              <h3 className="regime__name">DIFC DP Law</h3>
              <span className="regime__law">Law No. 5 of 2020 · Amended 15 July 2025</span>
              <div className="regime__field">
                <span className="regime__field-label">Regulator</span>
                <span className="regime__field-value">DIFC Commissioner of Data Protection</span>
              </div>
              <div className="regime__field">
                <span className="regime__field-label">Coverage</span>
                <span className="regime__field-value">DIFC-registered entities &amp; DIFC processing</span>
              </div>
              <div className="regime__field">
                <span className="regime__field-label">Lawful basis</span>
                <span className="regime__field-value">GDPR-style — incl. legitimate interests</span>
              </div>
              <div className="regime__field">
                <span className="regime__field-label">Max fine</span>
                <span className="regime__field-value">USD 50,000 per violation (post-July 2025)</span>
              </div>
              <div className="regime__highlight">
                <strong>Distinctive feature</strong>
                Private right of action — data subjects can sue DIFC entities directly for violations. The 2025 amendments transformed enforcement risk from administrative-only to dual-track. Active enforcement track record.
              </div>
            </div>

            <div className="regime regime--adgm">
              <span className="regime__badge">Financial free zone · Abu Dhabi</span>
              <h3 className="regime__name">ADGM DP Regulations</h3>
              <span className="regime__law">ADGM Data Protection Regulations 2021</span>
              <div className="regime__field">
                <span className="regime__field-label">Regulator</span>
                <span className="regime__field-value">ADGM Office of Data Protection</span>
              </div>
              <div className="regime__field">
                <span className="regime__field-label">Coverage</span>
                <span className="regime__field-value">ADGM-registered entities &amp; ADGM processing</span>
              </div>
              <div className="regime__field">
                <span className="regime__field-label">Lawful basis</span>
                <span className="regime__field-value">GDPR-style — incl. legitimate interests</span>
              </div>
              <div className="regime__field">
                <span className="regime__field-label">Max fine</span>
                <span className="regime__field-value">Substantial — schedule-defined</span>
              </div>
              <div className="regime__highlight">
                <strong>Distinctive feature</strong>
                GDPR-style accountability framework with high penalty ceilings. Active administrative enforcement through the ADGM Office of Data Protection. Materially aligned with EU GDPR in obligation structure.
              </div>
            </div>
          </div>

          <p style={{ marginTop: 32, fontSize: 14, lineHeight: 1.6, color: "var(--ink-soft)", maxWidth: "80ch" }}>
            <strong style={{ fontFamily: "var(--font-display)", fontWeight: 500, color: "var(--ink)" }}>
              The first compliance question for any group is jurisdictional mapping.
            </strong>{" "}
            A mainland LLC processes employee data under Federal PDPL. The same group&apos;s DIFC subsidiary processes client data under DIFC law. An ADGM-registered entity processes financial customer data under ADGM regulations. Three frameworks, three regulators, three penalty regimes — all simultaneously applicable depending on which entity holds which data. The rest of this page focuses on the Federal PDPL; the DIFC and ADGM regimes warrant separate working briefs.
          </p>
        </div>
      </section>

      {/* Federal PDPL applicability */}
      <section className="section section--alt" style={{ background: "rgba(239,230,248,0.4)" }}>
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">02 — Federal PDPL applicability</span>
              <h2 className="display h2 sec-head__title mt-m">
                Who Federal PDPL <em>covers</em> (and who it doesn&apos;t).
              </h2>
            </div>
            <div className="sec-head__intro">
              <p>
                Federal PDPL applies to the processing of personal data of individuals in the UAE — by mainland-established controllers and processors, and by foreign controllers and processors processing data of UAE-based subjects. The exclusions are equally important: government data, health data, banking and credit data, and DIFC/ADGM-regulated entities all sit outside the federal regime.
              </p>
            </div>
          </div>

          <div className="applic-grid reveal">
            <div className="applic applic--in">
              <div className="applic__head">
                <span className="applic__role">UAE-based Controller</span>
                <span className="applic__chip">In scope</span>
              </div>
              <p className="applic__desc">
                Any natural or legal person established in the UAE mainland (or a non-financial free zone) that determines the purpose and means of processing personal data. Carries the substantive compliance load — DPO appointment where triggered, RoPA, breach notification, DSR response, security controls, cross-border governance.
              </p>
              <span className="applic__cite">PDPL Article 2 · Articles 7 &amp; 13 — 18</span>
            </div>

            <div className="applic applic--in">
              <div className="applic__head">
                <span className="applic__role">UAE-based Processor</span>
                <span className="applic__chip">In scope</span>
              </div>
              <p className="applic__desc">
                Any party processing personal data on behalf of a Controller. Bound by the controller&apos;s documented instructions; required to implement security controls and respond to controller audit requests. Direct PDPL obligations on RoPA, breach notification and security.
              </p>
              <span className="applic__cite">PDPL Article 8 · Article 9 breach</span>
            </div>

            <div className="applic applic--out">
              <div className="applic__head">
                <span className="applic__role">Foreign Controller / Processor</span>
                <span className="applic__chip applic__chip--out">Extra-territorial</span>
              </div>
              <p className="applic__desc">
                Foreign entities processing personal data of individuals in the UAE — typically where they offer goods or services to those individuals or monitor their behaviour. Federal PDPL applies; structure mirrors GDPR Article 3(2) approach but with a UAE-data-subject test rather than location-of-establishment.
              </p>
              <span className="applic__cite">PDPL Article 2 · Extra-territorial reach</span>
            </div>

            <div className="applic applic--out">
              <div className="applic__head">
                <span className="applic__role">Sectorally excluded data</span>
                <span className="applic__chip applic__chip--exc">Excluded</span>
              </div>
              <p className="applic__desc">
                Federal PDPL excludes government data, data held by security and judicial authorities, health-personal-data (covered by sectoral health legislation), banking and credit data (covered by financial-sector legislation), and personal data of entities in DIFC and ADGM (subject to those zones&apos; regimes). Sectoral mapping is essential at scoping.
              </p>
              <span className="applic__cite">PDPL Article 3 · Sectoral exclusions</span>
            </div>
          </div>
        </div>
      </section>

      {/* Key obligations */}
      <section className="section">
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">03 — Key Federal PDPL obligations</span>
              <h2 className="display h2 sec-head__title mt-m">
                Six obligations every <em>Controller</em> carries.
              </h2>
            </div>
            <div className="sec-head__intro">
              <p>
                Federal PDPL obligation areas distill to six. Each is set out in the law itself, with operational mechanics expected to be clarified by the Executive Regulations. Practitioners should treat the obligation areas below as the working baseline — the Executive Regulations will sharpen specifics, not change the structure.
              </p>
            </div>
          </div>

          <div className="services-grid reveal">
            <div className="service">
              <span className="service__no">O-01</span>
              <h3 className="service__title">Lawful processing &amp; consent</h3>
              <p className="service__desc">
                Consent is the default basis. Eight alternative bases under Article 4 — public interest, public health, contract performance, legal obligation, vital interests of the data subject, employment / social security, archival / scientific / statistical purposes, and circumstances specified in Executive Regulations.
              </p>
              <ul className="service__list">
                <li>Article 4 — eight non-consent bases</li>
                <li>Article 6 — consent specifics</li>
                <li>Withdrawal must be as easy as giving</li>
              </ul>
            </div>

            <div className="service">
              <span className="service__no">O-02</span>
              <h3 className="service__title">Data subject rights</h3>
              <p className="service__desc">
                Eight rights under Articles 13 — 18: information, access, correction, erasure, restriction of processing, portability, objection, and restrictions on automated decision-making. Operational mechanics — including response timelines — to be clarified by Executive Regulations.
              </p>
              <ul className="service__list">
                <li>Articles 13 — 18 rights</li>
                <li>Portability included</li>
                <li>Automated decision restrictions</li>
              </ul>
            </div>

            <div className="service">
              <span className="service__no">O-03</span>
              <h3 className="service__title">Records of Processing</h3>
              <p className="service__desc">
                Both controllers (Article 7 clause 4) and processors (Article 8 clause 7) must maintain records of processing activities. Format and content largely mirrors GDPR Article 30 — purposes, categories, recipients, retention periods, security measures, cross-border transfers.
              </p>
              <ul className="service__list">
                <li>Controller RoPA — Art. 7</li>
                <li>Processor RoPA — Art. 8</li>
                <li>GDPR-style content</li>
              </ul>
            </div>

            <div className="service">
              <span className="service__no">O-04</span>
              <h3 className="service__title">Breach notification</h3>
              <p className="service__desc">
                Article 9 mandates breach notification — to the UAE Data Office and, where the breach is likely to result in risk to data-subject rights, to affected individuals. Specific timeframes and notification format expected to be clarified by the Executive Regulations.
              </p>
              <ul className="service__list">
                <li>PDPL Article 9</li>
                <li>Data Office &amp; data subject notification</li>
                <li>Timeline pending ER clarification</li>
              </ul>
            </div>

            <div className="service">
              <span className="service__no">O-05</span>
              <h3 className="service__title">DPIA for high-risk processing</h3>
              <p className="service__desc">
                Article 21 requires a Data Protection Impact Assessment before commencing processing that poses high risk to data subject privacy and confidentiality. Triggers include modern technologies, large-scale sensitive-data processing, and automated profiling.
              </p>
              <ul className="service__list">
                <li>PDPL Article 21</li>
                <li>Pre-processing requirement</li>
                <li>Risk-driven trigger</li>
              </ul>
            </div>

            <div className="service">
              <span className="service__no">O-06</span>
              <h3 className="service__title">Cross-border transfer</h3>
              <p className="service__desc">
                Article 22 permits transfer to jurisdictions with adequate protection (UAE Data Office to publish list). Article 23 allows transfer in absence of adequacy via approved safeguards — contracts with appropriate clauses, BCRs-style mechanisms, explicit consent, contractual necessity, public interest.
              </p>
              <ul className="service__list">
                <li>Article 22 — adequacy approach</li>
                <li>Article 23 — non-adequacy safeguards</li>
                <li>Adequate-country list pending</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* DPO regime callout */}
      <section className="section">
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">04 — DPO appointment regime</span>
              <h2 className="display h2 sec-head__title mt-m">
                Three triggers under <em>Article 10</em>.
              </h2>
            </div>
            <div className="sec-head__intro">
              <p>
                Federal PDPL&apos;s DPO regime is set out in Articles 10 and 11. Three trigger circumstances — any one of which makes appointment mandatory. The DPO can be inside or outside the UAE, an employee or external contractor, with contact details registered with the UAE Data Office. DIFC and ADGM each operate their own parallel DPO regimes — not addressed here.
              </p>
            </div>
          </div>

          <div className="dpo-call reveal">
            <div className="dpo-call__lead">
              <span className="dpo-call__badge">Federal PDPL · Articles 10 — 11</span>
              <h3 className="dpo-call__title">
                Three <em>trigger</em> circumstances.
              </h3>
              <p className="dpo-call__intro">
                Any one applies — appointment is mandatory. The DPO may be located inside or outside the UAE, employed directly or contracted externally. Contact details must be communicated to the UAE Data Office.
              </p>
            </div>
            <div className="dpo-call__obs">
              <div className="dpo-ob">
                <span className="dpo-ob__num">Trigger · 01</span>
                <h4 className="dpo-ob__title">High-risk technologies / data size</h4>
                <p className="dpo-ob__desc">Processing presents significant risks to data privacy via adoption of new technologies or by virtue of data-set size and scope.</p>
              </div>
              <div className="dpo-ob">
                <span className="dpo-ob__num">Trigger · 02</span>
                <h4 className="dpo-ob__title">Large-scale sensitive data</h4>
                <p className="dpo-ob__desc">Processing involves a large volume of sensitive personal data — health, biometric, ethnic, religious, financial, or other categories under Article 5.</p>
              </div>
              <div className="dpo-ob">
                <span className="dpo-ob__num">Trigger · 03</span>
                <h4 className="dpo-ob__title">Profiling &amp; automated processing</h4>
                <p className="dpo-ob__desc">Core activities involve systematic profiling or automated processing of personal data — including AI-driven decision-making affecting individuals.</p>
              </div>
              <div className="dpo-ob">
                <span className="dpo-ob__num">DPO · 04</span>
                <h4 className="dpo-ob__title">Location flexibility</h4>
                <p className="dpo-ob__desc">DPO may be located inside or outside the UAE — fractional and externally-contracted DPO arrangements explicitly permitted.</p>
              </div>
              <div className="dpo-ob">
                <span className="dpo-ob__num">DPO · 05</span>
                <h4 className="dpo-ob__title">Engagement model</h4>
                <p className="dpo-ob__desc">DPO can be employee or external contractor. DPOaaS arrangements acceptable provided independence, expertise and reporting line are appropriate.</p>
              </div>
              <div className="dpo-ob">
                <span className="dpo-ob__num">DPO · 06</span>
                <h4 className="dpo-ob__title">Data Office notification</h4>
                <p className="dpo-ob__desc">DPO contact details must be registered with the UAE Data Office. Specifics of registration mechanism pending Executive Regulations.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Penalty schedule */}
      <section className="section section--alt" style={{ background: "rgba(239,230,248,0.4)" }}>
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">05 — Penalty schedule across regimes</span>
              <h2 className="display h2 sec-head__title mt-m">
                Three regimes. <em>Three</em> penalty regimes.
              </h2>
            </div>
            <div className="sec-head__intro">
              <p>
                The penalty position differs sharply across the three regimes. Federal PDPL administrative penalties are pending Executive Regulations — meaning the headline ceiling and trigger framework are not yet finalised. DIFC and ADGM each operate their own active penalty regimes. Sensitive-data misuse can also trigger criminal liability under separate UAE federal laws — particularly the Cybercrime Law.
              </p>
            </div>
          </div>

          <div className="reveal">
            <table className="penalty-table">
              <thead>
                <tr>
                  <th>Penalty</th>
                  <th>Regime / scope</th>
                  <th>Practical scope</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td data-label="Penalty">
                    <span className="penalty-amt">USD 50,000<small>Per violation, post-July 2025</small></span>
                    <span className="penalty-tag penalty-tag--difc">DIFC</span>
                  </td>
                  <td data-label="Regime / scope">
                    DIFC Data Protection Law No. 5 of 2020 — Schedule 2 fines, increased by Amendment Law No. 1 of 2025.
                  </td>
                  <td data-label="Practical scope">
                    The most clearly defined penalty path in the UAE landscape. The DIFC Commissioner has an active enforcement track record. Per-violation ceiling means cumulative exposure on multi-violation incidents can be material. Plus: private right of action enables direct civil claims by data subjects.{" "}
                    <span className="penalty-cite">DIFC Schedule 2 · Amendment 2025</span>
                  </td>
                </tr>
                <tr>
                  <td data-label="Penalty">
                    <span className="penalty-amt">Schedule-defined<small>Substantial ceilings</small></span>
                    <span className="penalty-tag penalty-tag--adgm">ADGM</span>
                  </td>
                  <td data-label="Regime / scope">
                    ADGM Data Protection Regulations 2021 — administrative penalties through the Office of Data Protection.
                  </td>
                  <td data-label="Practical scope">
                    ADGM operates substantial penalty ceilings — practitioners working with ADGM-registered entities should treat the ADGM regime as carrying meaningful financial exposure. The ADGM ODP has been actively enforcing. Penalties apply to controller and processor obligations equally.{" "}
                    <span className="penalty-cite">ADGM Regulations 2021 Schedule</span>
                  </td>
                </tr>
                <tr>
                  <td data-label="Penalty">
                    <span className="penalty-amt">Pending<small>Council of Ministers decision</small></span>
                    <span className="penalty-tag penalty-tag--federal">Federal</span>
                  </td>
                  <td data-label="Regime / scope">
                    Federal PDPL — administrative penalties to be specified in Executive Regulations, imposed by Council of Ministers decision.
                  </td>
                  <td data-label="Practical scope">
                    Penalty figures and trigger framework pending publication of Executive Regulations. The Cabinet retains the power to issue administrative penalties on UAE Data Office recommendation. Practitioners should treat the regime as enforceable in principle, with the headline figures yet to be set. Anticipated AED 50,000 — multi-million AED range based on regional practice.{" "}
                    <span className="penalty-cite">PDPL Article delegating to ER</span>
                  </td>
                </tr>
                <tr>
                  <td data-label="Penalty">
                    <span className="penalty-amt">Up to AED 5 million<small>Plus imprisonment</small></span>
                    <span className="penalty-tag penalty-tag--criminal">Criminal</span>
                  </td>
                  <td data-label="Regime / scope">
                    Federal Decree-Law No. 34 of 2021 (Cybercrime Law) — separate criminal penalty track for unauthorised access, disclosure or misuse of personal data.
                  </td>
                  <td data-label="Practical scope">
                    Sits alongside PDPL administrative regime. Triggered by intentional misuse — unauthorised access to systems, disclosure, identity-related crimes. Penalties depend on offence specifics; for material breaches involving personal data abuse, fine ceilings reach AED 5 million. Imprisonment is on the table for the more serious offences.{" "}
                    <span className="penalty-cite">Federal Decree-Law 34/2021</span>
                  </td>
                </tr>
              </tbody>
            </table>

            <p style={{ marginTop: 24, fontSize: "13.5px", lineHeight: 1.6, color: "var(--ink-soft)", maxWidth: "80ch" }}>
              <strong style={{ fontFamily: "var(--font-display)", fontWeight: 500, color: "var(--ink)" }}>
                DIFC and ADGM penalties are operationally enforceable today.
              </strong>{" "}
              Federal PDPL administrative penalties await Executive Regulations — but the absence of published figures should not be read as absence of enforcement risk. The Cabinet can act once the Executive Regulations are issued, and groups operating under PDPL should build defensible posture before that publication, not after.
            </p>
          </div>
        </div>
      </section>

      {/* Section navigator */}
      <section className="section">
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">06 — Section navigator</span>
              <h2 className="display h2 sec-head__title mt-m">
                Federal PDPL, <em>article by article</em>.
              </h2>
            </div>
            <div className="sec-head__intro">
              <p>
                Practitioner-grade reference for the Federal PDPL&apos;s structure. Useful for orienting where a specific obligation, right or remedy lives, and for cross-referencing while waiting for the Executive Regulations to land. The article numbering below maps to the published text of Federal Decree-Law No. 45 of 2021.
              </p>
            </div>
          </div>

          <div className="nav-grid reveal">
            <div className="nav-cell">
              <span className="nav-cell__chap">Chapter I</span>
              <h4 className="nav-cell__title">General provisions</h4>
              <span className="nav-cell__sec">Articles 1 — 3</span>
              <p className="nav-cell__desc">Definitions, scope, applicability, exclusions (government data, sectoral data, free zones).</p>
            </div>
            <div className="nav-cell">
              <span className="nav-cell__chap">Chapter II</span>
              <h4 className="nav-cell__title">Lawful processing</h4>
              <span className="nav-cell__sec">Articles 4 — 6</span>
              <p className="nav-cell__desc">Eight non-consent bases, sensitive-data definition, consent conditions, processing principles.</p>
            </div>
            <div className="nav-cell">
              <span className="nav-cell__chap">Chapter III</span>
              <h4 className="nav-cell__title">Controller &amp; processor</h4>
              <span className="nav-cell__sec">Articles 7 — 9</span>
              <p className="nav-cell__desc">Controller and processor obligations, RoPA requirements, breach notification.</p>
            </div>
            <div className="nav-cell">
              <span className="nav-cell__chap">Chapter IV</span>
              <h4 className="nav-cell__title">DPO regime</h4>
              <span className="nav-cell__sec">Articles 10 — 11</span>
              <p className="nav-cell__desc">Three appointment triggers, DPO qualifications, location flexibility, Data Office notification.</p>
            </div>
            <div className="nav-cell">
              <span className="nav-cell__chap">Chapter V</span>
              <h4 className="nav-cell__title">Data subject rights</h4>
              <span className="nav-cell__sec">Articles 13 — 18</span>
              <p className="nav-cell__desc">Information, access, correction, erasure, restriction, portability, objection, automated decisions.</p>
            </div>
            <div className="nav-cell">
              <span className="nav-cell__chap">Chapter VI</span>
              <h4 className="nav-cell__title">Security</h4>
              <span className="nav-cell__sec">Articles 19 — 20</span>
              <p className="nav-cell__desc">Technical and organisational security measures, accountability, processor selection.</p>
            </div>
            <div className="nav-cell">
              <span className="nav-cell__chap">Chapter VII</span>
              <h4 className="nav-cell__title">DPIA &amp; cross-border</h4>
              <span className="nav-cell__sec">Articles 21 — 23</span>
              <p className="nav-cell__desc">DPIA triggers and scope, cross-border transfer adequacy, non-adequacy safeguards.</p>
            </div>
            <div className="nav-cell">
              <span className="nav-cell__chap">Chapter VIII</span>
              <h4 className="nav-cell__title">Enforcement &amp; misc</h4>
              <span className="nav-cell__sec">Articles 24 — 32</span>
              <p className="nav-cell__desc">Complaints, Data Office powers, administrative penalties (delegated to ER), transitional provisions.</p>
            </div>
          </div>
        </div>
      </section>

      {/* What the work looks like */}
      <section className="section section--alt" style={{ background: "rgba(239,230,248,0.4)" }}>
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">07 — What the work looks like</span>
              <h2 className="display h2 sec-head__title mt-m">
                Eleven workstreams the UAE landscape <em>actually triggers</em>.
              </h2>
            </div>
            <div className="sec-head__intro">
              <p>
                What an organisation operating in or into the UAE has to do — across the relevant regimes — to be defensibly compliant. The first three workstreams are the multi-jurisdictional discipline that the UAE landscape uniquely demands. The remainder map to specific PDPL, DIFC and ADGM obligations.
              </p>
            </div>
          </div>

          <div className="services-grid reveal">
            <div className="service">
              <span className="service__no">W-01</span>
              <h3 className="service__title">Jurisdictional mapping</h3>
              <p className="service__desc">
                Every entity, every dataset, mapped to applicable regime — Federal PDPL, DIFC, ADGM, sectoral overlays (health, banking). Without this, multi-jurisdictional groups apply the wrong framework to the wrong data.
              </p>
            </div>
            <div className="service">
              <span className="service__no">W-02</span>
              <h3 className="service__title">Multi-regime governance model</h3>
              <p className="service__desc">
                A single privacy program that operates consistently across all applicable regimes — Federal, DIFC, ADGM — with governance, oversight and reporting that recognises three regulators and three penalty regimes. Not three separate programs.
              </p>
            </div>
            <div className="service">
              <span className="service__no">W-03</span>
              <h3 className="service__title">Sectoral overlay assessment</h3>
              <p className="service__desc">
                Identification of where federal sectoral laws displace PDPL — health data under ICT Health Law, banking and credit data under Central Bank regulations, telecoms data under TDRA framework. Mapping prevents over-applying PDPL where sectoral rules govern.
              </p>
            </div>
            <div className="service">
              <span className="service__no">W-04</span>
              <h3 className="service__title">Federal PDPL readiness assessment</h3>
              <p className="service__desc">
                Diagnostic against PDPL obligations and anticipated Executive Regulations. Gap report against current state; remediation prioritised against likely ER landing date and inspection cadence from the UAE Data Office.
              </p>
            </div>
            <div className="service">
              <span className="service__no">W-05</span>
              <h3 className="service__title">DIFC compliance assessment</h3>
              <p className="service__desc">
                Specifically against the July 2025 amendments — private right of action exposure, increased penalties, accountability obligations. Often the highest-risk regime in a multi-jurisdictional group due to active enforcement and civil-claim track.
              </p>
            </div>
            <div className="service">
              <span className="service__no">W-06</span>
              <h3 className="service__title">ADGM compliance assessment</h3>
              <p className="service__desc">
                Against ADGM Data Protection Regulations 2021. Active enforcement through the ADGM ODP. Particular focus on controller-processor relationships, sub-processor governance, breach response calibrated to the substantial penalty ceiling.
              </p>
            </div>
            <div className="service">
              <span className="service__no">W-07</span>
              <h3 className="service__title">DPO appointment &amp; notification</h3>
              <p className="service__desc">
                Trigger assessment under Article 10 (Federal), DIFC and ADGM DPO triggers. DPO recruitment or fractional DPOaaS engagement. Notification to UAE Data Office, DIFC Commissioner and ADGM ODP as applicable.
              </p>
            </div>
            <div className="service">
              <span className="service__no">W-08</span>
              <h3 className="service__title">RoPA &amp; data inventory</h3>
              <p className="service__desc">
                Records of Processing under PDPL Articles 7 — 8, plus DIFC and ADGM equivalents. Single integrated register with regime-tagging for each processing activity. Sub-processor inventory; cross-jurisdiction flow visibility.
              </p>
            </div>
            <div className="service">
              <span className="service__no">W-09</span>
              <h3 className="service__title">DPIA library</h3>
              <p className="service__desc">
                DPIA methodology aligned to PDPL Article 21, DIFC Article 26 and ADGM equivalent. DPIA library with sign-off governance. Multi-regime processing operations require DPIAs aligned to the highest applicable standard.
              </p>
            </div>
            <div className="service">
              <span className="service__no">W-10</span>
              <h3 className="service__title">Cross-border transfer mechanism</h3>
              <p className="service__desc">
                Inventory of cross-border flows. Adequacy mapping against UAE Data Office, DIFC Commissioner and ADGM ODP adequate-country lists. SCCs / contractual safeguards for non-adequate transfers. TIA documentation per regime.
              </p>
            </div>
            <div className="service">
              <span className="service__no">W-11</span>
              <h3 className="service__title">Breach response playbook</h3>
              <p className="service__desc">
                Notification protocol calibrated to each applicable regime — UAE Data Office under PDPL Article 9, DIFC Commissioner, ADGM ODP. Multi-jurisdictional breach choreography for incidents touching more than one regime.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Engagement routing */}
      <section className="section">
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">08 — How this is delivered</span>
              <h2 className="display h2 sec-head__title mt-m">
                Three engagement <em>shapes</em>.
              </h2>
            </div>
            <div className="sec-head__intro">
              <p>
                UAE work is delivered through one of three engagement shapes — depending on whether the program needs building across multiple regimes, operating once in place, or specialist input on a defined cross-jurisdictional question. Multi-regime exposure typically pulls toward larger initial project engagements.
              </p>
            </div>
          </div>

          <div className="routing reveal">
            <Link href="/project-engagement" className="route">
              <span className="route__shape">Engagement shape · 01</span>
              <h3 className="route__title">As a project — build across regimes</h3>
              <p className="route__desc">
                For groups with multi-regime exposure (Federal + DIFC + ADGM, or any combination) needing a unified privacy program. Jurisdictional mapping, sectoral overlay, multi-regime RoPA, DPIA library, breach playbook. Larger scope than single-regime engagements.
              </p>
              <div className="route__details">
                <div className="route__detail"><span>Typical duration</span><strong>12 — 18 weeks</strong></div>
                <div className="route__detail"><span>Fee band</span><strong>SAR 280k — 600k</strong></div>
                <div className="route__detail"><span>Output</span><strong>Multi-regime program + handoff</strong></div>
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
              <h3 className="route__title">DPOaaS — for triggered DPO</h3>
              <p className="route__desc">
                For groups triggered into mandatory DPO appointment under any of the three regimes — Article 10 PDPL, DIFC, or ADGM. Named DPO carried, regulator-facing across applicable regimes. Particularly common where DIFC&apos;s accountability regime applies.
              </p>
              <div className="route__details">
                <div className="route__detail"><span>Commitment</span><strong>12-month retainer</strong></div>
                <div className="route__detail"><span>Fee model</span><strong>Monthly tier-based</strong></div>
                <div className="route__detail"><span>Coverage</span><strong>Multi-regulator-facing DPO</strong></div>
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
              <h3 className="route__title">On call — multi-regime specialist</h3>
              <p className="route__desc">
                For groups with in-house privacy capability needing senior backup on UAE-specific cross-regime questions — DIFC private-right-of-action defence, ADGM specialist input, sectoral overlay queries, multi-jurisdictional breach choreography.
              </p>
              <div className="route__details">
                <div className="route__detail"><span>Commitment</span><strong>12-month, hour-banked</strong></div>
                <div className="route__detail"><span>Fee model</span><strong>SAR 65k — 220k / yr</strong></div>
                <div className="route__detail"><span>Coverage</span><strong>Cross-regime specialist</strong></div>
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
      <section className="section section--alt" style={{ background: "rgba(239,230,248,0.4)" }}>
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">09 — Common questions</span>
              <h2 className="display h2 sec-head__title mt-m">
                Things people <em>ask</em> on first call.
              </h2>
            </div>
            <div className="sec-head__intro">
              <p>
                Common questions on the UAE privacy landscape — particularly from groups operating across multiple emirates and regimes, and from foreign entities establishing UAE operations who need to make the federal-versus-free-zone choice with privacy implications visible.
              </p>
            </div>
          </div>

          <div className="faq-list reveal">
            <div className="faq">
              <div className="faq__q">
                Which regime applies to which entity?<span className="faq__sign">＋</span>
              </div>
              <div className="faq__a">
                Jurisdictional mapping is the first piece of work in any UAE engagement. A mainland-licensed LLC operates under Federal PDPL. A DIFC-registered entity operates under DIFC Data Protection Law. An ADGM-registered entity operates under ADGM Regulations. Free-zone entities outside DIFC and ADGM typically fall under Federal PDPL unless their specific free-zone has separate rules. Sectoral data — health, banking, credit — sits under separate sectoral legislation regardless of entity location. The mapping is per-entity per-dataset, not per-group.
              </div>
            </div>
            <div className="faq">
              <div className="faq__q">
                Why are the Federal Executive Regulations still pending?<span className="faq__sign">＋</span>
              </div>
              <div className="faq__a">
                The Executive Regulations were originally anticipated by mid-2022. They have been delayed through multiple rounds. As of late 2025 / early 2026, they remain pending — the practical effect being that Federal PDPL administrative penalty figures and detailed operational mechanics are not yet finalised. The law itself is in force; what&apos;s pending is the operational layer. Practitioners should build defensible compliance posture against the law as written, with built-in flexibility to adjust on Executive Regulation publication. The longer the wait, the higher the risk of compressed compliance timelines on publication.
              </div>
            </div>
            <div className="faq">
              <div className="faq__q">
                What changed with the DIFC July 2025 amendments?<span className="faq__sign">＋</span>
              </div>
              <div className="faq__a">
                The most material changes: (1) increased maximum administrative penalties to USD 50,000 per violation; (2) clarified the private right of action enabling data subjects to sue DIFC entities directly for violations; (3) enhanced individual rights and cross-border processing requirements; (4) tightened compliance obligations across the regime. The combined effect is a significantly stronger enforcement landscape — particularly for larger groups with DIFC operations. Groups with DIFC entities should treat the July 2025 amendments as a material trigger for compliance review.
              </div>
            </div>
            <div className="faq">
              <div className="faq__q">
                Do we need separate DPOs for each regime?<span className="faq__sign">＋</span>
              </div>
              <div className="faq__a">
                Not necessarily — a single DPO can carry the function across multiple regimes provided they have appropriate expertise and the role is appropriately resourced. For most multi-regime groups, the practical approach is one DPO as the named function, with regime-specific deputy or specialist support where the workload demands. The DPO contact details must be communicated to each applicable regulator (UAE Data Office, DIFC Commissioner, ADGM ODP). Where the regimes&apos; triggers differ — and they do — the DPO appointment may be mandatory in one regime and not the other.
              </div>
            </div>
            <div className="faq">
              <div className="faq__q">
                How does cross-border transfer work?<span className="faq__sign">＋</span>
              </div>
              <div className="faq__a">
                Each regime has its own cross-border mechanism. Federal PDPL Article 22 permits transfer to UAE Data Office-approved adequate jurisdictions; Article 23 allows transfer to non-adequate jurisdictions via approved safeguards. DIFC operates an adequacy regime with Commissioner-published lists, plus standard contractual clauses. ADGM operates a similar adequacy-plus-safeguards model. Multi-jurisdictional groups need a transfer-mechanism strategy that handles the most restrictive applicable regime — typically the federal one, given pending ER specifics.
              </div>
            </div>
            <div className="faq">
              <div className="faq__q">
                What about health data and banking data?<span className="faq__sign">＋</span>
              </div>
              <div className="faq__a">
                Health personal data is sectorally excluded from Federal PDPL — covered instead by Federal Law No. 2 of 2019 on the Use of ICT in Health Fields and related sectoral regulations. Banking and credit data is similarly excluded — covered by Central Bank regulations and the broader financial-services regulatory framework. This is a meaningful narrowing of PDPL&apos;s effective scope: health-tech and fintech operators in the UAE often find that their primary processing is governed by sectoral law, not PDPL. Practitioners should confirm sectoral applicability at scoping.
              </div>
            </div>
            <div className="faq">
              <div className="faq__q">
                When will the UAE Data Office actually start enforcing?<span className="faq__sign">＋</span>
              </div>
              <div className="faq__a">
                The UAE Data Office is established and operational under Federal Decree-Law No. 44 of 2021. Active enforcement at the federal level depends on the publication of the Executive Regulations — those set the administrative penalty framework and the operational basis for inspections. Once published, organisations have a six-month implementation period before full enforcement. Groups should treat the post-publication six months as preparation time, not as a window for first-pass compliance work — first-pass work needs to be already done.
              </div>
            </div>
            <div className="faq">
              <div className="faq__q">
                How does the UAE landscape compare to KSA PDPL?<span className="faq__sign">＋</span>
              </div>
              <div className="faq__a">
                KSA PDPL is a single comprehensive regime with one regulator (SDAIA), one set of rules, full enforcement from September 2024. The UAE has three parallel regimes — Federal, DIFC, ADGM — with three regulators and three rule sets, and federal enforcement still building out. Operationally, KSA is more straightforward to scope (one framework); UAE is more complex (jurisdictional mapping is itself a workstream). For groups operating across both KSA and UAE, the program design should treat them as separate regulatory environments with overlapping principles, not as a single Gulf framework.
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
              First question is <em>which regime</em>. Then everything else.
            </h2>
            <div>
              <p className="cta-band__intro">
                Most UAE compliance failures we see start with the wrong jurisdictional mapping — the wrong rulebook applied to the wrong dataset. A 30-minute scoping call costs nothing — we will tell you honestly which regimes apply across your group, where your hardest exposures sit (often DIFC), and what the right next step looks like.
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
