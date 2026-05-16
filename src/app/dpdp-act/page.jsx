"use client";

import Link from "next/link";
import { useEffect } from "react";
import "./styles.scss";

export default function DpdpActPage() {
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
          <div className="page-intro__crumb">Regulation · India DPDP Act 2023</div>
          <h1 className="page-intro__title display reveal">India DPDP Act 2023 — <em>the law,</em> the rules, the work it triggers.</h1>
          <p className="page-intro__lede reveal">India's Digital Personal Data Protection Act 2023 became operational on 13 November 2025 with the notification of the DPDP Rules. The compliance clock now runs on a phased schedule — most substantive obligations land on 13 May 2027. That is not as far away as it sounds. This page is the working brief for organisations operating in or into India, with the practitioner work the new regime actually triggers.</p>

          <div className="glance reveal">
            <div className="glance__item">
              <span className="glance__label">Enacted</span>
              <span className="glance__value">11 August 2023<small>Act No. 22 of 2023</small></span>
            </div>
            <div className="glance__item">
              <span className="glance__label">Rules notified</span>
              <span className="glance__value">13 November 2025<small>MeitY G.S.R. 846(E)</small></span>
            </div>
            <div className="glance__item">
              <span className="glance__label">Maximum penalty</span>
              <span className="glance__value">₹250 crore<small>Per Schedule, security failures</small></span>
            </div>
            <div className="glance__item">
              <span className="glance__label">Regulator</span>
              <span className="glance__value">DPB of India<small>Digital office; appeals to TDSAT</small></span>
            </div>
          </div>
        </div>
      </section>

      {/* Three-phase rollout */}
      <section className="section">
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">01 — Phased rollout</span>
              <h2 className="display h2 sec-head__title mt-m">Three phases. <em>One</em> compliance window closing.</h2>
            </div>
            <div className="sec-head__intro">
              <p>The Rules take effect in three waves over 18 months. Phase I — the institutional foundation — is already live. Consent Manager provisions land in November 2026. The substantive compliance load — DSR machinery, security safeguards, breach reporting, children's data, SDF obligations — falls due on 13 May 2027.</p>
            </div>
          </div>

          <div className="phase-band reveal">

            <div className="phase phase--current">
              <span className="phase__badge">Phase I · Now in force</span>
              <div className="phase__date">13 Nov 2025<small>Effective on notification</small></div>
              <h3 className="phase__title">Institutional foundation</h3>
              <ul className="phase__list">
                <li>Definitions and short-title (Rules 1 — 2)</li>
                <li>Data Protection Board of India established (Rules 17 — 21)</li>
                <li>Board functions, composition (4 members), appointment, online complaint &amp; appeal mechanism</li>
                <li>Appeals route to TDSAT</li>
                <li>Sections of the Act enabling the Board now operative</li>
              </ul>
            </div>

            <div className="phase">
              <span className="phase__badge phase__badge--upcoming">Phase II · 12 months</span>
              <div className="phase__date">13 Nov 2026<small>Twelve months from notification</small></div>
              <h3 className="phase__title">Consent Manager regime</h3>
              <ul className="phase__list">
                <li>Consent Manager registration (Rule 4)</li>
                <li>Eligibility, registration conditions, obligations</li>
                <li>Consent Manager onboarding window opens</li>
                <li>Effective date for new consent-management ecosystem</li>
                <li>Operational lead time for DFs to design consent flows</li>
              </ul>
            </div>

            <div className="phase phase--final">
              <span className="phase__badge phase__badge--future">Phase III · 18 months</span>
              <div className="phase__date">13 May 2027<small>Eighteen months from notification</small></div>
              <h3 className="phase__title">Substantive compliance</h3>
              <ul className="phase__list">
                <li>Notice obligations (Rule 3)</li>
                <li>Security safeguards (Rule 6)</li>
                <li>Personal data breach intimation (Rule 7)</li>
                <li>Children's data &amp; persons with disabilities (Rules 10 — 11)</li>
                <li>Significant Data Fiduciary obligations (Rule 12)</li>
                <li>Data Principal rights mechanism (Rule 13)</li>
                <li>Cross-border transfer restrictions (Rule 14)</li>
                <li>Exemption-related processing rules (Rules 15 — 16)</li>
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* Who is in scope (applicability) */}
      <section className="section section--alt" style={{ background: "rgba(239,230,248,0.4)" }}>
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">02 — Applicability</span>
              <h2 className="display h2 sec-head__title mt-m">Who the Act <em>covers</em>.</h2>
            </div>
            <div className="sec-head__intro">
              <p>The Act applies to digital personal data — collected digitally or digitised after collection — and reaches both Indian-resident processing and foreign processing tied to offering goods or services to Data Principals in India. The regime distinguishes Data Fiduciaries (controllers), Data Processors (processors) and Significant Data Fiduciaries (SDFs — additional obligations).</p>
            </div>
          </div>

          <div className="applic-grid reveal">

            <div className="applic applic--in">
              <div className="applic__head">
                <span className="applic__role">Data Fiduciary</span>
                <span className="applic__chip">In scope</span>
              </div>
              <p className="applic__desc">Any person who, alone or with others, determines the purpose and means of processing of digital personal data. Under DPDP, Data Fiduciaries carry the substantive compliance load — consent, notice, security, breach notification, DSR response, cross-border governance.</p>
              <span className="applic__cite">Section 2(i) · Section 8 obligations</span>
            </div>

            <div className="applic applic--in">
              <div className="applic__head">
                <span className="applic__role">Data Processor</span>
                <span className="applic__chip">In scope</span>
              </div>
              <p className="applic__desc">Any person who processes personal data on behalf of a Data Fiduciary. Bound by the contractual instructions of the Fiduciary and by the security obligations under the Act and Rules. Liability flows primarily to the Fiduciary, but processor obligations are real.</p>
              <span className="applic__cite">Section 2(k) · Section 8(2)</span>
            </div>

            <div className="applic applic--in">
              <div className="applic__head">
                <span className="applic__role">Significant Data Fiduciary</span>
                <span className="applic__chip">Additional</span>
              </div>
              <p className="applic__desc">Notified Data Fiduciaries — designated by the Central Government based on volume, sensitivity, sovereignty and democratic risk factors. Carry additional obligations: DPO appointment, periodic DPIA, annual audit, technical due-diligence, cross-border restrictions per government-notified committee.</p>
              <span className="applic__cite">Section 10 · Rule 12</span>
            </div>

            <div className="applic applic--out">
              <div className="applic__head">
                <span className="applic__role">Foreign Data Fiduciary</span>
                <span className="applic__chip applic__chip--out">Extra-territorial</span>
              </div>
              <p className="applic__desc">Foreign entities offering goods or services to Data Principals located in India fall within the Act's reach. The extra-territorial provision mirrors GDPR's Article 3(2) but is narrower in formulation — limited to "offering goods or services" rather than monitoring of behaviour.</p>
              <span className="applic__cite">Section 3(b) · Extra-territorial reach</span>
            </div>

          </div>
        </div>
      </section>

      {/* Key obligations */}
      <section className="section">
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">03 — Key obligations</span>
              <h2 className="display h2 sec-head__title mt-m">Six obligations every <em>Data Fiduciary</em> carries.</h2>
            </div>
            <div className="sec-head__intro">
              <p>The substantive compliance load rests on six core obligation areas. Each has interlocking provisions in the Act and operational detail in the Rules. The list below maps each obligation to the section and rule references your DPO will live with for the next decade of Indian privacy practice.</p>
            </div>
          </div>

          <div className="services-grid reveal">

            <div className="service">
              <span className="service__no">O-01</span>
              <h3 className="service__title">Lawful processing &amp; consent</h3>
              <p className="service__desc">Processing must rest on consent or one of the prescribed legitimate uses. Consent must be free, specific, informed, unconditional, unambiguous, with clear affirmative action — and capable of withdrawal as easily as it was given.</p>
              <ul className="service__list">
                <li>Consent under Section 6</li>
                <li>Legitimate uses under Section 7</li>
                <li>Consent Manager flow (Phase II)</li>
              </ul>
            </div>

            <div className="service">
              <span className="service__no">O-02</span>
              <h3 className="service__title">Notice requirements</h3>
              <p className="service__desc">Notice must accompany the request for consent — clear, plain language, specifying the personal data and purpose. The Rules prescribe content, format, language accessibility and the obligation to make the notice independently understandable.</p>
              <ul className="service__list">
                <li>Section 5 notice content</li>
                <li>Rule 3 operational format</li>
                <li>Languages in Eighth Schedule</li>
              </ul>
            </div>

            <div className="service">
              <span className="service__no">O-03</span>
              <h3 className="service__title">Data Principal rights</h3>
              <p className="service__desc">Right to information, correction, completion, erasure and grievance redressal. Right to nominate. Each must be operationally exercisable through the Data Fiduciary, with documented response timelines and an escalation path to the DPB.</p>
              <ul className="service__list">
                <li>Section 11 — right to information</li>
                <li>Sections 12 — 13 — correction, erasure</li>
                <li>Section 14 — grievance redressal</li>
              </ul>
            </div>

            <div className="service">
              <span className="service__no">O-04</span>
              <h3 className="service__title">Cross-border transfer</h3>
              <p className="service__desc">Section 16 takes a restricted-list approach — transfer permitted unless the destination is restricted by Central Government notification. The Rules layer additional restrictions for SDFs based on data categories identified by a notified committee.</p>
              <ul className="service__list">
                <li>Section 16 baseline rule</li>
                <li>Rule 14 SDF-specific restriction</li>
                <li>Government-notified committee scope</li>
              </ul>
            </div>

            <div className="service">
              <span className="service__no">O-05</span>
              <h3 className="service__title">Children's data</h3>
              <p className="service__desc">Verifiable parental consent required for processing children's personal data. Tracking, behavioural monitoring and targeted advertising directed at children prohibited. Persons with disabilities under guardianship covered under analogous protections.</p>
              <ul className="service__list">
                <li>Section 9 children's data</li>
                <li>Rule 10 verifiable consent</li>
                <li>Rule 11 persons with disabilities</li>
              </ul>
            </div>

            <div className="service">
              <span className="service__no">O-06</span>
              <h3 className="service__title">Breach notification</h3>
              <p className="service__desc">Notification to the Board and to affected Data Principals — without undue delay. Rule 7 prescribes the operational protocol, content, format and timeline. The DPB notification regime overlaps but does not replace existing CERT-In 6-hour reporting.</p>
              <ul className="service__list">
                <li>Section 8(6) notification duty</li>
                <li>Rule 7 operational protocol</li>
                <li>CERT-In 6hr regime overlay</li>
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* Significant Data Fiduciary callout */}
      <section className="section">
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">04 — Significant Data Fiduciary regime</span>
              <h2 className="display h2 sec-head__title mt-m">A <em>second tier</em> of obligation.</h2>
            </div>
            <div className="sec-head__intro">
              <p>SDF status is not self-determined. The Central Government notifies an entity as an SDF based on volume of personal data processed, sensitivity of data categories, risk to electoral democracy, security of the State and public order. SDFs face five additional obligations on top of the Data Fiduciary baseline.</p>
            </div>
          </div>

          <div className="sdf-call reveal">
            <div className="sdf-call__lead">
              <span className="sdf-call__badge">Section 10 · Rule 12</span>
              <h3 className="sdf-call__title">Five <em>additional</em> obligations.</h3>
              <p className="sdf-call__intro">Once notified as an SDF, the entity has a defined window to operationalise the additional regime. The Rules clarified the technical due-diligence and cross-border committee provisions in November 2025 — with effective date in Phase III, May 2027.</p>
            </div>
            <div className="sdf-call__obs">
              <div className="sdf-ob">
                <span className="sdf-ob__num">SDF — 01</span>
                <h4 className="sdf-ob__title">DPO appointment</h4>
                <p className="sdf-ob__desc">India-resident, reporting to the board. Single point of contact for Data Principals and the Board.</p>
              </div>
              <div className="sdf-ob">
                <span className="sdf-ob__num">SDF — 02</span>
                <h4 className="sdf-ob__title">Independent Data Auditor</h4>
                <p className="sdf-ob__desc">Annual audit by an Independent Data Auditor on compliance with the Act and Rules.</p>
              </div>
              <div className="sdf-ob">
                <span className="sdf-ob__num">SDF — 03</span>
                <h4 className="sdf-ob__title">DPIA &amp; periodic review</h4>
                <p className="sdf-ob__desc">DPIA on processing operations posing significant risk; periodic review against rights, risks and Rules.</p>
              </div>
              <div className="sdf-ob">
                <span className="sdf-ob__num">SDF — 04</span>
                <h4 className="sdf-ob__title">Technical due-diligence</h4>
                <p className="sdf-ob__desc">Verification that algorithmic and technical measures do not pose risk to Data Principal rights — clarified by Rules.</p>
              </div>
              <div className="sdf-ob">
                <span className="sdf-ob__num">SDF — 05</span>
                <h4 className="sdf-ob__title">Cross-border committee restriction</h4>
                <p className="sdf-ob__desc">Restriction on transferring categories of personal data outside India as identified by a Central Government committee.</p>
              </div>
              <div className="sdf-ob">
                <span className="sdf-ob__num">SDF — 06</span>
                <h4 className="sdf-ob__title">Other measures</h4>
                <p className="sdf-ob__desc">Any further obligations the Government may prescribe by Rules — open-ended provision; the regime can expand.</p>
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
              <span className="eyebrow">05 — Penalty schedule</span>
              <h2 className="display h2 sec-head__title mt-m">Four bands. <em>Quantified</em> in the Schedule.</h2>
            </div>
            <div className="sec-head__intro">
              <p>The DPDP Act sets out specific penalty ceilings in its Schedule, by category of violation. The Data Protection Board levies these penalties after inquiry — with appeal rights to TDSAT. Unlike the percentage-of-turnover model in GDPR, the Indian penalties are absolute rupee figures, ceiling-capped per the Schedule.</p>
            </div>
          </div>

          <div className="reveal">
            <table className="penalty-table">
              <thead>
                <tr>
                  <th>Penalty ceiling</th>
                  <th>Triggering violation</th>
                  <th>Practical scope</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td data-label="Penalty ceiling">
                    <span className="penalty-amt">₹250 crore</span>
                    <span className="penalty-tag penalty-tag--top">Top tier</span>
                  </td>
                  <td data-label="Triggering violation">Failure to take reasonable security safeguards to prevent personal data breach.</td>
                  <td data-label="Practical scope">The headline penalty. Tied to security-control failure leading to a breach. Aligned with Section 8(5) baseline obligations and Rule 6 minimum technical safeguards. <span className="penalty-cite">Schedule, Item 1</span></td>
                </tr>
                <tr>
                  <td data-label="Penalty ceiling">
                    <span className="penalty-amt">₹200 crore</span>
                    <span className="penalty-tag penalty-tag--high">High tier</span>
                  </td>
                  <td data-label="Triggering violation">Failure to notify the Board or affected Data Principals of a breach. Violations relating to children's data.</td>
                  <td data-label="Practical scope">Two distinct trigger paths at the same ceiling. Notification failure attaches to the Section 8(6) duty. Children's data violations attach to Section 9 and Rule 10. <span className="penalty-cite">Schedule, Items 2 — 3</span></td>
                </tr>
                <tr>
                  <td data-label="Penalty ceiling">
                    <span className="penalty-amt">₹150 crore</span>
                    <span className="penalty-tag penalty-tag--mid">SDF tier</span>
                  </td>
                  <td data-label="Triggering violation">Significant Data Fiduciary breaches the additional obligations under Section 10.</td>
                  <td data-label="Practical scope">Triggered by SDF non-compliance with DPO appointment, audit, DPIA, technical due-diligence or cross-border committee restrictions. Applies only post-notification as an SDF. <span className="penalty-cite">Schedule, Item 4</span></td>
                </tr>
                <tr>
                  <td data-label="Penalty ceiling">
                    <span className="penalty-amt">₹50 crore</span>
                    <span className="penalty-tag penalty-tag--low">Catch-all</span>
                  </td>
                  <td data-label="Triggering violation">Any other violation of the Act or Rules by a Data Fiduciary.</td>
                  <td data-label="Practical scope">Residual catch-all band. Notice failures, consent-mechanism defects, DSR-response failures and other procedural breaches typically land here. <span className="penalty-cite">Schedule, Item 6</span></td>
                </tr>
                <tr>
                  <td data-label="Penalty ceiling">
                    <span className="penalty-amt">₹10,000</span>
                    <span className="penalty-tag penalty-tag--low">Data Principal</span>
                  </td>
                  <td data-label="Triggering violation">Breach of duty by a Data Principal.</td>
                  <td data-label="Practical scope">Frivolous or vexatious DSR; false impersonation; breach of Section 15 duties. Rare in practice but on the books. <span className="penalty-cite">Schedule, Item 5</span></td>
                </tr>
              </tbody>
            </table>

            <p style={{ marginTop: "24px", fontSize: "13.5px", lineHeight: "1.6", color: "var(--ink-soft)", maxWidth: "80ch" }}>
              <strong style={{ fontFamily: "var(--font-display)", fontWeight: "500", color: "var(--ink)" }}>The Board sets the actual penalty within the ceiling.</strong> Section 33 directs the Board to consider nature, gravity and duration of the violation, type of personal data affected, repetitive conduct, gain or benefit, mitigating action and public interest. Ceilings are maxima, not the default.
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
              <h2 className="display h2 sec-head__title mt-m">The Act, <em>chapter by chapter</em>.</h2>
            </div>
            <div className="sec-head__intro">
              <p>A practitioner-grade reference for the DPDP Act's structure. Useful for quickly orienting where a particular obligation, right or remedy lives within the Act — and which sections fall in which Chapter for cross-reference against the Rules.</p>
            </div>
          </div>

          <div className="nav-grid reveal">
            <div className="nav-cell">
              <span className="nav-cell__chap">Chapter I</span>
              <h4 className="nav-cell__title">Preliminary</h4>
              <span className="nav-cell__sec">Sections 1 — 3</span>
              <p className="nav-cell__desc">Title, commencement, definitions, applicability, extra-territorial reach.</p>
            </div>
            <div className="nav-cell">
              <span className="nav-cell__chap">Chapter II</span>
              <h4 className="nav-cell__title">Obligations</h4>
              <span className="nav-cell__sec">Sections 4 — 10</span>
              <p className="nav-cell__desc">Lawful processing, notice, consent, legitimate uses, general DF obligations, children's data, SDF regime.</p>
            </div>
            <div className="nav-cell">
              <span className="nav-cell__chap">Chapter III</span>
              <h4 className="nav-cell__title">Rights &amp; duties</h4>
              <span className="nav-cell__sec">Sections 11 — 15</span>
              <p className="nav-cell__desc">Data Principal rights — information, correction, erasure, grievance, nomination — plus Data Principal duties.</p>
            </div>
            <div className="nav-cell">
              <span className="nav-cell__chap">Chapter IV</span>
              <h4 className="nav-cell__title">Special provisions</h4>
              <span className="nav-cell__sec">Sections 16 — 17</span>
              <p className="nav-cell__desc">Cross-border transfer (restricted-list approach), exemptions for State, research, journalism and other defined contexts.</p>
            </div>
            <div className="nav-cell">
              <span className="nav-cell__chap">Chapter V</span>
              <h4 className="nav-cell__title">Compliance</h4>
              <span className="nav-cell__sec">Sections 18 — 26</span>
              <p className="nav-cell__desc">Compliance mechanisms, voluntary undertaking, alternate dispute resolution, mediation, code of practice.</p>
            </div>
            <div className="nav-cell">
              <span className="nav-cell__chap">Chapter VI</span>
              <h4 className="nav-cell__title">Data Protection Board</h4>
              <span className="nav-cell__sec">Sections 27 — 39</span>
              <p className="nav-cell__desc">Establishment, composition (4 members), digital functioning, complaint &amp; inquiry powers, appeals to TDSAT.</p>
            </div>
            <div className="nav-cell">
              <span className="nav-cell__chap">Chapter VII — VIII</span>
              <h4 className="nav-cell__title">Penalties &amp; misc</h4>
              <span className="nav-cell__sec">Sections 33 — 44</span>
              <p className="nav-cell__desc">Penalty determination factors, miscellaneous provisions, rule-making power, amendments to other laws (incl. RTI).</p>
            </div>
            <div className="nav-cell">
              <span className="nav-cell__chap">Schedule</span>
              <h4 className="nav-cell__title">Penalty quanta</h4>
              <span className="nav-cell__sec">Read with s.33</span>
              <p className="nav-cell__desc">The numerical penalty ceilings — ₹250cr, ₹200cr, ₹150cr, ₹50cr, ₹10,000 — by triggering violation category.</p>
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
              <h2 className="display h2 sec-head__title mt-m">Eleven workstreams DPDP <em>actually triggers</em>.</h2>
            </div>
            <div className="sec-head__intro">
              <p>What an organisation actually has to do — between today and 13 May 2027 — to be defensibly DPDP-compliant. Each workstream below maps to an obligation area. Some land harder than others depending on whether you are likely to be notified as an SDF, where your data sits, and who your Data Principals are.</p>
            </div>
          </div>

          <div className="services-grid reveal">

            <div className="service">
              <span className="service__no">W-01</span>
              <h3 className="service__title">DPDP readiness assessment</h3>
              <p className="service__desc">Diagnostic against the full Act and Rules. Gap report against current state, prioritised remediation map, board-ready findings register. The starting point for every engagement.</p>
            </div>

            <div className="service">
              <span className="service__no">W-02</span>
              <h3 className="service__title">SDF determination &amp; preparedness</h3>
              <p className="service__desc">Assessment of likely SDF notification probability based on data volume, sensitivity, sectoral overlay. Pre-positioning the SDF additional regime — DPO, audit, DPIA, technical due-diligence — for organisations with material exposure.</p>
            </div>

            <div className="service">
              <span className="service__no">W-03</span>
              <h3 className="service__title">Consent architecture</h3>
              <p className="service__desc">Consent flow design that meets the affirmative-action, withdrawal-symmetry, and Consent Manager interoperability requirements. Multi-language notice support per the Eighth Schedule. Consent record-keeping infrastructure.</p>
            </div>

            <div className="service">
              <span className="service__no">W-04</span>
              <h3 className="service__title">Notice library</h3>
              <p className="service__desc">Plain-language notice library mapped to processing purposes — separated by audience, channel, and language. Independent comprehensibility tested. Versioned and traceable to each consent collection event.</p>
            </div>

            <div className="service">
              <span className="service__no">W-05</span>
              <h3 className="service__title">DSR machinery</h3>
              <p className="service__desc">Operational mechanism to receive, process and respond to Data Principal Requests within the timelines prescribed by Rule 13. Workflow ownership, response templates, escalation path to the DPB.</p>
            </div>

            <div className="service">
              <span className="service__no">W-06</span>
              <h3 className="service__title">Children's data overlay</h3>
              <p className="service__desc">Verifiable parental consent flows. Age-determination architecture. Tracking, behavioural-monitoring and targeted-advertising controls. Persons-with-disabilities pathway.</p>
            </div>

            <div className="service">
              <span className="service__no">W-07</span>
              <h3 className="service__title">Cross-border mechanism</h3>
              <p className="service__desc">Inventory of cross-border flows. Restricted-list monitoring. SDF-specific committee scope tracking. Contractual mechanisms for permitted transfers.</p>
            </div>

            <div className="service">
              <span className="service__no">W-08</span>
              <h3 className="service__title">DPO appointment &amp; function</h3>
              <p className="service__desc">For SDFs — DPO recruitment or fractional DPO function via DPOaaS. India-resident DPO mandate. Reporting line, board engagement, regulator-facing role.</p>
            </div>

            <div className="service">
              <span className="service__no">W-09</span>
              <h3 className="service__title">DPIA library</h3>
              <p className="service__desc">For SDFs — DPIA methodology, library of completed DPIAs by processing operation, periodic review cycle. Trigger criteria for DPIA refresh on material change.</p>
            </div>

            <div className="service">
              <span className="service__no">W-10</span>
              <h3 className="service__title">Annual audit by IDA</h3>
              <p className="service__desc">For SDFs — Independent Data Auditor selection, annual audit programme, finding remediation, board readout. The audit is not optional and not internal.</p>
            </div>

            <div className="service">
              <span className="service__no">W-11</span>
              <h3 className="service__title">Breach response playbook</h3>
              <p className="service__desc">Section 8(6) and Rule 7 notification protocol. Severity rating, Board notification, individual notification scoping. CERT-In 6-hour overlay handled in parallel where IT Act applies.</p>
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
              <h2 className="display h2 sec-head__title mt-m">Three engagement <em>shapes</em>.</h2>
            </div>
            <div className="sec-head__intro">
              <p>DPDP work is delivered through one of three engagement shapes — depending on whether you need the program built, the program operated, or specialist input on a defined question. The right shape depends on whether you are likely to be designated as an SDF, the maturity of your existing privacy function, and the timeline pressure you are under.</p>
            </div>
          </div>

          <div className="routing reveal">

            <Link href="/project-engagement" className="route">
              <span className="route__shape">Engagement shape · 01</span>
              <h3 className="route__title">As a project — build the program</h3>
              <p className="route__desc">For organisations that need the DPDP program built end to end before May 2027. Readiness assessment, consent architecture, notice library, DSR machinery, breach playbook. Finite scope, fixed-fee, milestone-billed.</p>
              <div className="route__details">
                <div className="route__detail"><span>Typical duration</span><strong>12 — 16 weeks</strong></div>
                <div className="route__detail"><span>Fee band</span><strong>SAR 250k — 500k</strong></div>
                <div className="route__detail"><span>Output</span><strong>Working program + handoff</strong></div>
              </div>
              <div className="route__link">See Project Engagement <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg></div>
            </Link>

            <Link href="/dpo-as-a-service" className="route">
              <span className="route__shape">Engagement shape · 02</span>
              <h3 className="route__title">DPOaaS — for SDFs</h3>
              <p className="route__desc">For organisations notified as Significant Data Fiduciaries — or expecting to be — who need a named, India-resident DPO function without a full-time hire. DPO carried by us, regulator-facing, board-engaged.</p>
              <div className="route__details">
                <div className="route__detail"><span>Commitment</span><strong>12-month retainer</strong></div>
                <div className="route__detail"><span>Fee model</span><strong>Monthly tier-based</strong></div>
                <div className="route__detail"><span>Coverage</span><strong>Full SDF DPO function</strong></div>
              </div>
              <div className="route__link">See DPOaaS <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg></div>
            </Link>

            <Link href="/advisory-retainer" className="route">
              <span className="route__shape">Engagement shape · 03</span>
              <h3 className="route__title">On call — specialist input</h3>
              <p className="route__desc">For organisations with an in-house privacy function who need senior backup on harder DPDP questions — SDF determination, cross-border committee tracking, DPIA peer review, breach decisioning. Block-hour retainer.</p>
              <div className="route__details">
                <div className="route__detail"><span>Commitment</span><strong>12-month, hour-banked</strong></div>
                <div className="route__detail"><span>Fee model</span><strong>SAR 65k — 220k / yr</strong></div>
                <div className="route__detail"><span>Coverage</span><strong>Specialist on call</strong></div>
              </div>
              <div className="route__link">See Advisory Retainer <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg></div>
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
              <h2 className="display h2 sec-head__title mt-m">Things people <em>ask</em> on first call.</h2>
            </div>
            <div className="sec-head__intro">
              <p>The questions below come up consistently when organisations engage on DPDP for the first time — particularly post-Rules notification, when the May 2027 deadline becomes operationally real. If yours is not here, the contact form is the right place.</p>
            </div>
          </div>

          <div className="faq-list reveal">
            <div className="faq">
              <div className="faq__q">When does the DPDP Act actually take effect?<span className="faq__sign">＋</span></div>
              <div className="faq__a">In phases. Phase I is already in force as of 13 November 2025 — the Data Protection Board is established and operational. Phase II — Consent Manager provisions — takes effect on 13 November 2026. Phase III — substantive compliance obligations including notice, security, breach reporting, children's data, SDF obligations and Data Principal rights — takes effect on 13 May 2027. Most organisations need to be operationally ready by Phase III, which is 18 months from notification.</div>
            </div>
            <div className="faq">
              <div className="faq__q">How do we know if we are a Significant Data Fiduciary?<span className="faq__sign">＋</span></div>
              <div className="faq__a">SDF status is conferred by Central Government notification, not self-determination. The factors specified in Section 10 — volume, sensitivity, electoral risk, public order, sovereignty — are weighed by the Government. There is no published threshold, but in practice, large consumer platforms, financial services, healthcare, social media platforms, ed-tech with material child user bases, and e-commerce at scale are the most likely candidates. We assess SDF probability at scoping based on your data architecture and sector.</div>
            </div>
            <div className="faq">
              <div className="faq__q">What's the difference between consent and "legitimate use"?<span className="faq__sign">＋</span></div>
              <div className="faq__a">Section 6 governs consent — affirmative, specific, informed, withdrawable. Section 7 governs "legitimate uses" — a defined list of purposes where processing is permitted without separate consent, including processing voluntarily provided personal data for stated purposes, employment-related processing, public health emergencies, and certain State functions. Legitimate uses are not a general balancing test like GDPR's legitimate interests — the list is enumerated and limited.</div>
            </div>
            <div className="faq">
              <div className="faq__q">What countries can we transfer data to?<span className="faq__sign">＋</span></div>
              <div className="faq__a">India takes a restricted-list approach — transfer is permitted unless the destination is restricted by Central Government notification under Section 16. As of November 2025, no countries have been formally restricted. SDFs face an additional layer under Rule 14 — categories of personal data that cannot be transferred outside India will be identified by a notified Government committee. This is a different mechanism from GDPR's adequacy approach and creates ongoing tracking work.</div>
            </div>
            <div className="faq">
              <div className="faq__q">What's the children's data threshold?<span className="faq__sign">＋</span></div>
              <div className="faq__a">A child under DPDP is a person under 18 — higher than the 16-year threshold that applies in many jurisdictions. Verifiable parental consent is required for processing children's personal data. The Rules lay out the operational mechanics in Rule 10, including age-verification requirements. Tracking, behavioural monitoring, and targeted advertising directed at children are prohibited. Persons with disabilities under guardianship fall under analogous protections via Rule 11.</div>
            </div>
            <div className="faq">
              <div className="faq__q">What's the breach notification timeline?<span className="faq__sign">＋</span></div>
              <div className="faq__a">Section 8(6) requires notification to the Board and to affected Data Principals "without undue delay" — Rule 7 prescribes the operational protocol. Public guidance and the PIB explanatory note point to a 72-hour window for Board notification, similar to GDPR Article 33. Where the IT Act 2000 separately applies via CERT-In Directions, a 6-hour reporting requirement runs concurrently — these are not substitutes for one another, and most material incidents trigger both clocks.</div>
            </div>
            <div className="faq">
              <div className="faq__q">How do we appoint a DPO under DPDP?<span className="faq__sign">＋</span></div>
              <div className="faq__a">Only Significant Data Fiduciaries are required to appoint a DPO under DPDP — non-SDF Data Fiduciaries are not. The DPO must be India-resident, must report to the board (or equivalent governing body), and serves as the contact point for both Data Principals and the Board. The DPO appointment falls within the SDF additional-obligation regime, becoming operational under Phase III. Many SDF-likely organisations are using fractional DPO arrangements during transition.</div>
            </div>
            <div className="faq">
              <div className="faq__q">What does the annual audit obligation look like?<span className="faq__sign">＋</span></div>
              <div className="faq__a">SDFs must engage an Independent Data Auditor — independent of the SDF's management — to conduct an annual audit of compliance with the Act and Rules. Findings are reported to the SDF's board. The audit is not internal; it cannot be performed by the in-house DPO or the existing internal audit function. Auditor qualification standards will be developed by the DPB. The first audit cycle will be due in Phase III, on a date prescribed in the engagement.</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-band">
        <div className="container">
          <div className="cta-band__inner reveal">
            <h2 className="cta-band__title">May 2027 is closer than the <em>build cycle</em> for it.</h2>
            <div>
              <p className="cta-band__intro">Most DPDP programs need 12 — 16 weeks of build work, plus operational runway before they can defensibly carry the load. That puts the realistic latest start date in the back half of 2026. A 30-minute scoping call costs nothing — we will tell you honestly where you sit, what the gap is, and what the right next step looks like for your organisation.</p>
              <Link href="/contact" className="btn btn--primary">Schedule a call <span className="btn__arrow"></span></Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
