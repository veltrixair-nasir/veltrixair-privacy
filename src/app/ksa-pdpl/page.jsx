"use client";

import Link from "next/link";
import { useEffect } from "react";
import "./styles.scss";

export default function KsaPdplPage() {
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
          <div className="page-intro__crumb">Regulation · Kingdom of Saudi Arabia · PDPL</div>
          <h1 className="page-intro__title display reveal">
            KSA PDPL — <em>fully enforceable,</em> still actively evolving.
          </h1>
          <p className="page-intro__lede reveal">
            The Kingdom of Saudi Arabia&apos;s Personal Data Protection Law was enacted by Royal Decree M/19 in September 2021, amended by Royal Decree M/148 in March 2023, and became fully enforceable on 14 September 2024. Since then, SDAIA has continued layering Implementing Regulations, Transfer Regulations, Standard Contractual Clauses and a growing library of operational guidelines. This page is the working brief for organisations operating in or into the Kingdom — the law as it stands, and the work it actually requires.
          </p>

          <div className="glance reveal">
            <div className="glance__item">
              <span className="glance__label">Original enactment</span>
              <span className="glance__value">16 Sep 2021<small>Royal Decree M/19</small></span>
            </div>
            <div className="glance__item">
              <span className="glance__label">Fully enforceable</span>
              <span className="glance__value">14 Sep 2024<small>End of grace period</small></span>
            </div>
            <div className="glance__item">
              <span className="glance__label">Maximum penalty</span>
              <span className="glance__value">SAR 5 million<small>Plus criminal liability for sensitive data</small></span>
            </div>
            <div className="glance__item">
              <span className="glance__label">Regulator</span>
              <span className="glance__value">SDAIA<small>NDMO under SDAIA umbrella</small></span>
            </div>
          </div>
        </div>
      </section>

      {/* Regulatory architecture */}
      <section className="section">
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">01 — Regulatory architecture</span>
              <h2 className="display h2 sec-head__title mt-m">
                A <em>layered</em> framework, built outwards.
              </h2>
            </div>
            <div className="sec-head__intro">
              <p>
                KSA&apos;s data protection regime is not a single instrument — it is a stack. The PDPL sits at the centre, with the Implementing Regulations giving operational detail, the Transfer Regulations governing the cross-border layer, the SCCs providing the contractual mechanism, and a growing portfolio of SDAIA guidelines clarifying specific operational areas. A defensible compliance posture has to address all five layers, not just the headline law.
              </p>
            </div>
          </div>

          <div className="arch-stack reveal">
            <div className="arch-row arch-row--primary">
              <div className="arch-row__label">
                <span className="arch-row__type">Layer 01 · Primary law</span>
                <span className="arch-row__name">Personal Data Protection Law</span>
              </div>
              <div>
                <p className="arch-row__desc">
                  The foundational statute. Defines personal data, controllers, processors, data subject rights, sensitive data, lawful processing bases, breach notification, cross-border restrictions and the penalty regime. The reference point for everything else.
                </p>
              </div>
              <div className="arch-row__meta">
                Royal Decree M/19<br />
                16 Sep 2021<br />
                Amended by M/148, Mar 2023
              </div>
            </div>

            <div className="arch-row">
              <div className="arch-row__label">
                <span className="arch-row__type">Layer 02 · Implementing Regulations</span>
                <span className="arch-row__name">Implementing Regulations to the PDPL</span>
              </div>
              <div>
                <p className="arch-row__desc">
                  Operational regulations issued by SDAIA. Flesh out DSR mechanics (30-day response, extension rules), DPO appointment circumstances, DPIA triggers, RoPA contents, breach notification protocol, consent specifics, sensitive-data handling.
                </p>
              </div>
              <div className="arch-row__meta">
                Published 7 Sep 2023<br />
                In force 14 Sep 2023
              </div>
            </div>

            <div className="arch-row">
              <div className="arch-row__label">
                <span className="arch-row__type">Layer 03 · Transfer Regulations</span>
                <span className="arch-row__name">Personal Data Transfer Outside the Kingdom</span>
              </div>
              <div>
                <p className="arch-row__desc">
                  Standalone regulation governing cross-border transfers under Article 29. Adequacy-style country assessments, conditions for permitted transfer, risk-assessment requirements for sensitive-data and continuous transfers. Significantly amended September 2024.
                </p>
              </div>
              <div className="arch-row__meta">
                Original Sep 2023<br />
                Amended 1 Sep 2024
              </div>
            </div>

            <div className="arch-row">
              <div className="arch-row__label">
                <span className="arch-row__type">Layer 04 · Contractual mechanism</span>
                <span className="arch-row__name">Standard Contractual Clauses (SCCs)</span>
              </div>
              <div>
                <p className="arch-row__desc">
                  SDAIA-issued template clauses for use in transfers to non-adequate jurisdictions. Modelled on the EU SCC architecture but adapted for the KSA regime — controller-to-controller and controller-to-processor versions.
                </p>
              </div>
              <div className="arch-row__meta">
                Issued by SDAIA<br />
                September 2024
              </div>
            </div>

            <div className="arch-row">
              <div className="arch-row__label">
                <span className="arch-row__type">Layer 05 · SDAIA guidelines</span>
                <span className="arch-row__name">Operational guidance library</span>
              </div>
              <div>
                <p className="arch-row__desc">
                  Growing portfolio of operational guidance — DPO appointment rules, privacy policy guidelines, anonymisation &amp; pseudonymisation, data destruction, data disclosure cases, self-assessment framework. Non-binding in form, but the practical baseline SDAIA expects on inspection.
                </p>
              </div>
              <div className="arch-row__meta">
                Published progressively<br />
                2023 — present
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Applicability */}
      <section className="section section--alt" style={{ background: "rgba(239,230,248,0.4)" }}>
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">02 — Applicability</span>
              <h2 className="display h2 sec-head__title mt-m">
                Who the PDPL <em>covers</em>.
              </h2>
            </div>
            <div className="sec-head__intro">
              <p>
                The PDPL applies to any processing of personal data within the Kingdom and reaches outside the Kingdom where the processing relates to data subjects in KSA. The regime distinguishes Data Controllers (primary obligation-bearers) and Data Processors, with extra-territorial application similar in shape to GDPR Article 3 — and notably extends to deceased individuals&apos; data where it could identify the deceased or a family member.
              </p>
            </div>
          </div>

          <div className="applic-grid reveal">
            <div className="applic applic--in">
              <div className="applic__head">
                <span className="applic__role">Data Controller</span>
                <span className="applic__chip">In scope</span>
              </div>
              <p className="applic__desc">
                Any natural or legal person who, alone or jointly, determines the purpose and means of processing personal data. Carries the substantive compliance load — registration with SDAIA, DPO appointment where triggered, DSR response, breach notification, security obligations, cross-border governance.
              </p>
              <span className="applic__cite">PDPL Article 1 · Article 31 obligations</span>
            </div>

            <div className="applic applic--in">
              <div className="applic__head">
                <span className="applic__role">Data Processor</span>
                <span className="applic__chip">In scope</span>
              </div>
              <p className="applic__desc">
                Any party processing personal data on behalf of a Data Controller. Bound by the controller&apos;s documented instructions and by direct security obligations under the IR. Subject to liability where processing exceeds the scope of instructions.
              </p>
              <span className="applic__cite">IR Article 6 · Controller-Processor relationship</span>
            </div>

            <div className="applic applic--out">
              <div className="applic__head">
                <span className="applic__role">Foreign Controller</span>
                <span className="applic__chip applic__chip--out">Extra-territorial</span>
              </div>
              <p className="applic__desc">
                Foreign entities processing personal data of individuals in KSA — typically where they offer goods or services to those individuals, or monitor their behaviour. Scope mirrors GDPR Article 3(2) but is read against KSA-resident-individual focus rather than data-subject-in-Union.
              </p>
              <span className="applic__cite">PDPL Article 2 · Extra-territorial reach</span>
            </div>

            <div className="applic applic--out">
              <div className="applic__head">
                <span className="applic__role">Deceased data subjects</span>
                <span className="applic__chip applic__chip--out">Notable scope</span>
              </div>
              <p className="applic__desc">
                Distinctively, the PDPL extends to data of deceased individuals where that data could lead to identifying the deceased or one of their family members. Practitioners with HR data, healthcare records or financial-services legacy data should verify retention and processing posture against this extended scope.
              </p>
              <span className="applic__cite">PDPL Article 2 · Distinctive scope</span>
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
              <h2 className="display h2 sec-head__title mt-m">
                Six obligation areas every <em>Data Controller</em> carries.
              </h2>
            </div>
            <div className="sec-head__intro">
              <p>
                The compliance load distills to six core obligation areas. Each is defined at PDPL level and operationalised in the Implementing Regulations. The list below maps obligations to article and IR references — the working reference points for any DPO operating in the KSA regime.
              </p>
            </div>
          </div>

          <div className="services-grid reveal">
            <div className="service">
              <span className="service__no">O-01</span>
              <h3 className="service__title">Lawful processing &amp; consent</h3>
              <p className="service__desc">
                Processing must rest on consent, contract performance, legitimate interest (narrowly defined), legal obligation or other defined basis. Consent must be explicit, specific, freely given, with documented withdrawal mechanism. No reliance on pre-ticked boxes or implied consent.
              </p>
              <ul className="service__list">
                <li>Multiple legal bases (Articles 5, 6)</li>
                <li>Explicit consent for sensitive data</li>
                <li>Documented consent &amp; withdrawal record</li>
              </ul>
            </div>

            <div className="service">
              <span className="service__no">O-02</span>
              <h3 className="service__title">Privacy policy &amp; notice</h3>
              <p className="service__desc">
                Concise, accessible privacy policy covering purpose, legal basis, data categories, retention, recipients, transfer destinations and DPO contact. Recent SDAIA guidance directs Arabic-language availability — practitioners should treat bilingual notice as the working baseline.
              </p>
              <ul className="service__list">
                <li>SDAIA Privacy Policy Guidelines</li>
                <li>Arabic-language requirement (post-2025 amendments)</li>
                <li>Plain-language obligation</li>
              </ul>
            </div>

            <div className="service">
              <span className="service__no">O-03</span>
              <h3 className="service__title">Data Subject Rights</h3>
              <p className="service__desc">
                Rights to be informed, access, copy, correction, completion, destruction and consent withdrawal. 30-day response window — extendable by an additional 30 days in defined circumstances. Operational mechanism must be accessible via channels the data subject can actually use.
              </p>
              <ul className="service__list">
                <li>PDPL Article 4 rights</li>
                <li>30-day response (IR Art. 3)</li>
                <li>Channel accessibility obligation</li>
              </ul>
            </div>

            <div className="service">
              <span className="service__no">O-04</span>
              <h3 className="service__title">Cross-border transfer</h3>
              <p className="service__desc">
                Restricted under Article 29. Transfer permitted to adequate jurisdictions or under approved safeguards — SCCs, BCRs, certificates of accreditation. Risk assessment required for sensitive-data transfers and continuous or widespread transfers under appropriate-safeguard mechanism.
              </p>
              <ul className="service__list">
                <li>PDPL Article 29 baseline</li>
                <li>2024 Transfer Regulations</li>
                <li>SDAIA SCCs available</li>
              </ul>
            </div>

            <div className="service">
              <span className="service__no">O-05</span>
              <h3 className="service__title">Security &amp; safeguards</h3>
              <p className="service__desc">
                Organisational, administrative and technical safeguards proportional to risk — encryption, anonymisation/pseudonymisation, access controls, access logs, intrusion detection, secure transmission. SDAIA&apos;s anonymisation and pseudonymisation guidelines define the baseline.
              </p>
              <ul className="service__list">
                <li>PDPL Article 19 safeguards</li>
                <li>SDAIA Anonymisation Guidelines</li>
                <li>Risk-proportionate controls</li>
              </ul>
            </div>

            <div className="service">
              <span className="service__no">O-06</span>
              <h3 className="service__title">Breach notification</h3>
              <p className="service__desc">
                Notification to SDAIA within 72 hours of becoming aware. Affected individuals to be notified promptly where the breach poses serious risk. Notification via the National Data Governance Platform, in the SDAIA-prescribed format.
              </p>
              <ul className="service__list">
                <li>72-hour SDAIA notification</li>
                <li>Individual notification on harm</li>
                <li>NDGP submission channel</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* DPO appointment regime callout */}
      <section className="section">
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">04 — DPO appointment regime</span>
              <h2 className="display h2 sec-head__title mt-m">
                Three triggers. <em>One</em> appointment.
              </h2>
            </div>
            <div className="sec-head__intro">
              <p>
                Unlike GDPR&apos;s three-trigger DPO regime, KSA PDPL has its own — set out in the Rules for Appointing a Data Protection Officer. Any one of three circumstances triggers the appointment obligation. Once triggered, the DPO must meet specific qualification standards, can be employee or external contractor, and must be registered on the National Data Governance Platform.
              </p>
            </div>
          </div>

          <div className="dpo-call reveal">
            <div className="dpo-call__lead">
              <span className="dpo-call__badge">SDAIA Rules for Appointing DPO</span>
              <h3 className="dpo-call__title">
                Three <em>trigger</em> circumstances.
              </h3>
              <p className="dpo-call__intro">
                If any one applies, DPO appointment is mandatory. The DPO can be in-house or contracted externally, and details must be registered on the National Data Governance Platform alongside the controller registration.
              </p>
            </div>
            <div className="dpo-call__obs">
              <div className="dpo-ob">
                <span className="dpo-ob__num">Trigger · 01</span>
                <h4 className="dpo-ob__title">Public entity at scale</h4>
                <p className="dpo-ob__desc">Controller is a public entity providing large-scale services involving personal data processing.</p>
              </div>
              <div className="dpo-ob">
                <span className="dpo-ob__num">Trigger · 02</span>
                <h4 className="dpo-ob__title">Regular &amp; systematic monitoring</h4>
                <p className="dpo-ob__desc">Core activities of the controller involve regular and systematic monitoring of data subjects on a large scale.</p>
              </div>
              <div className="dpo-ob">
                <span className="dpo-ob__num">Trigger · 03</span>
                <h4 className="dpo-ob__title">Sensitive personal data</h4>
                <p className="dpo-ob__desc">Core activities involve processing sensitive personal data — religious, ethnic, criminal, health, biometric, financial.</p>
              </div>
              <div className="dpo-ob">
                <span className="dpo-ob__num">DPO · 04</span>
                <h4 className="dpo-ob__title">Qualification standards</h4>
                <p className="dpo-ob__desc">Appropriate academic qualifications, demonstrable experience in data protection, knowledge of risk management, no convictions for dishonesty or breach of trust.</p>
              </div>
              <div className="dpo-ob">
                <span className="dpo-ob__num">DPO · 05</span>
                <h4 className="dpo-ob__title">Engagement model</h4>
                <p className="dpo-ob__desc">Employee or external contractor — both permitted. The regime does not require the DPO to be a full-time hire.</p>
              </div>
              <div className="dpo-ob">
                <span className="dpo-ob__num">DPO · 06</span>
                <h4 className="dpo-ob__title">NDGP registration</h4>
                <p className="dpo-ob__desc">DPO details registered on the National Data Governance Platform alongside the controller registration. Five-year certificate validity.</p>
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
              <h2 className="display h2 sec-head__title mt-m">
                Civil and <em>criminal</em> exposure.
              </h2>
            </div>
            <div className="sec-head__intro">
              <p>
                The PDPL&apos;s penalty regime is distinctive — it carries both civil monetary penalties imposed by SDAIA and a criminal penalty track for sensitive-data violations. The maximum monetary exposure is SAR 5 million per violation, with repeat-offence doubling. Sensitive-data disclosure with intent to harm or for personal gain triggers imprisonment exposure on top of fines. SDAIA can also order suspension of processing activities.
              </p>
            </div>
          </div>

          <div className="reveal">
            <table className="penalty-table">
              <thead>
                <tr>
                  <th>Penalty</th>
                  <th>Triggering violation</th>
                  <th>Practical scope</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td data-label="Penalty">
                    <span className="penalty-amt">SAR 3 million<small>+ up to 2 years prison</small></span>
                    <span className="penalty-tag penalty-tag--criminal">Criminal</span>
                  </td>
                  <td data-label="Triggering violation">
                    Disclosing or publishing sensitive personal data in violation of the PDPL — with intent to harm the data subject or for personal gain.
                  </td>
                  <td data-label="Practical scope">
                    The most serious exposure. Targets intentional misuse of religious, ethnic, criminal, health, biometric or financial data. Imprisonment up to two years on top of the fine. Court may double the fine for repeat offences.{" "}
                    <span className="penalty-cite">PDPL Article 35</span>
                  </td>
                </tr>
                <tr>
                  <td data-label="Penalty">
                    <span className="penalty-amt">SAR 5 million<small>Or 2% of annual revenue</small></span>
                    <span className="penalty-tag penalty-tag--top">Top tier</span>
                  </td>
                  <td data-label="Triggering violation">
                    General violation of the PDPL or its Implementing Regulations by any natural or legal person.
                  </td>
                  <td data-label="Practical scope">
                    The headline civil penalty. Some commentary indicates SDAIA can apply 2% of annual revenue where higher than SAR 5 million — practitioners should treat the higher of the two as the working ceiling. Repeat offences may double.{" "}
                    <span className="penalty-cite">PDPL Article 36 · IR detail</span>
                  </td>
                </tr>
                <tr>
                  <td data-label="Penalty">
                    <span className="penalty-amt">Warning<small>+ corrective action</small></span>
                    <span className="penalty-tag penalty-tag--mid">Lighter touch</span>
                  </td>
                  <td data-label="Triggering violation">
                    Less severe violations where SDAIA judges a warning sufficient to obtain compliance.
                  </td>
                  <td data-label="Practical scope">
                    SDAIA retains discretion to issue warnings instead of fines for less serious or first-time procedural breaches — typically with documented corrective-action timeline. Failure to remediate elevates to fine track.{" "}
                    <span className="penalty-cite">SDAIA enforcement discretion</span>
                  </td>
                </tr>
                <tr>
                  <td data-label="Penalty">
                    <span className="penalty-amt">Activity suspension<small>Temporary or permanent</small></span>
                    <span className="penalty-tag penalty-tag--low">Operational</span>
                  </td>
                  <td data-label="Triggering violation">
                    Material non-compliance where continued processing poses ongoing risk to data subjects.
                  </td>
                  <td data-label="Practical scope">
                    SDAIA has the power to order suspension of data processing activities — temporary or permanent, depending on severity. The operational impact often exceeds the monetary penalty for businesses whose primary activity is data-intensive.{" "}
                    <span className="penalty-cite">SDAIA enforcement powers</span>
                  </td>
                </tr>
              </tbody>
            </table>

            <p style={{ marginTop: 24, fontSize: "13.5px", lineHeight: 1.6, color: "var(--ink-soft)", maxWidth: "80ch" }}>
              <strong style={{ fontFamily: "var(--font-display)", fontWeight: 500, color: "var(--ink)" }}>
                Aggravating factors increase the penalty within the ceiling.
              </strong>{" "}
              SDAIA considers nature, gravity and duration of the violation, type of personal data affected, intent or negligence, mitigating action and cooperation during inquiry. The criminal track for sensitive-data violations is a separate enforcement path through the courts — practitioners with healthcare, financial-services or biometric-data exposure should treat this as a board-level risk item.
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
                The PDPL, <em>article by article</em>.
              </h2>
            </div>
            <div className="sec-head__intro">
              <p>
                Practitioner-grade reference for the PDPL&apos;s structure. Useful for orienting where a specific obligation, right or remedy lives — and for cross-referencing against the Implementing Regulations and Transfer Regulations during diligence work or audit response.
              </p>
            </div>
          </div>

          <div className="nav-grid reveal">
            <div className="nav-cell">
              <span className="nav-cell__chap">Chapter I</span>
              <h4 className="nav-cell__title">Definitions &amp; scope</h4>
              <span className="nav-cell__sec">Articles 1 — 3</span>
              <p className="nav-cell__desc">Definitions, applicability, extra-territorial reach, deceased-data scope.</p>
            </div>
            <div className="nav-cell">
              <span className="nav-cell__chap">Chapter II</span>
              <h4 className="nav-cell__title">Rights of the Data Subject</h4>
              <span className="nav-cell__sec">Article 4</span>
              <p className="nav-cell__desc">Rights to information, access, copy, correction, completion, destruction and consent withdrawal.</p>
            </div>
            <div className="nav-cell">
              <span className="nav-cell__chap">Chapter III</span>
              <h4 className="nav-cell__title">Lawful processing</h4>
              <span className="nav-cell__sec">Articles 5 — 18</span>
              <p className="nav-cell__desc">Legal bases, consent, sensitive data handling, data minimisation, accuracy, retention.</p>
            </div>
            <div className="nav-cell">
              <span className="nav-cell__chap">Chapter IV</span>
              <h4 className="nav-cell__title">Security &amp; breach</h4>
              <span className="nav-cell__sec">Articles 19 — 24</span>
              <p className="nav-cell__desc">Security safeguards, RoPA, DPIA triggers, breach notification, NDGP registration.</p>
            </div>
            <div className="nav-cell">
              <span className="nav-cell__chap">Chapter V</span>
              <h4 className="nav-cell__title">Marketing &amp; disclosure</h4>
              <span className="nav-cell__sec">Articles 25 — 28</span>
              <p className="nav-cell__desc">Direct-marketing rules, consent for advertising, opt-out mechanism, disclosure conditions.</p>
            </div>
            <div className="nav-cell">
              <span className="nav-cell__chap">Chapter VI</span>
              <h4 className="nav-cell__title">Cross-border transfer</h4>
              <span className="nav-cell__sec">Article 29</span>
              <p className="nav-cell__desc">Restricted-by-default; permitted via adequacy, safeguards (BCRs, SCCs) or specific exceptions.</p>
            </div>
            <div className="nav-cell">
              <span className="nav-cell__chap">Chapter VII</span>
              <h4 className="nav-cell__title">Controllers, processors, DPO</h4>
              <span className="nav-cell__sec">Articles 30 — 33</span>
              <p className="nav-cell__desc">Controller obligations, processor obligations, DPO appointment and qualifications.</p>
            </div>
            <div className="nav-cell">
              <span className="nav-cell__chap">Chapter VIII</span>
              <h4 className="nav-cell__title">Penalties &amp; enforcement</h4>
              <span className="nav-cell__sec">Articles 34 — 41</span>
              <p className="nav-cell__desc">Civil penalties, criminal penalties for sensitive data, enforcement powers, complaint procedures.</p>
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
                Eleven workstreams PDPL <em>actually triggers</em>.
              </h2>
            </div>
            <div className="sec-head__intro">
              <p>
                What an organisation operating in or into KSA actually has to do to be defensibly PDPL-compliant. Each workstream below maps to an obligation area or an SDAIA expectation. The list is the practical picture; the engagement options at the bottom of the page show how this work gets delivered.
              </p>
            </div>
          </div>

          <div className="services-grid reveal">
            <div className="service">
              <span className="service__no">W-01</span>
              <h3 className="service__title">PDPL readiness assessment</h3>
              <p className="service__desc">
                Diagnostic against the PDPL, IR, Transfer Regulations and SDAIA guidelines. Gap report against current state, prioritised remediation map, board-ready findings register. The starting point.
              </p>
            </div>
            <div className="service">
              <span className="service__no">W-02</span>
              <h3 className="service__title">NDGP registration</h3>
              <p className="service__desc">
                Controller registration on the National Data Governance Platform — required for public entities, sensitive-data processors, primary-activity data processors, and processing extending beyond personal/family use. Five-year certificate.
              </p>
            </div>
            <div className="service">
              <span className="service__no">W-03</span>
              <h3 className="service__title">DPO appointment &amp; registration</h3>
              <p className="service__desc">
                Trigger assessment against the three SDAIA criteria. DPO recruitment, qualification verification, NDGP registration. For organisations using fractional DPO via DPOaaS — full integration with internal governance.
              </p>
            </div>
            <div className="service">
              <span className="service__no">W-04</span>
              <h3 className="service__title">Privacy notice library</h3>
              <p className="service__desc">
                Plain-language privacy policies, mapped to processing purposes — bilingual Arabic-English in line with SDAIA expectations. Versioned, accessible, and traceable to consent collection events.
              </p>
            </div>
            <div className="service">
              <span className="service__no">W-05</span>
              <h3 className="service__title">Consent architecture</h3>
              <p className="service__desc">
                Consent flow design meeting the explicit-affirmative-action standard. Granular consent capture for purposes, withdrawal-symmetry, sensitive-data explicit consent. Consent register infrastructure with audit trail.
              </p>
            </div>
            <div className="service">
              <span className="service__no">W-06</span>
              <h3 className="service__title">DSR machinery</h3>
              <p className="service__desc">
                Operational mechanism to receive, process and respond within the 30-day window (with documented extension where applicable). Workflow ownership, response templates, escalation path to SDAIA.
              </p>
            </div>
            <div className="service">
              <span className="service__no">W-07</span>
              <h3 className="service__title">RoPA &amp; data inventory</h3>
              <p className="service__desc">
                Records of Processing Activities mapped to PDPL categories. Sensitive-data flagging, processor-relationship documentation, retention schedules, cross-border flow visibility.
              </p>
            </div>
            <div className="service">
              <span className="service__no">W-08</span>
              <h3 className="service__title">DPIA library</h3>
              <p className="service__desc">
                DPIA methodology aligned to IR triggers — sensitive data, large-scale automated processing, new technologies, automated decision-making, vulnerable groups. DPIA library with sign-off governance.
              </p>
            </div>
            <div className="service">
              <span className="service__no">W-09</span>
              <h3 className="service__title">Cross-border transfer mechanism</h3>
              <p className="service__desc">
                Inventory of cross-border flows. Adequacy assessment per destination. SDAIA SCC implementation for non-adequate jurisdictions. Risk assessments for sensitive-data transfers and continuous-flow arrangements.
              </p>
            </div>
            <div className="service">
              <span className="service__no">W-10</span>
              <h3 className="service__title">Security control map</h3>
              <p className="service__desc">
                Organisational, administrative and technical safeguards mapped to risk profile. Anonymisation/pseudonymisation per SDAIA guidelines. Access controls, encryption, audit logging, retention management.
              </p>
            </div>
            <div className="service">
              <span className="service__no">W-11</span>
              <h3 className="service__title">Breach response playbook</h3>
              <p className="service__desc">
                72-hour SDAIA notification protocol via NDGP. Severity rating, individual notification scoping, regulator-facing drafting templates, post-incident lessons-learned. Coordinated with broader incident response.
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
                PDPL work is delivered through one of three engagement shapes — depending on whether the program needs building, operating or specialist input. The right shape depends on whether your organisation has a triggered DPO appointment, the maturity of existing privacy capability, and the timeline pressure from board, audit or regulator.
              </p>
            </div>
          </div>

          <div className="routing reveal">
            <Link href="/project-engagement" className="route">
              <span className="route__shape">Engagement shape · 01</span>
              <h3 className="route__title">As a project — build the program</h3>
              <p className="route__desc">
                For organisations needing the PDPL program built from zero — readiness assessment, NDGP registration, DPO appointment, privacy notices, consent architecture, DSR machinery, breach playbook. Finite scope, fixed-fee, milestone-billed against an SOW.
              </p>
              <div className="route__details">
                <div className="route__detail"><span>Typical duration</span><strong>10 — 14 weeks</strong></div>
                <div className="route__detail"><span>Fee band</span><strong>SAR 200k — 450k</strong></div>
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
              <h3 className="route__title">DPOaaS — for triggered DPO obligations</h3>
              <p className="route__desc">
                For organisations triggered into mandatory DPO appointment under the SDAIA Rules — public entity, regular monitoring or sensitive-data processing — without justifying a full-time hire. Named DPO carried, SDAIA-registered, regulator-facing.
              </p>
              <div className="route__details">
                <div className="route__detail"><span>Commitment</span><strong>12-month retainer</strong></div>
                <div className="route__detail"><span>Fee model</span><strong>Monthly tier-based</strong></div>
                <div className="route__detail"><span>Coverage</span><strong>Full SDAIA-facing DPO</strong></div>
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
              <h3 className="route__title">On call — specialist input</h3>
              <p className="route__desc">
                For organisations with an in-house privacy function who need senior backup on harder PDPL questions — cross-border DTA work, sensitive-data DPIA peer review, novel sectoral overlay, regulator escalation. Block-hour retainer.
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
                Common questions on PDPL — particularly from organisations that completed first-pass compliance during the 2023 — 2024 grace period and are now confronting the reality of inspection-readiness, ongoing SDAIA guidance and the 2024 transfer-mechanism layer.
              </p>
            </div>
          </div>

          <div className="faq-list reveal">
            <div className="faq">
              <div className="faq__q">
                Are we required to register on the NDGP?<span className="faq__sign">＋</span>
              </div>
              <div className="faq__a">
                Registration is required for several controller categories: public entities, controllers whose primary activity involves processing personal data, controllers processing sensitive personal data, and individuals processing personal data beyond personal or family use. Registration is online, free, and the certificate is valid for five years — SDAIA notifies 30 days before expiry. Most enterprises operating in KSA fall within at least one category and should treat registration as default.
              </div>
            </div>
            <div className="faq">
              <div className="faq__q">
                Do we need to appoint a DPO?<span className="faq__sign">＋</span>
              </div>
              <div className="faq__a">
                Mandatory if any one of three triggers applies: public entity providing large-scale personal-data processing services, core activities involving regular and systematic monitoring of data subjects on a large scale, or core activities involving processing of sensitive personal data. The DPO can be in-house or external — DPOaaS arrangements are explicitly contemplated and registered on the NDGP alongside the controller. Even where not legally triggered, SDAIA strongly recommends assigning internal compliance ownership.
              </div>
            </div>
            <div className="faq">
              <div className="faq__q">
                What counts as sensitive personal data?<span className="faq__sign">＋</span>
              </div>
              <div className="faq__a">
                Sensitive data is treated more strictly than ordinary personal data — explicit consent is required, processing for marketing is prohibited, and the criminal-penalty track in Article 35 attaches to intentional misuse. Sensitive categories include personal data revealing racial or ethnic origin, religious or philosophical beliefs, criminal records, security-related data, biometric or genetic data, health data and financial data. The boundary on financial data is broader than under GDPR — practitioners with fintech or banking exposure should treat all customer financial data as sensitive.
              </div>
            </div>
            <div className="faq">
              <div className="faq__q">
                How does cross-border transfer work in practice?<span className="faq__sign">＋</span>
              </div>
              <div className="faq__a">
                Article 29 restricts cross-border transfer by default. The 2024 Transfer Regulations reorganised the regime: SDAIA assesses jurisdictions for adequacy; transfers to adequate jurisdictions can proceed under standard conditions; transfers to non-adequate jurisdictions require an approved safeguard such as the SDAIA-issued SCCs, BCRs, or certificates of accreditation. For sensitive-data transfers and continuous or widespread transfers under safeguards, a documented risk assessment is required. The practical mechanism for most KSA-to-non-adequate transfers is the SDAIA SCC.
              </div>
            </div>
            <div className="faq">
              <div className="faq__q">
                What&apos;s the breach notification timeline?<span className="faq__sign">＋</span>
              </div>
              <div className="faq__a">
                Notification to SDAIA within 72 hours of becoming aware of a personal data breach — submitted via the National Data Governance Platform in the SDAIA-prescribed format. Affected individuals must be notified promptly where the breach poses serious risk to them, with details on the nature of the breach and contact information for the DPO. The notification clock and threshold are aligned with GDPR Article 33 in shape, but the submission portal and template are KSA-specific.
              </div>
            </div>
            <div className="faq">
              <div className="faq__q">
                What&apos;s the response timeline for Data Subject Requests?<span className="faq__sign">＋</span>
              </div>
              <div className="faq__a">
                The Implementing Regulations set a 30-day response window from receipt. The window is extendable by an additional 30 days in defined circumstances — for example, where the controller receives multiple requests from the same data subject or where the request is particularly complex. Documentation of the extension and notification to the data subject is required. Channels for receiving requests must be reasonably accessible to the data subject.
              </div>
            </div>
            <div className="faq">
              <div className="faq__q">
                Does the law apply to us if we&apos;re outside KSA?<span className="faq__sign">＋</span>
              </div>
              <div className="faq__a">
                Yes, where the processing relates to data subjects located in the Kingdom — typically through offering goods or services to those individuals, or monitoring their behaviour. The extra-territorial provision is in Article 2 of the PDPL and mirrors GDPR Article 3(2) in structure. Foreign controllers triggered into PDPL applicability typically need to appoint a representative in the Kingdom; the practical mechanism for this is set out in the Implementing Regulations.
              </div>
            </div>
            <div className="faq">
              <div className="faq__q">
                How does SDAIA actually inspect?<span className="faq__sign">＋</span>
              </div>
              <div className="faq__a">
                SDAIA&apos;s enforcement is now active — the inspection cadence has been steadily building since enforcement commenced in September 2024. Inspections typically begin with a written information request via the NDGP, followed by document review and, in material cases, on-site visits. SDAIA guidance — particularly the Self-Assessment Guideline — sets out the working baseline of what good documentation looks like. Practitioners should treat the Self-Assessment Guideline as the de facto inspection prep checklist.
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
              First-pass compliance is no longer <em>good enough</em>.
            </h2>
            <div>
              <p className="cta-band__intro">
                Most organisations completed a basic compliance pass during the 2023 — 2024 grace period. The work for 2026 — 2027 is harder: ongoing inspection readiness, the 2024 transfer-mechanism layer, the maturing SDAIA guidance, and the operational discipline that survives audit. A 30-minute scoping call costs nothing — we will tell you honestly where you sit and what the right next step looks like.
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
