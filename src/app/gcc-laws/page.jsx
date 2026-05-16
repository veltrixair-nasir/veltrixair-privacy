"use client";

import Link from "next/link";
import { useEffect } from "react";
import "./styles.scss";

export default function GccLawsPage() {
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
          <div className="page-intro__crumb">Regulation · GCC · Qatar · Bahrain · Kuwait</div>
          <h1 className="page-intro__title page-intro__title--stacked display reveal">
            Three GCC neighbours.
            <br />
            <em>Three</em> approaches to
            <br />
            privacy.
          </h1>
          <p className="page-intro__lede reveal">Beyond KSA and the UAE, the wider GCC has built privacy frameworks at different paces and with different shapes. Qatar moved earliest with a comprehensive 2016 law, all sectors in scope. Bahrain followed in 2018 with a GDPR-aligned regime under a dedicated Authority. Kuwait took a different path entirely — narrowing its 2024 framework to apply only to telecoms and IT service providers. Three neighbours, three rulebooks. Groups operating across the wider Gulf need to map each entity to the right regime.</p>

          <div className="glance reveal">
            <div className="glance__item">
              <span className="glance__label">Qatar</span>
              <span className="glance__value">PDPPL Law 13/2016<small>NCSA · Effective 2017</small></span>
            </div>
            <div className="glance__item">
              <span className="glance__label">Bahrain</span>
              <span className="glance__value">PDPL Law 30/2018<small>PDPA · Effective 1 Aug 2019</small></span>
            </div>
            <div className="glance__item">
              <span className="glance__label">Kuwait</span>
              <span className="glance__value">DPPR 26/2024<small>CITRA · Telecoms only</small></span>
            </div>
            <div className="glance__item">
              <span className="glance__label">Common ground</span>
              <span className="glance__value">Consent · Rights · Security<small>Aligned principles, divergent detail</small></span>
            </div>
          </div>
        </div>
      </section>

      {/* Three jurisdictions panel */}
      <section className="section">
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">01 — Three jurisdictions, three frameworks</span>
              <h2 className="display h2 sec-head__title mt-m">Comprehensive, GDPR-aligned, <em>or narrowed</em>.</h2>
            </div>
            <div className="sec-head__intro">
              <p>The three frameworks below take genuinely different approaches. Qatar's PDPPL is the GCC's oldest comprehensive privacy law, applying across all sectors. Bahrain's PDPL is the most GDPR-aligned, with a dedicated Personal Data Protection Authority and a body of ministerial executive resolutions. Kuwait's DPPR was deliberately narrowed in 2024 to apply only to telecoms and IT service providers — a regulatory choice tied to the country's broader digital-economy strategy.</p>
            </div>
          </div>

          <div className="country-panel reveal">

            <div className="country country--qa">
              <div className="country__flag">
                <span className="country__code">QA</span>
              </div>
              <h3 className="country__name">Qatar PDPPL</h3>
              <span className="country__law">Law No. 13 of 2016</span>
              <div className="country__field">
                <span className="country__field-label">Regulator</span>
                <span className="country__field-value">NCSA — Cyber Governance &amp; Assurance</span>
              </div>
              <div className="country__field">
                <span className="country__field-label">Scope</span>
                <span className="country__field-value">All sectors processing personal data of Qatar residents</span>
              </div>
              <div className="country__field">
                <span className="country__field-label">Penalty ceiling</span>
                <span className="country__field-value">QAR 1M — 5M (no imprisonment)</span>
              </div>
              <div className="country__highlight">
                <strong>Distinctive feature</strong>
                The GCC's first comprehensive privacy law. Special-nature data (health, children, religion, ethnicity, marital, criminal) requires permission from the Competent Department before processing — a unique pre-authorisation regime for sensitive categories.
              </div>
            </div>

            <div className="country country--bh">
              <div className="country__flag">
                <span className="country__code">BH</span>
              </div>
              <h3 className="country__name">Bahrain PDPL</h3>
              <span className="country__law">Law No. 30 of 2018</span>
              <div className="country__field">
                <span className="country__field-label">Regulator</span>
                <span className="country__field-value">Personal Data Protection Authority (PDPA)</span>
              </div>
              <div className="country__field">
                <span className="country__field-label">Scope</span>
                <span className="country__field-value">All sectors — public and private</span>
              </div>
              <div className="country__field">
                <span className="country__field-label">Penalty ceiling</span>
                <span className="country__field-value">BHD 20,000 + up to 1 year imprisonment</span>
              </div>
              <div className="country__highlight">
                <strong>Distinctive feature</strong>
                The most GDPR-aligned GCC framework. Backed by 10 ministerial executive resolutions (2022). "Data Protection Guardian" is the local term for DPO. CBB directive of March 2025 made Guardian appointment mandatory for financial-sector controllers.
              </div>
            </div>

            <div className="country country--kw">
              <div className="country__flag">
                <span className="country__code">KW</span>
              </div>
              <h3 className="country__name">Kuwait DPPR</h3>
              <span className="country__law">Decision No. 26 of 2024</span>
              <div className="country__field">
                <span className="country__field-label">Regulator</span>
                <span className="country__field-value">CITRA — Comms &amp; IT Regulatory Authority</span>
              </div>
              <div className="country__field">
                <span className="country__field-label">Scope</span>
                <span className="country__field-value">CITRA-licensed telecoms &amp; IT service providers</span>
              </div>
              <div className="country__field">
                <span className="country__field-label">Penalty ceiling</span>
                <span className="country__field-value">Up to KWD 20,000 (per CITRA Law)</span>
              </div>
              <div className="country__highlight">
                <strong>Distinctive feature</strong>
                The 2024 decision deliberately narrowed scope from the broader 2021 framework — DPPR now applies only to CITRA-licensed providers. Non-telecoms sectors fall outside the regime, leaving a comprehensive-law gap. Sectoral and cybercrime laws fill some of that space.
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Qatar deep dive */}
      <section className="section section--alt" style={{ background: "rgba(239,230,248,0.4)" }}>
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">02 — Qatar PDPPL</span>
              <h2 className="display h2 sec-head__title mt-m">The <em>oldest</em> comprehensive law in the Gulf.</h2>
            </div>
            <div className="sec-head__intro">
              <p>Qatar issued its Personal Data Privacy Protection Law in November 2016 — well ahead of KSA, UAE, Bahrain and India. It applies across all sectors processing personal data of individuals in Qatar. Originally administered by the Compliance and Data Protection Department, regulatory functions now sit with the National Cyber Security Agency's Cyber Governance and Assurance arm.</p>
            </div>
          </div>

          <div className="country-detail reveal">
            <div className="country-detail__sidebar">
              <div className="country-detail__hero">
                <span className="country-detail__big-code">QA</span>
                <span className="country-detail__big-name">Qatar</span>
              </div>
              <div className="country-detail__quick">
                <div className="country-detail__quick-item">
                  <span className="country-detail__quick-label">Primary law</span>
                  <span className="country-detail__quick-value">Law No. 13 of 2016</span>
                </div>
                <div className="country-detail__quick-item">
                  <span className="country-detail__quick-label">Issued</span>
                  <span className="country-detail__quick-value">13 November 2016</span>
                </div>
                <div className="country-detail__quick-item">
                  <span className="country-detail__quick-label">Effective</span>
                  <span className="country-detail__quick-value">2017 (with extensions)</span>
                </div>
                <div className="country-detail__quick-item">
                  <span className="country-detail__quick-label">Regulator</span>
                  <span className="country-detail__quick-value">NCSA — Cyber Governance &amp; Assurance Affairs</span>
                </div>
                <div className="country-detail__quick-item">
                  <span className="country-detail__quick-label">Penalty ceiling</span>
                  <span className="country-detail__quick-value">QAR 1M — 5M</span>
                </div>
              </div>
            </div>

            <div className="country-detail__body">
              <div className="country-detail__section">
                <h4>What it covers</h4>
                <p>Personal data received, collected, extracted or processed by electronic, traditional or mixed methods. Applies across all industries — government, financial services, healthcare, telecoms, retail, hospitality, technology. Excludes data processed in private or family contexts and data gathered for official surveys and statistics.</p>
              </div>
              <div className="country-detail__section">
                <h4>The "Special Nature" regime</h4>
                <p>Qatar's distinctive feature: Personal Data of Special Nature — health, children, religion, ethnicity, marital relations, criminal activities — requires <strong style={{ fontFamily: "var(--font-display)", fontWeight: "500", color: "var(--ink)" }}>prior permission from the Competent Department</strong> before processing can begin. This is a pre-authorisation regime materially stricter than the consent-based approach in most other GCC frameworks.</p>
              </div>
              <div className="country-detail__points">
                <div className="country-detail__point">
                  <h5>DPO requirement</h5>
                  <p>Appoint a DPO or designate a responsible compliance function. Less prescriptive than KSA / UAE on triggers — applies to all controllers under PDPPL scope.</p>
                </div>
                <div className="country-detail__point">
                  <h5>Cross-border transfer</h5>
                  <p>Qatar takes a relatively permissive approach — does not impose blanket cross-border restriction. The Competent Department can step in where transfers violate PDPPL or risk harm.</p>
                </div>
                <div className="country-detail__point">
                  <h5>Breach &amp; rights</h5>
                  <p>Mandatory breach notification system. Data subject rights to review, alter, delete, copy. Right to know about disclosures and processing logic.</p>
                </div>
                <div className="country-detail__point">
                  <h5>Penalties</h5>
                  <p>Administrative fines QAR 1,000,000 to QAR 5,000,000 depending on severity. No criminal/imprisonment provisions — Qatar's regime is purely civil monetary.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bahrain deep dive */}
      <section className="section">
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">03 — Bahrain PDPL</span>
              <h2 className="display h2 sec-head__title mt-m">The <em>most GDPR-aligned</em> regime in the Gulf.</h2>
            </div>
            <div className="sec-head__intro">
              <p>Bahrain enacted its Personal Data Protection Law in July 2018, with effect from 1 August 2019. The regime is structurally closest to GDPR among the GCC frameworks — dedicated independent Authority, accountability obligations, designated DPO equivalent, body of executive resolutions. The 2022 ministerial resolutions sharpened operational detail, and the 2025 CBB directive added sector-specific obligations on financial entities.</p>
            </div>
          </div>

          <div className="country-detail reveal">
            <div className="country-detail__sidebar">
              <div className="country-detail__hero">
                <span className="country-detail__big-code">BH</span>
                <span className="country-detail__big-name">Bahrain</span>
              </div>
              <div className="country-detail__quick">
                <div className="country-detail__quick-item">
                  <span className="country-detail__quick-label">Primary law</span>
                  <span className="country-detail__quick-value">Law No. 30 of 2018</span>
                </div>
                <div className="country-detail__quick-item">
                  <span className="country-detail__quick-label">Issued</span>
                  <span className="country-detail__quick-value">19 July 2018</span>
                </div>
                <div className="country-detail__quick-item">
                  <span className="country-detail__quick-label">Effective</span>
                  <span className="country-detail__quick-value">1 August 2019</span>
                </div>
                <div className="country-detail__quick-item">
                  <span className="country-detail__quick-label">Regulator</span>
                  <span className="country-detail__quick-value">PDPA under Ministry of Justice</span>
                </div>
                <div className="country-detail__quick-item">
                  <span className="country-detail__quick-label">Penalty ceiling</span>
                  <span className="country-detail__quick-value">BHD 20,000 + 1 year prison</span>
                </div>
              </div>
            </div>

            <div className="country-detail__body">
              <div className="country-detail__section">
                <h4>What it covers</h4>
                <p>Personal data processing by automated means, in whole or in part. Plus non-automated processing of data forming part of a filing system. Applies to entities in Bahrain and to foreign entities using means in Bahrain to process data, unless those means are exclusively for transit. Public and private sectors both in scope.</p>
              </div>
              <div className="country-detail__section">
                <h4>The Data Protection Guardian</h4>
                <p>Bahrain's distinctive terminology: the "Data Protection Guardian" is the equivalent of the GDPR's DPO, established under Article 10 of the PDPL. Performs duties independently and impartially — assists controllers, liaises with the PDPA, monitors processing, maintains processing registers, reports violations. <strong style={{ fontFamily: "var(--font-display)", fontWeight: "500", color: "var(--ink)" }}>CBB directive of 24 March 2025 made Guardian appointment mandatory for all financial-sector controllers.</strong> Outside finance, appointment remains optional unless the PDPA Board categorises a specific class as mandatory.</p>
              </div>
              <div className="country-detail__points">
                <div className="country-detail__point">
                  <h5>2022 ministerial resolutions</h5>
                  <p>Ten executive resolutions issued March 2022 — covering cross-border transfer, technical &amp; organisational measures, prior authorisation, sensitive data processing, complaints procedures, public registers.</p>
                </div>
                <div className="country-detail__point">
                  <h5>Cross-border transfer</h5>
                  <p>Restricted by default — transfer permitted to PDPA-listed adequate jurisdictions (per Resolution 42/2022). Non-adequate transfers require Authority permission, contractual safeguards, or data-subject consent.</p>
                </div>
                <div className="country-detail__point">
                  <h5>Sensitive data &amp; pre-authorisation</h5>
                  <p>Processing sensitive personal data, certain high-risk processing, and creation of public registers all require prior PDPA authorisation per Resolution 44/2022 and 45/2022.</p>
                </div>
                <div className="country-detail__point">
                  <h5>Penalties</h5>
                  <p>BHD 1,000 — BHD 20,000 (approximately USD 2,650 — USD 53,050) plus up to 1 year imprisonment. Corporate fines doubled vs. natural-person fines. Failure to notify breaches: fines up to BHD 10,000.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Kuwait deep dive */}
      <section className="section section--alt" style={{ background: "rgba(239,230,248,0.4)" }}>
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">04 — Kuwait DPPR</span>
              <h2 className="display h2 sec-head__title mt-m">A <em>narrowed</em> framework — by design.</h2>
            </div>
            <div className="sec-head__intro">
              <p>Kuwait's privacy regime took a sharp turn in 2024. The original Regulation No. 42 of 2021 — issued by CITRA — applied broadly across public and private sector service providers. The replacement Decision No. 26 of 2024 narrowed the scope deliberately, restricting application to CITRA-licensed telecoms and IT service providers. The narrowing was reportedly tied to Kuwait's broader digital-economy strategy and major cloud-investment partnerships. The result: outside the telecoms perimeter, Kuwait has no comprehensive privacy law.</p>
            </div>
          </div>

          <div className="country-detail reveal">
            <div className="country-detail__sidebar">
              <div className="country-detail__hero">
                <span className="country-detail__big-code">KW</span>
                <span className="country-detail__big-name">Kuwait</span>
              </div>
              <div className="country-detail__quick">
                <div className="country-detail__quick-item">
                  <span className="country-detail__quick-label">Primary regulation</span>
                  <span className="country-detail__quick-value">Decision No. 26 of 2024</span>
                </div>
                <div className="country-detail__quick-item">
                  <span className="country-detail__quick-label">Published</span>
                  <span className="country-detail__quick-value">18 February 2024</span>
                </div>
                <div className="country-detail__quick-item">
                  <span className="country-detail__quick-label">Effective</span>
                  <span className="country-detail__quick-value">19 February 2024</span>
                </div>
                <div className="country-detail__quick-item">
                  <span className="country-detail__quick-label">Regulator</span>
                  <span className="country-detail__quick-value">CITRA</span>
                </div>
                <div className="country-detail__quick-item">
                  <span className="country-detail__quick-label">Penalty ceiling</span>
                  <span className="country-detail__quick-value">Up to KWD 20,000</span>
                </div>
              </div>
            </div>

            <div className="country-detail__body">
              <div className="country-detail__section">
                <h4>What it covers — and what it doesn't</h4>
                <p>The DPPR applies exclusively to "Licensees" — individuals and entities operating as service providers and licensees in the telecommunications sector, with licences issued by CITRA. This includes traditional telecoms, internet providers, and CITRA-licensed cloud service providers. Outside this perimeter, Kuwait has no general privacy law — meaning most non-telecoms sectors are governed only by the E-Commerce Law, Cybercrime Law and sectoral instruments.</p>
              </div>
              <div className="country-detail__section">
                <h4>The narrowing — what changed in 2024</h4>
                <p>The original 2021 framework applied broadly to public and private sector service providers. <strong style={{ fontFamily: "var(--font-display)", fontWeight: "500", color: "var(--ink)" }}>Decision 26 of 2024 narrowed scope to CITRA-licensed entities only.</strong> CITRA also repealed the Data Classification Policy (Decision 34 of 2024), which previously categorised data into four tiers. The combined effect created a less prescriptive regime for telecoms and a regulatory gap for non-telecoms.</p>
              </div>
              <div className="country-detail__points">
                <div className="country-detail__point">
                  <h5>Breach notification</h5>
                  <p>Service providers must notify CITRA within 24 hours of becoming aware of a personal data breach. Affected data subjects to be notified where the breach poses high risk to their rights and freedoms.</p>
                </div>
                <div className="country-detail__point">
                  <h5>Cross-border transfer</h5>
                  <p>Restricted for Licensees — transfer requires appropriate safeguards. CITRA's Cloud Computing Regulatory Framework imposes additional constraints on cloud-hosted personal data flows.</p>
                </div>
                <div className="country-detail__point">
                  <h5>Non-telecoms gap</h5>
                  <p>Outside the CITRA perimeter, primary legal recourse for personal data violations runs through the Cybercrime Law, E-Transactions Law penal provisions, and general criminal law — not a dedicated privacy regime.</p>
                </div>
                <div className="country-detail__point">
                  <h5>Penalties</h5>
                  <p>DPPR violations subject to penalties under CITRA Law No. 37 of 2014 (as amended) — administrative fines up to KWD 20,000. E-Commerce Law adds criminal exposure (up to 3 years imprisonment) for unauthorised disclosure of personal information.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cross-jurisdiction comparison matrix */}
      <section className="section">
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">05 — Cross-jurisdiction comparison</span>
              <h2 className="display h2 sec-head__title mt-m">The three regimes, <em>side by side</em>.</h2>
            </div>
            <div className="sec-head__intro">
              <p>Working reference matrix for groups operating across multiple GCC jurisdictions. Use the dimensions below to map your processing activities to the relevant regime — and to identify where the regimes diverge meaningfully on substance, not just terminology. The differences on cross-border, sensitive-data handling, and DPO appointment are where most operational gaps appear.</p>
            </div>
          </div>

          <div className="reveal">
            <table className="matrix-table">
              <thead>
                <tr>
                  <th style={{ width: "22%" }}>Dimension</th>
                  <th className="matrix-th-country" style={{ width: "26%" }}><span className="matrix-country-code">QA</span><br /><span style={{ fontSize: "11px", letterSpacing: "0.1em" }}>Qatar PDPPL</span></th>
                  <th className="matrix-th-country" style={{ width: "26%" }}><span className="matrix-country-code">BH</span><br /><span style={{ fontSize: "11px", letterSpacing: "0.1em" }}>Bahrain PDPL</span></th>
                  <th className="matrix-th-country" style={{ width: "26%" }}><span className="matrix-country-code">KW</span><br /><span style={{ fontSize: "11px", letterSpacing: "0.1em" }}>Kuwait DPPR</span></th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td data-label="Dimension"><span className="matrix-dim">Primary instrument</span></td>
                  <td data-label="Qatar" className="matrix-cell"><strong>Law No. 13 of 2016</strong>Comprehensive primary law</td>
                  <td data-label="Bahrain" className="matrix-cell"><strong>Law No. 30 of 2018</strong>Primary law + 10 ministerial resolutions</td>
                  <td data-label="Kuwait" className="matrix-cell"><strong>Decision No. 26 of 2024</strong>Regulatory instrument, not primary law</td>
                </tr>
                <tr>
                  <td data-label="Dimension"><span className="matrix-dim">Effective date</span></td>
                  <td data-label="Qatar" className="matrix-cell"><strong>2017</strong>With extensions granted</td>
                  <td data-label="Bahrain" className="matrix-cell"><strong>1 August 2019</strong>Resolutions effective March 2022</td>
                  <td data-label="Kuwait" className="matrix-cell"><strong>19 February 2024</strong>Replaced 2021 regulation</td>
                </tr>
                <tr>
                  <td data-label="Dimension"><span className="matrix-dim">Regulator</span></td>
                  <td data-label="Qatar" className="matrix-cell"><strong>NCSA</strong>Cyber Governance &amp; Assurance Affairs</td>
                  <td data-label="Bahrain" className="matrix-cell"><strong>PDPA</strong>Under Ministry of Justice</td>
                  <td data-label="Kuwait" className="matrix-cell"><strong>CITRA</strong>Comms &amp; IT Regulatory Authority</td>
                </tr>
                <tr>
                  <td data-label="Dimension"><span className="matrix-dim">Sectoral scope</span></td>
                  <td data-label="Qatar" className="matrix-cell"><strong>All sectors</strong>Public and private, no carve-outs at scale</td>
                  <td data-label="Bahrain" className="matrix-cell"><strong>All sectors</strong>Public and private</td>
                  <td data-label="Kuwait" className="matrix-cell"><strong>Telecoms only</strong>CITRA-licensed providers exclusively</td>
                </tr>
                <tr>
                  <td data-label="Dimension"><span className="matrix-dim">Extra-territoriality</span></td>
                  <td data-label="Qatar" className="matrix-cell"><strong>Yes</strong>Reaches non-Qatar entities processing Qatari data</td>
                  <td data-label="Bahrain" className="matrix-cell"><strong>Yes</strong>Foreign entities using Bahraini means</td>
                  <td data-label="Kuwait" className="matrix-cell"><strong>Limited</strong>Inside &amp; outside Kuwait, but Licensee-only</td>
                </tr>
                <tr>
                  <td data-label="Dimension"><span className="matrix-dim">DPO requirement</span></td>
                  <td data-label="Qatar" className="matrix-cell"><strong>Required</strong>DPO or designated compliance function</td>
                  <td data-label="Bahrain" className="matrix-cell"><strong>"Data Protection Guardian"</strong>Optional unless mandated; mandatory for finance per CBB Mar 2025</td>
                  <td data-label="Kuwait" className="matrix-cell"><strong>Required for Licensees</strong>Within DPPR scope</td>
                </tr>
                <tr>
                  <td data-label="Dimension"><span className="matrix-dim">Cross-border transfer</span></td>
                  <td data-label="Qatar" className="matrix-cell"><strong>Permissive</strong>No blanket restriction; Authority can intervene</td>
                  <td data-label="Bahrain" className="matrix-cell"><strong>Restricted</strong>Adequate-list approach (Resolution 42/2022)</td>
                  <td data-label="Kuwait" className="matrix-cell"><strong>Restricted</strong>Safeguards required for Licensees</td>
                </tr>
                <tr>
                  <td data-label="Dimension"><span className="matrix-dim">Sensitive data approach</span></td>
                  <td data-label="Qatar" className="matrix-cell"><strong>Pre-authorisation</strong>"Special Nature" data — permission from Competent Department</td>
                  <td data-label="Bahrain" className="matrix-cell"><strong>Pre-authorisation</strong>PDPA permission per Resolution 45/2022</td>
                  <td data-label="Kuwait" className="matrix-cell"><strong>Service-context</strong>Within Licensee processing only</td>
                </tr>
                <tr>
                  <td data-label="Dimension"><span className="matrix-dim">Breach notification</span></td>
                  <td data-label="Qatar" className="matrix-cell"><strong>Required</strong>To Authority and data subjects; specific timeframe in regulations</td>
                  <td data-label="Bahrain" className="matrix-cell"><strong>Required</strong>To PDPA; specific format under resolutions</td>
                  <td data-label="Kuwait" className="matrix-cell"><strong>24 hours</strong>To CITRA; high-risk = data subject notification</td>
                </tr>
                <tr>
                  <td data-label="Dimension"><span className="matrix-dim">Penalty ceiling</span></td>
                  <td data-label="Qatar" className="matrix-cell"><strong>QAR 1M — 5M</strong>No imprisonment</td>
                  <td data-label="Bahrain" className="matrix-cell"><strong>BHD 20,000</strong>Plus up to 1 year prison</td>
                  <td data-label="Kuwait" className="matrix-cell"><strong>KWD 20,000</strong>Plus E-Commerce Law criminal overlay</td>
                </tr>
                <tr>
                  <td data-label="Dimension"><span className="matrix-dim">Maturity / direction</span></td>
                  <td data-label="Qatar" className="matrix-cell"><strong>Mature</strong>2020 guidelines; stable framework</td>
                  <td data-label="Bahrain" className="matrix-cell"><strong>Maturing</strong>2025 CBB directive expanding sectoral coverage</td>
                  <td data-label="Kuwait" className="matrix-cell"><strong>Recently narrowed</strong>Comprehensive-law gap remains</td>
                </tr>
              </tbody>
            </table>

            <p style={{ marginTop: "24px", fontSize: "13.5px", lineHeight: "1.6", color: "var(--ink-soft)", maxWidth: "80ch" }}>
              <strong style={{ fontFamily: "var(--font-display)", fontWeight: "500", color: "var(--ink)" }}>The biggest practical divergence is Kuwait.</strong> Qatar and Bahrain operate comprehensive regimes — pick the right framework, build to it, expect comparable obligations. Kuwait's narrow telecoms-only scope means most non-telecoms operations face no dedicated privacy law there at all — which sounds permissive but creates a different governance problem entirely: building defensible posture without a regulatory anchor.
            </p>
          </div>
        </div>
      </section>

      {/* Common ground */}
      <section className="section section--alt" style={{ background: "rgba(239,230,248,0.4)" }}>
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">06 — Common ground</span>
              <h2 className="display h2 sec-head__title mt-m">Where the three frameworks <em>agree</em>.</h2>
            </div>
            <div className="sec-head__intro">
              <p>Despite their differences, the three regimes share a common foundation drawn from the same international privacy principles. Building a single privacy program against the strongest applicable obligation typically satisfies all three, with jurisdiction-specific overlays for the points of divergence. The shared elements below are the working baseline for any GCC-wide program.</p>
            </div>
          </div>

          <div className="common-grid reveal">
            <div className="common-row">
              <span className="common-row__no">CG — 01</span>
              <h4 className="common-row__title">Lawfulness, fairness, transparency</h4>
              <p className="common-row__desc">All three regimes require that personal data be processed lawfully, fairly, and with transparency to the data subject. Notice obligations differ in detail but converge on the principle.</p>
            </div>
            <div className="common-row">
              <span className="common-row__no">CG — 02</span>
              <h4 className="common-row__title">Purpose limitation &amp; minimisation</h4>
              <p className="common-row__desc">Personal data must be collected for specific, explicit, legitimate purposes — and processing limited to what is necessary for those purposes. No regime permits open-ended collection.</p>
            </div>
            <div className="common-row">
              <span className="common-row__no">CG — 03</span>
              <h4 className="common-row__title">Consent as primary basis</h4>
              <p className="common-row__desc">All three treat consent as a central lawful basis — with explicit, informed, withdrawable requirements. Each permits limited non-consent bases (legal obligation, vital interests, public interest, contract performance).</p>
            </div>
            <div className="common-row">
              <span className="common-row__no">CG — 04</span>
              <h4 className="common-row__title">Data subject rights</h4>
              <p className="common-row__desc">Rights to access, correction, deletion, objection. Bahrain adds portability explicitly. Kuwait DPPR includes withdrawal of consent and disabling of services. All three require operational mechanisms for rights exercise.</p>
            </div>
            <div className="common-row">
              <span className="common-row__no">CG — 05</span>
              <h4 className="common-row__title">Security obligations</h4>
              <p className="common-row__desc">Technical and organisational measures appropriate to risk — encryption, access controls, audit, training. Bahrain Resolution 43/2022 specifies prescriptive requirements; Qatar and Kuwait take more principles-based approaches.</p>
            </div>
            <div className="common-row">
              <span className="common-row__no">CG — 06</span>
              <h4 className="common-row__title">Records of processing</h4>
              <p className="common-row__desc">All three require maintenance of processing records — RoPA-equivalent obligations across the regimes. Format and content requirements vary; the underlying obligation is consistent.</p>
            </div>
            <div className="common-row">
              <span className="common-row__no">CG — 07</span>
              <h4 className="common-row__title">Breach notification</h4>
              <p className="common-row__desc">Each regime requires breach notification to the regulator. Timeline varies: Kuwait 24 hours (DPPR Licensees), Qatar/Bahrain require notification under respective resolutions. Individual notification on harm-likelihood threshold.</p>
            </div>
            <div className="common-row">
              <span className="common-row__no">CG — 08</span>
              <h4 className="common-row__title">Sensitive data heightened protection</h4>
              <p className="common-row__desc">All three apply heightened protection to sensitive categories — health, religious, ethnic, criminal, biometric. Mechanisms vary: Qatar requires Competent Department permission; Bahrain requires PDPA prior authorisation for sensitive data processing.</p>
            </div>
            <div className="common-row">
              <span className="common-row__no">CG — 09</span>
              <h4 className="common-row__title">Cross-border discipline</h4>
              <p className="common-row__desc">Each regime requires cross-border discipline — Qatar's narrow intervention authority, Bahrain's adequate-list mechanism, Kuwait's safeguard requirements for Licensees. None is fully open; none mirrors GDPR's adequacy framework precisely.</p>
            </div>
          </div>
        </div>
      </section>

      {/* What the work looks like */}
      <section className="section">
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">07 — What the work looks like</span>
              <h2 className="display h2 sec-head__title mt-m">Workstreams for <em>multi-jurisdictional</em> GCC operations.</h2>
            </div>
            <div className="sec-head__intro">
              <p>For groups operating across two or three of these jurisdictions, the working approach is a single privacy program built to the strongest applicable obligation, with country-specific overlays where material divergence exists. The workstreams below assume multi-country exposure — a single-country posture would skip the cross-jurisdiction items.</p>
            </div>
          </div>

          <div className="services-grid reveal">

            <div className="service">
              <span className="service__no">W-01</span>
              <h3 className="service__title">GCC jurisdictional mapping</h3>
              <p className="service__desc">Every entity, every dataset, mapped to applicable regime — Qatar PDPPL, Bahrain PDPL, Kuwait DPPR, with KSA PDPL and UAE regimes layered where the group operates more broadly. Regime-by-entity matrix is the baseline artefact.</p>
            </div>

            <div className="service">
              <span className="service__no">W-02</span>
              <h3 className="service__title">Multi-regime governance model</h3>
              <p className="service__desc">A single privacy program with country-specific overlays — built to the strongest applicable obligation by default, with jurisdiction-specific exception mechanisms documented for the points of divergence (Qatar Special Nature, Bahrain pre-authorisation, Kuwait Licensee scope).</p>
            </div>

            <div className="service">
              <span className="service__no">W-03</span>
              <h3 className="service__title">Qatar PDPPL readiness</h3>
              <p className="service__desc">Diagnostic against PDPPL and 2020 CDP guidelines. Special Nature data inventory and pre-authorisation workflow. Notification-system build for breach response. NCSA-facing materials prepared.</p>
            </div>

            <div className="service">
              <span className="service__no">W-04</span>
              <h3 className="service__title">Bahrain PDPL readiness</h3>
              <p className="service__desc">Diagnostic against PDPL and the 10 ministerial resolutions. Data Protection Guardian appointment for triggered controllers — particularly financial-sector entities post-CBB March 2025. Adequate-list cross-border alignment.</p>
            </div>

            <div className="service">
              <span className="service__no">W-05</span>
              <h3 className="service__title">Kuwait DPPR readiness</h3>
              <p className="service__desc">Determination of CITRA Licensee status. Where Licensee, full DPPR compliance build — 24-hour breach notification, processing records, rights mechanism. Where non-Licensee, defensible posture against E-Commerce Law and Cybercrime Law exposure.</p>
            </div>

            <div className="service">
              <span className="service__no">W-06</span>
              <h3 className="service__title">Cross-border GCC transfer</h3>
              <p className="service__desc">Inventory of intra-GCC and outbound transfers. Bahrain PDPA adequate-list mapping. Kuwait Licensee safeguards. Qatar narrow-intervention monitoring. Single SCC architecture used where contracts span multiple regimes.</p>
            </div>

            <div className="service">
              <span className="service__no">W-07</span>
              <h3 className="service__title">Sensitive-data overlay</h3>
              <p className="service__desc">Qatar Special Nature pre-authorisation workflow. Bahrain Resolution 45/2022 prior-authorisation for sensitive processing. Kuwait sensitive-data within Licensee scope. Single sensitive-data classification, three regulatory pathways.</p>
            </div>

            <div className="service">
              <span className="service__no">W-08</span>
              <h3 className="service__title">DPO / Guardian function</h3>
              <p className="service__desc">DPO appointment under Qatar PDPPL, Data Protection Guardian under Bahrain PDPL (mandatory for finance per CBB March 2025), DPO under Kuwait DPPR for Licensees. Single named function carrying all three roles where structure permits.</p>
            </div>

            <div className="service">
              <span className="service__no">W-09</span>
              <h3 className="service__title">RoPA &amp; processing register</h3>
              <p className="service__desc">Records of processing aligned to the strictest applicable regime. Bahrain processing register notification to PDPA. Single integrated register with regime-tagging for each processing activity. Sub-processor inventory.</p>
            </div>

            <div className="service">
              <span className="service__no">W-10</span>
              <h3 className="service__title">Multi-regulator breach playbook</h3>
              <p className="service__desc">Kuwait 24-hour CITRA notification clock. Bahrain PDPA notification protocol. Qatar NCSA notification mechanism. Multi-regulator choreography for incidents touching more than one regime — alignment of factual narrative across notifications.</p>
            </div>

            <div className="service">
              <span className="service__no">W-11</span>
              <h3 className="service__title">Wider Gulf integration</h3>
              <p className="service__desc">Where the group also operates in KSA and / or UAE, integration with KSA PDPL and UAE Federal / DIFC / ADGM programs. The wider Gulf privacy posture is rarely about any one regime in isolation — typically a 4 — 6 jurisdiction overlay.</p>
            </div>

          </div>
        </div>
      </section>

      {/* Engagement routing */}
      <section className="section section--alt" style={{ background: "rgba(239,230,248,0.4)" }}>
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">08 — How this is delivered</span>
              <h2 className="display h2 sec-head__title mt-m">Three engagement <em>shapes</em>.</h2>
            </div>
            <div className="sec-head__intro">
              <p>GCC multi-jurisdictional work is delivered through one of three engagement shapes — depending on whether the program needs building across multiple frameworks, operating once in place, or specialist input on a defined cross-jurisdictional question. Multi-country exposure typically pulls toward larger initial project engagements.</p>
            </div>
          </div>

          <div className="routing reveal">

            <Link href="/project-engagement" className="route">
              <span className="route__shape">Engagement shape · 01</span>
              <h3 className="route__title">As a project — multi-regime build</h3>
              <p className="route__desc">For groups operating across two or three GCC jurisdictions needing a unified privacy program. Jurisdictional mapping, regime-specific compliance build, multi-regulator breach playbook, integrated DPO function. Larger scope than single-jurisdiction work.</p>
              <div className="route__details">
                <div className="route__detail"><span>Typical duration</span><strong>14 — 18 weeks</strong></div>
                <div className="route__detail"><span>Fee band</span><strong>SAR 320k — 650k</strong></div>
                <div className="route__detail"><span>Output</span><strong>Multi-regime program + handoff</strong></div>
              </div>
              <div className="route__link">See Project Engagement <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg></div>
            </Link>

            <Link href="/dpo-as-a-service" className="route">
              <span className="route__shape">Engagement shape · 02</span>
              <h3 className="route__title">DPOaaS — for triggered DPO</h3>
              <p className="route__desc">For groups triggered into mandatory DPO appointment under any of the three regimes — Qatar PDPPL, Bahrain Data Protection Guardian (mandatory for finance), or Kuwait DPPR Licensees. Named function carried, multi-regulator-facing.</p>
              <div className="route__details">
                <div className="route__detail"><span>Commitment</span><strong>12-month retainer</strong></div>
                <div className="route__detail"><span>Fee model</span><strong>Monthly tier-based</strong></div>
                <div className="route__detail"><span>Coverage</span><strong>Multi-regulator-facing DPO</strong></div>
              </div>
              <div className="route__link">See DPOaaS <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg></div>
            </Link>

            <Link href="/advisory-retainer" className="route">
              <span className="route__shape">Engagement shape · 03</span>
              <h3 className="route__title">On call — GCC specialist</h3>
              <p className="route__desc">For groups with in-house privacy capability needing senior backup on GCC-specific cross-jurisdictional questions — Bahrain CBB directive interpretation, Qatar Special Nature pre-authorisation, Kuwait Licensee scope determination, multi-regulator breach choreography.</p>
              <div className="route__details">
                <div className="route__detail"><span>Commitment</span><strong>12-month, hour-banked</strong></div>
                <div className="route__detail"><span>Fee model</span><strong>SAR 65k — 220k / yr</strong></div>
                <div className="route__detail"><span>Coverage</span><strong>GCC specialist</strong></div>
              </div>
              <div className="route__link">See Advisory Retainer <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg></div>
            </Link>

          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">09 — Common questions</span>
              <h2 className="display h2 sec-head__title mt-m">Things people <em>ask</em> on first call.</h2>
            </div>
            <div className="sec-head__intro">
              <p>Common questions on the wider GCC privacy landscape — particularly from groups expanding from KSA / UAE into the smaller GCC states and from regional headquarters mapping their data flows across multiple regimes.</p>
            </div>
          </div>

          <div className="faq-list reveal">
            <div className="faq">
              <div className="faq__q">Can we use a single privacy program across all three?<span className="faq__sign">＋</span></div>
              <div className="faq__a">Yes — and we typically recommend it. The common ground across the three regimes is meaningful: lawful processing, transparency, purpose limitation, security, breach notification, data subject rights. A single program built to the strongest applicable obligation — usually Bahrain — typically satisfies Qatar and Kuwait baseline obligations with country-specific overlays for divergent points (Qatar Special Nature pre-authorisation, Bahrain Guardian appointment, Kuwait Licensee scope). The program model scales across the wider Gulf when KSA PDPL and UAE regimes are added.</div>
            </div>
            <div className="faq">
              <div className="faq__q">If we're not a Kuwait Licensee, are we exposed at all?<span className="faq__sign">＋</span></div>
              <div className="faq__a">Yes — but through different mechanisms. Outside the CITRA telecoms perimeter, primary exposure is via Kuwait's Cybercrime Law (unauthorised access, disclosure, identity misuse), the E-Commerce Law penal provisions (up to 3 years imprisonment for personal data disclosure without consent or court order), and general criminal law on confidentiality. Sectoral instruments (banking, healthcare) add overlay obligations in their respective domains. The DPPR being narrow doesn't mean the operational privacy posture is unimportant — it means the regulatory anchor is different from a comprehensive-law jurisdiction.</div>
            </div>
            <div className="faq">
              <div className="faq__q">What changed for Bahrain financial-sector entities in March 2025?<span className="faq__sign">＋</span></div>
              <div className="faq__a">The Central Bank of Bahrain issued a directive on 24 March 2025 making Data Protection Guardian appointment mandatory for all financial-sector entities qualifying as Data Controllers. Prior to this, Guardian appointment was optional under the PDPL unless the PDPA Board specifically mandated it for a category. The CBB directive applies to banks, insurance companies, financial intermediaries and other CBB licensees. Appointment must be notified to the PDPA within three working days. This materially raised the financial-sector compliance bar in Bahrain.</div>
            </div>
            <div className="faq">
              <div className="faq__q">What's the practical effect of Qatar's "Special Nature" regime?<span className="faq__sign">＋</span></div>
              <div className="faq__a">Special Nature data — health, children, religion, ethnicity, marital relations, criminal activities — requires permission from the Competent Department (now NCSA's Cyber Governance arm) before processing can begin. This is a pre-authorisation requirement, not just a higher consent threshold. Practically, organisations processing health, employee disciplinary records, religious affiliation data, or similar categories in Qatar need to incorporate the authorisation step into their onboarding workflow — it is a process gate, not a runtime check.</div>
            </div>
            <div className="faq">
              <div className="faq__q">How do we handle cross-border transfers across multiple GCC jurisdictions?<span className="faq__sign">＋</span></div>
              <div className="faq__a">Each regime has its own mechanism. Bahrain operates an adequate-list approach (Resolution 42/2022) and is the most prescriptive. Kuwait's DPPR requires Licensee safeguards plus alignment with the Cloud Computing Regulatory Framework. Qatar's PDPPL is less restrictive but allows the Competent Department to intervene where transfers violate the law or risk harm. For multi-jurisdictional groups, the practical approach is a unified contractual mechanism (typically SCCs aligned to the strictest applicable regime) plus jurisdiction-specific authorisation steps where required.</div>
            </div>
            <div className="faq">
              <div className="faq__q">Are there enforcement track records to draw on?<span className="faq__sign">＋</span></div>
              <div className="faq__a">Enforcement transparency is limited across all three jurisdictions — regulators do not generally publish case-level outcomes. Bahrain's PDPA has had the longest active enforcement period (since 2019) and is reportedly the most engaged. Qatar's NCSA-side enforcement is less publicly visible but operationally active. Kuwait's CITRA enforcement is public-facing only on telecoms-licensee matters. The absence of published case law should not be read as absence of enforcement — practitioners working in these markets describe active engagement, just with less public reporting than European regulators.</div>
            </div>
            <div className="faq">
              <div className="faq__q">Should we treat the three regimes as a single "GCC framework"?<span className="faq__sign">＋</span></div>
              <div className="faq__a">No. The three regimes share a common foundation but differ on substantive points that matter operationally — DPO triggers, sensitive-data handling, cross-border mechanisms, sectoral scope, penalty structures. Treating them as a single framework leads to gaps: building only to Qatar PDPPL misses Bahrain pre-authorisation; building only to Bahrain misses Kuwait Licensee scope determination. Build a single program that recognises three regimes — that is different from treating them as one.</div>
            </div>
            <div className="faq">
              <div className="faq__q">How does this fit with KSA PDPL and UAE PDPL exposure?<span className="faq__sign">＋</span></div>
              <div className="faq__a">For most regional groups, the wider Gulf privacy posture spans 4 — 6 jurisdictions: KSA PDPL, UAE Federal PDPL (and possibly DIFC and ADGM separately), plus some combination of Qatar, Bahrain, Kuwait. The integration approach is the same — single program, country-specific overlays. KSA and Bahrain typically anchor the strongest obligations; UAE DIFC adds the strongest enforcement risk via private right of action; Qatar adds the Special Nature pre-authorisation discipline. The full Gulf privacy program is a meaningful piece of work — typically a 14 — 20 week project engagement, with ongoing DPOaaS or advisory retainer to operate it.</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-band">
        <div className="container">
          <div className="cta-band__inner reveal">
            <h2 className="cta-band__title">The wider Gulf is rarely about <em>one</em> regime.</h2>
            <div>
              <p className="cta-band__intro">Most groups expanding across the GCC find themselves with privacy obligations in three to six jurisdictions simultaneously — each with different rulebooks, different regulators, different sensitivities. A 30-minute scoping call costs nothing — we will tell you honestly which regimes apply across your group, where the hardest exposures sit, and what the right shape of program looks like.</p>
              <Link href="/contact" className="btn btn--primary">Schedule a call <span className="btn__arrow"></span></Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
