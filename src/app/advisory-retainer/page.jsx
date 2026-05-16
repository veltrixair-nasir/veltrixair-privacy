"use client";

import Link from "next/link";
import { useEffect } from "react";
import "./styles.scss";

export default function AdvisoryRetainerPage() {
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
    const form = document.querySelector("#advisoryForm");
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

      <section className="page-intro">
        <div className="container">
          <div className="page-intro__crumb">Engagement · Standing Advisory Retainer</div>
          <h1 className="page-intro__title display reveal">Senior privacy <em>backstop</em> for your in-house DPO.</h1>
          <p className="page-intro__lede reveal">A block-hour retainer for organisations that already have a DPO function in place — but need senior cover for second-opinion review, escalation, regulatory horizon-scanning and the complex cases that arrive without warning. Your DPO stays the DPO. We are the senior bench they can call.</p>

          <div className="intake-summary reveal" style={{ marginTop: 48 }}>
            <div className="intake-summary__item">
              <h5>Commitment</h5>
              <p>12-month retainer<br />Block hours, drawn on demand</p>
            </div>
            <div className="intake-summary__item">
              <h5>Billing</h5>
              <p>Annual retainer fee<br />Quarterly hour-bank statement</p>
            </div>
            <div className="intake-summary__item">
              <h5>Response</h5>
              <p>Same working day for routine<br />Same-week SLA for substantive</p>
            </div>
          </div>
        </div>
      </section>


      <section className="section" style={{ paddingBottom: 0 }}>
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">Read this first</span>
              <h2 className="display h3 sec-head__title mt-m">This is <em>not</em> DPO-as-a-Service.</h2>
            </div>
            <div className="sec-head__intro">
              <p>The two engagements are often confused on first call — they sit at different points on the spectrum and the right answer depends on whether you have a DPO function or you need one.</p>
            </div>
          </div>

          <div className="distinction reveal">
            <div className="distinction__col">
              <span className="distinction__label">DPO-as-a-Service</span>
              <h4 className="distinction__name">We <em style={{ fontStyle: "italic", color: "var(--violet)" }}>are</em> your DPO</h4>
              <p className="distinction__desc">Named on regulatory filings. Carries the role and the regulator-facing accountability. Monthly retainer with tiered intensity. For organisations without an in-house DPO function. <Link href="/dpo-as-a-service" style={{ color: "var(--violet)", textDecoration: "underline" }}>See DPOaaS →</Link></p>
            </div>
            <div className="distinction__divider">or</div>
            <div className="distinction__col distinction__col--this">
              <span className="distinction__label" style={{ color: "var(--regal)" }}>Standing Advisory Retainer</span>
              <h4 className="distinction__name">We <em style={{ fontStyle: "italic", color: "var(--violet)" }}>support</em> your DPO</h4>
              <p className="distinction__desc">Your DPO stays the DPO. We are the senior backstop — second opinion, escalation cover, horizon-scanning, complex case input. Block-hour billing, drawn down as needed across the year. Never named externally.</p>
            </div>
          </div>
        </div>
      </section>


      <section className="section">
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">01 — What the retainer is for</span>
              <h2 className="display h2 sec-head__title mt-m">Six common <em>draws</em> on the hour bank.</h2>
            </div>
            <div className="sec-head__intro">
              <p>The retainer is not a generic "ask us anything" pool. It is built around six well-defined uses where senior privacy depth is genuinely valuable — and where DPOaaS or a project engagement would be an over-commitment for the work involved.</p>
            </div>
          </div>

          <div className="services-grid reveal">
            <div className="service">
              <span className="service__no">U-01</span>
              <h3 className="service__title">Second-opinion review</h3>
              <p className="service__desc">Peer review of your DPO's substantive work — DPIAs, transfer assessments, privacy notices, breach decisions. A senior practitioner reads it cold and tells you honestly whether it would survive a regulator's review.</p>
              <ul className="service__list">
                <li>DPIA peer review &amp; sign-off backstop</li>
                <li>Privacy notice &amp; consent flow review</li>
                <li>Breach assessment validation</li>
              </ul>
            </div>
            <div className="service">
              <span className="service__no">U-02</span>
              <h3 className="service__title">Regulatory horizon scanning</h3>
              <p className="service__desc">Quarterly briefing on what is changing in the regulators that matter to you — KSA PDPL guidance, India DPDP rules, UAE PDPL implementing regulations, GCC parallel developments. With "what it means for you" attached.</p>
              <ul className="service__list">
                <li>Quarterly horizon-scan briefing</li>
                <li>Targeted alerts for material changes</li>
                <li>Annual regulator-facing risk readout</li>
              </ul>
            </div>
            <div className="service">
              <span className="service__no">U-03</span>
              <h3 className="service__title">Escalation &amp; complex case cover</h3>
              <p className="service__desc">When your DPO faces a case outside their depth — unusual cross-border configuration, vendor refusing standard clauses, sensitive-category processing question — they pick up the phone. We work it through with them.</p>
              <ul className="service__list">
                <li>Cross-jurisdiction escalation calls</li>
                <li>Sensitive-category processing input</li>
                <li>Difficult vendor / counterparty positions</li>
              </ul>
            </div>
            <div className="service">
              <span className="service__no">U-04</span>
              <h3 className="service__title">New jurisdiction quick-scan</h3>
              <p className="service__desc">Expanding into a new market and want to know what privacy looks like there before you commit? Targeted quick-scan: what regulator, what filings, what the practical reality is, what the adjustment from your current program would be.</p>
              <ul className="service__list">
                <li>Jurisdiction-fit briefing pack</li>
                <li>Filing &amp; notification mapping</li>
                <li>Practical adjustment plan</li>
              </ul>
            </div>
            <div className="service">
              <span className="service__no">U-05</span>
              <h3 className="service__title">M&amp;A &amp; diligence backstop</h3>
              <p className="service__desc">When privacy diligence questions arrive on a deal — yours or theirs — and the timeline is short. We field the questions, draft responses, validate the target's privacy posture, surface deal-affecting issues for the principals.</p>
              <ul className="service__list">
                <li>Buy-side privacy diligence input</li>
                <li>Sell-side response support</li>
                <li>Deal-affecting issue escalation</li>
              </ul>
            </div>
            <div className="service">
              <span className="service__no">U-06</span>
              <h3 className="service__title">Cross-border transfer specialist input</h3>
              <p className="service__desc">When the question is genuinely transfer-mechanism complex — chained processors, onward-transfer questions, novel corridors. The specialist counsel on our bench works it through and gives your DPO a defensible answer.</p>
              <ul className="service__list">
                <li>Novel corridor transfer questions</li>
                <li>Chained processor configurations</li>
                <li>SCC / addendum drafting input</li>
              </ul>
            </div>
          </div>
        </div>
      </section>


      <section className="section section--alt" style={{ background: "rgba(239,230,248,0.4)" }}>
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">02 — How the hour bank works</span>
              <h2 className="display h2 sec-head__title mt-m">Three block <em>sizes.</em></h2>
            </div>
            <div className="sec-head__intro">
              <p>Pick a block at engagement-letter signing. The hours sit in your bank for the year and you draw down as you need them — by phone, email, scheduled call or written request. Quarterly statement shows hours used, hours remaining, and the shape of what's been drawn.</p>
            </div>
          </div>

          <div className="hour-blocks reveal">
            <div className="hour-block">
              <span className="hour-block__no">Block 01 · Light</span>
              <h3 className="hour-block__name">Ad-hoc backstop</h3>
              <div className="hour-block__hours">
                <span className="hour-block__hours-num">40</span>
                <span className="hour-block__hours-label">hours / year</span>
              </div>
              <div className="hour-block__price">SAR 65,000 <small>annual retainer</small></div>
              <p className="hour-block__effective">Effective: ~SAR 1,625 per hour drawn</p>
              <p className="hour-block__desc">Light-touch backstop for organisations whose DPO mostly handles things internally — but wants senior backup available for the four or five harder cases that come up across the year.</p>
              <ul className="hour-block__list">
                <li>Quarterly horizon-scan briefing (8 hrs/yr)</li>
                <li>~6 — 8 substantive escalations / yr</li>
                <li>1 — 2 quick-scan engagements</li>
                <li>Same-week response SLA</li>
              </ul>
            </div>
            <div className="hour-block hour-block--feature">
              <span className="hour-block__pop">Most common</span>
              <span className="hour-block__no">Block 02 · Standard</span>
              <h3 className="hour-block__name">Active senior bench</h3>
              <div className="hour-block__hours">
                <span className="hour-block__hours-num">80</span>
                <span className="hour-block__hours-label">hours / year</span>
              </div>
              <div className="hour-block__price">SAR 120,000 <small>annual retainer</small></div>
              <p className="hour-block__effective">Effective: ~SAR 1,500 per hour drawn</p>
              <p className="hour-block__desc">The most common arrangement. Active senior bench available across the year — DPIA peer reviews on cadence, regular escalation cover, M&amp;A diligence support when it arrives, jurisdiction quick-scans when expansion appears.</p>
              <ul className="hour-block__list">
                <li>Quarterly horizon-scan + targeted alerts</li>
                <li>Monthly DPIA peer-review window</li>
                <li>~12 — 16 substantive escalations / yr</li>
                <li>One full M&amp;A diligence cycle absorbed</li>
                <li>Same-day response for routine, same-week SLA</li>
              </ul>
            </div>
            <div className="hour-block">
              <span className="hour-block__no">Block 03 · Heavy</span>
              <h3 className="hour-block__name">Strategic advisory</h3>
              <div className="hour-block__hours">
                <span className="hour-block__hours-num">160</span>
                <span className="hour-block__hours-label">hours / year</span>
              </div>
              <div className="hour-block__price">SAR 220,000 <small>annual retainer</small></div>
              <p className="hour-block__effective">Effective: ~SAR 1,375 per hour drawn</p>
              <p className="hour-block__desc">For organisations with multi-jurisdiction exposure, active diligence cycles, or a privacy program in transition. Heavier draw-down expected, with named specialist counsel access included.</p>
              <ul className="hour-block__list">
                <li>Everything in Block 02</li>
                <li>Named cross-border specialist on bench</li>
                <li>Multi-jurisdiction quick-scan capacity</li>
                <li>Deal-cycle absorption (multiple)</li>
                <li>Annual board-level privacy readout</li>
              </ul>
            </div>
          </div>

          <p style={{ marginTop: 32, fontSize: "13.5px", lineHeight: 1.6, color: "var(--ink-soft)", maxWidth: "80ch" }}>
            <strong style={{ fontFamily: "var(--font-display)", fontWeight: 500, color: "var(--ink)" }}>Hour-bank policy:</strong> 12-month annual cycle. Up to 25% of unused hours roll over to the next contract year. Top-up blocks (additional 20 / 40 / 80 hours) available mid-year at the same effective rate. Hours billed in 30-minute increments, minimum 30 minutes per item. Quarterly statement issued in writing.
          </p>
        </div>
      </section>


      <section className="section">
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">03 — How clients actually use it</span>
              <h2 className="display h2 sec-head__title mt-m">Six real <em>shapes</em> from past engagements.</h2>
            </div>
            <div className="sec-head__intro">
              <p>How the hours typically get drawn down. Six anonymised patterns from current and recent retainer clients — sectors altered for confidentiality, but the hour shapes and engagement contours are accurate. Use them as a calibration reference.</p>
            </div>
          </div>

          <div className="usage-list reveal">

            <div className="usage">
              <span className="usage__no">U — 01</span>
              <div>
                <span className="usage__pattern">Multi-property hospitality · KSA &amp; UAE</span>
                <h3 className="usage__title">Quarterly horizon-scan + escalations across the year</h3>
                <p className="usage__desc">Steady-state retainer. In-house DPO runs the program; we provide the quarterly regulatory briefing, peer-review three or four DPIAs, and field 6 — 8 substantive escalations across the year. No surprises, no surges.</p>
              </div>
              <div className="usage__shape">
                <div className="usage__shape-item"><strong>Quarterly briefing</strong><br />8 hrs/yr</div>
                <div className="usage__shape-item"><strong>DPIA peer review</strong><br />12 hrs/yr</div>
                <div className="usage__shape-item"><strong>Escalation casework</strong><br />16 hrs/yr</div>
              </div>
              <div className="usage__hours"><span className="usage__hours-num">36</span><span className="usage__hours-label">hours / yr · Block 01</span></div>
            </div>

            <div className="usage">
              <span className="usage__no">U — 02</span>
              <div>
                <span className="usage__pattern">B2B SaaS · Pre-IPO India</span>
                <h3 className="usage__title">M&amp;A diligence absorption + ongoing peer review</h3>
                <p className="usage__desc">Diligence-heavy year — incoming buy-side questions on three potential acquisitions, plus standing peer-review work on the in-house team's DPIA library. Block 02 absorbed both with hours to spare.</p>
              </div>
              <div className="usage__shape">
                <div className="usage__shape-item"><strong>Diligence cycle x 3</strong><br />34 hrs</div>
                <div className="usage__shape-item"><strong>DPIA peer review</strong><br />22 hrs</div>
                <div className="usage__shape-item"><strong>Standing escalations</strong><br />14 hrs</div>
              </div>
              <div className="usage__hours"><span className="usage__hours-num">70</span><span className="usage__hours-label">hours / yr · Block 02</span></div>
            </div>

            <div className="usage">
              <span className="usage__no">U — 03</span>
              <div>
                <span className="usage__pattern">Healthcare network · Multi-state India</span>
                <h3 className="usage__title">Cross-border DTA review for vendor onboarding</h3>
                <p className="usage__desc">Heavy onboarding cycle of international clinical-research vendors triggered cross-border DTA review on 14 contracts. Bench specialist counsel handled the corridor work; in-house DPO retained sign-off.</p>
              </div>
              <div className="usage__shape">
                <div className="usage__shape-item"><strong>14 vendor DTAs</strong><br />42 hrs</div>
                <div className="usage__shape-item"><strong>Specialist input</strong><br />16 hrs</div>
                <div className="usage__shape-item"><strong>Standing horizon-scan</strong><br />8 hrs</div>
              </div>
              <div className="usage__hours"><span className="usage__hours-num">66</span><span className="usage__hours-label">hours / yr · Block 02</span></div>
            </div>

            <div className="usage">
              <span className="usage__no">U — 04</span>
              <div>
                <span className="usage__pattern">EdTech · India + UAE expansion</span>
                <h3 className="usage__title">Two-jurisdiction quick-scan + standing program input</h3>
                <p className="usage__desc">Expansion into UAE and Saudi triggered jurisdiction-fit briefings and adjustment-plan work. Bench retained for ongoing minor-data input given UAE Child Digital Safety overlay. Heavy draw at expansion, lighter cadence after.</p>
              </div>
              <div className="usage__shape">
                <div className="usage__shape-item"><strong>UAE quick-scan</strong><br />26 hrs</div>
                <div className="usage__shape-item"><strong>KSA quick-scan</strong><br />22 hrs</div>
                <div className="usage__shape-item"><strong>Minor-data input</strong><br />18 hrs</div>
              </div>
              <div className="usage__hours"><span className="usage__hours-num">66</span><span className="usage__hours-label">hours / yr · Block 02</span></div>
            </div>

            <div className="usage">
              <span className="usage__no">U — 05</span>
              <div>
                <span className="usage__pattern">Logistics group · GCC fleet</span>
                <h3 className="usage__title">Active diligence year — buy-side privacy support across two acquisitions</h3>
                <p className="usage__desc">Strategic-acquisition year. Heavy diligence absorption on two cross-border acquisitions, plus standing horizon-scan and DPIA peer review. Block 03 sized for the activity, ended the year with 12 hours rolled forward.</p>
              </div>
              <div className="usage__shape">
                <div className="usage__shape-item"><strong>Diligence #1</strong><br />62 hrs</div>
                <div className="usage__shape-item"><strong>Diligence #2</strong><br />48 hrs</div>
                <div className="usage__shape-item"><strong>Steady-state items</strong><br />38 hrs</div>
              </div>
              <div className="usage__hours"><span className="usage__hours-num">148</span><span className="usage__hours-label">hours / yr · Block 03</span></div>
            </div>

            <div className="usage">
              <span className="usage__no">U — 06</span>
              <div>
                <span className="usage__pattern">Financial services · KSA</span>
                <h3 className="usage__title">Regulatory transition year — heavy specialist input</h3>
                <p className="usage__desc">Transition from interim PDPL guidance to formal implementing regulations triggered substantial advisory work — interpretation, gap-mapping, board readout. Specialist counsel hours dominated; routine items light.</p>
              </div>
              <div className="usage__shape">
                <div className="usage__shape-item"><strong>Reg. transition advisory</strong><br />78 hrs</div>
                <div className="usage__shape-item"><strong>Board readouts</strong><br />22 hrs</div>
                <div className="usage__shape-item"><strong>Standing escalations</strong><br />20 hrs</div>
              </div>
              <div className="usage__hours"><span className="usage__hours-num">120</span><span className="usage__hours-label">hours / yr · Block 03</span></div>
            </div>

          </div>
        </div>
      </section>


      <section className="section section--alt" style={{ background: "rgba(239,230,248,0.4)" }}>
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">04 — Who you draw on</span>
              <h2 className="display h2 sec-head__title mt-m">Access to the <em>bench</em>, not one named lead.</h2>
            </div>
            <div className="sec-head__intro">
              <p>Unlike DPOaaS — where one named DPO carries the role — the advisory retainer gives your DPO access to the firm's full senior bench. Each call goes to the practitioner with the right depth for the question. Same firm, same standards, deeper specialism per case.</p>
            </div>
          </div>

          <div className="bench-grid reveal">
            <div className="bench">
              <div className="bench__head">
                <div className="bench__avatar">SC</div>
                <div>
                  <h4 className="bench__name">Senior Privacy Counsel</h4>
                  <span className="bench__role">Practice Lead — Regulatory Advisory</span>
                </div>
              </div>
              <p className="bench__bio">Day-to-day regulatory liaison across SDAIA, UAE Data Office and India DPDP Board. Lead voice on interpretation questions and regulator-facing items.</p>
              <div className="bench__creds"><span>CIPP/E</span><span>CIPM</span><span>SDAIA</span></div>
            </div>

            <div className="bench">
              <div className="bench__head">
                <div className="bench__avatar">DA</div>
                <div>
                  <h4 className="bench__name">DPIA Practice Lead</h4>
                  <span className="bench__role">Senior Advisor — Risk Assessments</span>
                </div>
              </div>
              <p className="bench__bio">Heads the DPIA / PIA / TIA bench. Owns the firm's risk-rating methodology. Goes-to for peer-review on high-risk processing assessments.</p>
              <div className="bench__creds"><span>CIPP/E</span><span>CIPT</span><span>ISO 27701 LI</span></div>
            </div>

            <div className="bench">
              <div className="bench__head">
                <div className="bench__avatar">PE</div>
                <div>
                  <h4 className="bench__name">Privacy Engineering Lead</h4>
                  <span className="bench__role">Director — Privacy by Design</span>
                </div>
              </div>
              <p className="bench__bio">Engineering bench lead. Consent-management, DSR architecture, technical control questions. The right call for product- and platform-shaped privacy questions.</p>
              <div className="bench__creds"><span>CIPT</span><span>ISO 27001</span><span>CISSP</span></div>
            </div>

            <div className="bench">
              <div className="bench__head">
                <div className="bench__avatar">OP</div>
                <div>
                  <h4 className="bench__name">Privacy Operations Lead</h4>
                  <span className="bench__role">Director — DPOaaS Practice</span>
                </div>
              </div>
              <p className="bench__bio">Runs the firm's fractional DPO bench. Operational privacy questions — DSR escalation, breach-decision support, vendor risk register.</p>
              <div className="bench__creds"><span>CIPM</span><span>CIPP/E</span><span>ISO 27701 LI</span></div>
            </div>

            <div className="bench">
              <div className="bench__head">
                <div className="bench__avatar">CB</div>
                <div>
                  <h4 className="bench__name">Cross-Border Specialist</h4>
                  <span className="bench__role">Senior — International Transfers</span>
                </div>
              </div>
              <p className="bench__bio">Cross-jurisdiction transfer-mechanism specialist. Chained processors, novel corridors, SCC / addendum drafting. Block 03 retainers get named access.</p>
              <div className="bench__creds"><span>CIPP/E</span><span>CIPP/US</span><span>BCR</span></div>
            </div>

            <div className="bench">
              <div className="bench__head">
                <div className="bench__avatar">TA</div>
                <div>
                  <h4 className="bench__name">Tarique Ahmad</h4>
                  <span className="bench__role">Chairman / VP — Data Protection</span>
                </div>
              </div>
              <p className="bench__bio">Practice lead. Personally signs off on all multi-jurisdiction transfer assessments and material regulator-facing items that escalate from the retainer.</p>
              <div className="bench__creds"><span>FIP</span><span>CIPP/E</span><span>CIPM</span></div>
            </div>
          </div>
        </div>
      </section>


      <section className="section">
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">05 — Fit test</span>
              <h2 className="display h2 sec-head__title mt-m">When it works, <em>and</em> when it doesn't.</h2>
            </div>
            <div className="sec-head__intro">
              <p>The advisory retainer is a deliberately narrow shape. It sits between full DPOaaS and ad-hoc engagement, and it is the right answer for a specific kind of privacy function — one that already exists internally and needs senior cover, not replacement.</p>
            </div>
          </div>

          <div className="two-col reveal">
            <div>
              <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 500, fontSize: 22, color: "var(--ink)", marginBottom: 24 }}>Strong fit</h3>
              <div className="two-col__list">
                <div className="two-col__item">
                  <h4>Senior in-house DPO already in place</h4>
                  <p>You have a DPO running a working program. They are competent and trusted. They occasionally need senior backup — for the cases that are unusual, complex, or outside their direct experience.</p>
                </div>
                <div className="two-col__item">
                  <h4>Multi-jurisdictional exposure</h4>
                  <p>Operating across two or more of KSA, UAE, India and EU — and your DPO cannot reasonably maintain regulator-facing fluency in all of them. We backstop the ones outside their primary specialism.</p>
                </div>
                <div className="two-col__item">
                  <h4>Deal-cycle exposure</h4>
                  <p>Active M&amp;A or pre-IPO posture — diligence questions arrive on tight timelines, and your in-house team cannot absorb them at the same time as the day job. We absorb the diligence load.</p>
                </div>
                <div className="two-col__item">
                  <h4>Regulatory transition periods</h4>
                  <p>You are operating in a regulatory environment that is itself changing — KSA PDPL implementing regulations, India DPDP rules, UAE PDPL guidance. Quarterly horizon-scanning earns its keep here.</p>
                </div>
              </div>
            </div>
            <div>
              <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 500, fontSize: 22, color: "var(--ink)", marginBottom: 24 }}>Probably <em style={{ fontStyle: "italic", color: "var(--violet)" }}>not</em> a fit</h3>
              <div className="two-col__list">
                <div className="two-col__item">
                  <h4>No DPO function in place</h4>
                  <p>If you do not have an in-house DPO, the advisory retainer is the wrong shape — there is no DPO to back up. You probably need DPOaaS instead, where we carry the role.</p>
                </div>
                <div className="two-col__item">
                  <h4>Project-shaped requirement</h4>
                  <p>If the work is finite and deliverable-shaped — RoPA build, DPIA library, transfer mechanism build — that is a project engagement, not a retainer. Don't pay 12 months for a 12-week deliverable.</p>
                </div>
                <div className="two-col__item">
                  <h4>Need named DPO for filings</h4>
                  <p>If the regulator-facing requirement is a named DPO contact in registrations, the retainer cannot satisfy it — the retainer practitioner is never named externally. DPOaaS is the right shape.</p>
                </div>
                <div className="two-col__item">
                  <h4>Active inspection or breach</h4>
                  <p>If a regulator inspection is active or a major breach has just occurred, the retainer is too thin. Speak to us about a project engagement specifically scoped for the response, or an interim DPO embed.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      <section className="section section--alt" style={{ background: "rgba(239,230,248,0.4)" }}>
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">06 — Scope boundaries</span>
              <h2 className="display h2 sec-head__title mt-m">What the retainer <em>does not</em> cover.</h2>
            </div>
            <div className="sec-head__intro">
              <p>Boundaries are agreed in the engagement letter. The retainer is deliberately narrower than DPOaaS in several respects, and there are uses it is explicitly not built for. Here is what's outside the line.</p>
            </div>
          </div>

          <div className="boundary-list reveal">
            <div className="boundary">
              <span className="boundary__no">N — 01</span>
              <div>
                <h3 className="boundary__title">DPO function or naming on filings</h3>
                <p className="boundary__desc">The retainer practitioner is never named in your regulatory registrations, never appears on filings, and never carries the DPO role externally. If that is the requirement, DPOaaS is the right engagement.</p>
              </div>
            </div>
            <div className="boundary">
              <span className="boundary__no">N — 02</span>
              <div>
                <h3 className="boundary__title">Project-scale delivery</h3>
                <p className="boundary__desc">Significant build work — full program implementation, multi-system DPIA library, complete transfer mechanism build — is contracted as a separate project engagement. The retainer hour bank is not designed to absorb a project.</p>
              </div>
            </div>
            <div className="boundary">
              <span className="boundary__no">N — 03</span>
              <div>
                <h3 className="boundary__title">Active inspection lead</h3>
                <p className="boundary__desc">If a regulator inspection becomes active during the retainer year, we can support — but leading the inspection response is a separate scoped engagement, not absorbed in the hour bank.</p>
              </div>
            </div>
            <div className="boundary">
              <span className="boundary__no">N — 04</span>
              <div>
                <h3 className="boundary__title">Primary legal counsel</h3>
                <p className="boundary__desc">We provide privacy-domain advisory; we do not provide legal opinion as primary counsel. Where a question requires formal legal sign-off, your in-house or external lawyers retain that role.</p>
              </div>
            </div>
            <div className="boundary">
              <span className="boundary__no">N — 05</span>
              <div>
                <h3 className="boundary__title">Out-of-hours coverage</h3>
                <p className="boundary__desc">Routine retainer SLA is same working day for routine queries, same week for substantive items. 24/7 critical-incident coverage is a DPOaaS feature, not a retainer feature. After-hours work for active incidents is billed in addition to the hour bank.</p>
              </div>
            </div>
            <div className="boundary">
              <span className="boundary__no">N — 06</span>
              <div>
                <h3 className="boundary__title">Unlimited training delivery</h3>
                <p className="boundary__desc">Hours can be drawn for targeted training input — methodology review, role-specific deep-dives. Mass training rollouts (annual all-hands, full curriculum delivery) are a separate scope.</p>
              </div>
            </div>
          </div>
        </div>
      </section>


      <section className="section">
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">07 — Common questions</span>
              <h2 className="display h2 sec-head__title mt-m">Things people <em>ask</em> at scoping.</h2>
            </div>
            <div className="sec-head__intro">
              <p>Common questions about how the retainer actually runs in practice. If yours is not here, the intake form is the right place — a senior member of the practice will respond within one working day.</p>
            </div>
          </div>

          <div className="faq-list reveal">
            <div className="faq">
              <div className="faq__q">What happens if we don't use all our hours?<span className="faq__sign">＋</span></div>
              <div className="faq__a">Up to 25% of unused hours roll over into the next contract year, applied to the same hour-bank tier (i.e. you cannot bank Block 02 hours and pay Block 01 in year two — the rollover applies at the renewed tier). Hours used beyond 25% unused are not refunded — the retainer is a commitment to capacity, not a metered billing arrangement. The annual review is the right place to step down if the block is sized too generously.</div>
            </div>
            <div className="faq">
              <div className="faq__q">Can we add hours mid-year?<span className="faq__sign">＋</span></div>
              <div className="faq__a">Yes — top-up blocks of 20, 40 or 80 hours are available at any point during the contract year, at the same effective rate as the underlying retainer tier. Top-ups are useful for absorbing a one-off heavy event (active diligence, regulatory transition) without permanently stepping up the tier. Top-up hours expire at the end of the contract year alongside the main bank.</div>
            </div>
            <div className="faq">
              <div className="faq__q">Who do we contact when we need to draw down?<span className="faq__sign">＋</span></div>
              <div className="faq__a">Each retainer is assigned a relationship lead — typically the senior practitioner on our bench whose specialism best matches your usual draw pattern. The relationship lead is the first call. They route the work to the right specialist on the bench (DPIA peer review, cross-border specialist, engineering, etc.) based on the case in hand. You always know who to call; the routing happens behind the curtain.</div>
            </div>
            <div className="faq">
              <div className="faq__q">Can multiple people on our team draw on the retainer?<span className="faq__sign">＋</span></div>
              <div className="faq__a">Yes, with discipline. Up to three named individuals on your side can submit retainer requests — typically the DPO, the legal lead and one product or operations contact. Multiple drawers without governance leads to runaway hour consumption and we will not let that happen quietly. Quarterly statements show drawer-level usage so the pattern is visible.</div>
            </div>
            <div className="faq">
              <div className="faq__q">Same-day response — really, even on Block 01?<span className="faq__sign">＋</span></div>
              <div className="faq__a">Same working day for routine items (acknowledgement, scoping, lightweight input), regardless of block size. Substantive responses — real review, real opinion — come within five working days for routine items, two working days for time-bound items. The SLA is the same across blocks. The difference is hour capacity, not response speed.</div>
            </div>
            <div className="faq">
              <div className="faq__q">How is confidentiality handled between our DPO and yours?<span className="faq__sign">＋</span></div>
              <div className="faq__a">A mutual NDA is signed at engagement-letter execution covering both directions. Material drawn down on the retainer is treated under firm confidentiality protocols — including a Chinese wall arrangement for engagements where we work on competing groups in the same sector. Where conflict-of-interest checks fail, we decline the engagement at scoping rather than create exposure.</div>
            </div>
            <div className="faq">
              <div className="faq__q">Can the retainer become DPOaaS later?<span className="faq__sign">＋</span></div>
              <div className="faq__a">Often, yes — and this is a common path. Retainer clients sometimes lose their in-house DPO unexpectedly (resignation, internal reorganisation) and convert the retainer to DPOaaS for the transition period. The conversion is offered at engagement-letter renewal or, in genuine continuity-risk situations, mid-year. The reverse path also happens — DPOaaS clients hire in-house and convert to a retainer once the transition is complete.</div>
            </div>
            <div className="faq">
              <div className="faq__q">What if we want to exit before the 12 months are up?<span className="faq__sign">＋</span></div>
              <div className="faq__a">After the first six months, exit is available with 90 days' written notice and pro-rata refund of unused hours at the effective rate. Within the first six months, exit is by mutual agreement — and we have agreed to it before, when the fit was wrong. Privacy retainers only work when both sides find the relationship valuable; we don't insist on a contract that has stopped working.</div>
            </div>
          </div>
        </div>
      </section>


      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">08 — Brief the retainer</span>
              <h2 className="display h2 sec-head__title mt-m">Tell us how you'd <em>actually</em> use it.</h2>
            </div>
            <div className="sec-head__intro">
              <p>A senior member of the practice will respond within one working day with a proposed scoping call. Submissions go to a practitioner — never a sales desk.</p>
            </div>
          </div>

          <form className="form reveal" id="advisoryForm" style={{ maxWidth: 920 }}>
            <div className="form__row">
              <div className="form__field">
                <label htmlFor="a-name">Full name</label>
                <input type="text" id="a-name" name="name" required />
              </div>
              <div className="form__field">
                <label htmlFor="a-org">Organisation</label>
                <input type="text" id="a-org" name="organisation" required />
              </div>
            </div>
            <div className="form__row">
              <div className="form__field">
                <label htmlFor="a-role">Your role</label>
                <input type="text" id="a-role" name="role" placeholder="DPO · GC · CISO · Head of Privacy" />
              </div>
              <div className="form__field">
                <label htmlFor="a-email">Work email</label>
                <input type="email" id="a-email" name="email" required />
              </div>
            </div>
            <div className="form__row">
              <div className="form__field">
                <label htmlFor="a-dpo">In-house DPO arrangement</label>
                <select id="a-dpo" name="dpo" required>
                  <option value="">Select…</option>
                  <option>Senior in-house DPO, established function</option>
                  <option>In-house DPO, recently appointed</option>
                  <option>Compliance lead acting as DPO</option>
                  <option>External counsel filling the role currently</option>
                  <option>No DPO yet — I should look at DPOaaS instead</option>
                </select>
              </div>
              <div className="form__field">
                <label htmlFor="a-block">Indicative block size</label>
                <select id="a-block" name="block">
                  <option value="">Select…</option>
                  <option>Block 01 — Light, ~40 hrs/yr (SAR 65k)</option>
                  <option>Block 02 — Standard, ~80 hrs/yr (SAR 120k)</option>
                  <option>Block 03 — Heavy, ~160 hrs/yr (SAR 220k)</option>
                  <option>Not yet sure — recommend during scoping</option>
                </select>
              </div>
            </div>
            <div className="form__row">
              <div className="form__field">
                <label htmlFor="a-jurisdictions">Jurisdictions in scope</label>
                <select id="a-jurisdictions" name="jurisdictions" required>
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
              <div className="form__field">
                <label htmlFor="a-driver">Primary expected use</label>
                <select id="a-driver" name="driver">
                  <option value="">Select…</option>
                  <option>Second-opinion review &amp; peer DPIA</option>
                  <option>Regulatory horizon scanning</option>
                  <option>Escalation &amp; complex case cover</option>
                  <option>New jurisdiction quick-scans</option>
                  <option>M&amp;A diligence backstop</option>
                  <option>Cross-border transfer specialist input</option>
                  <option>Mixed — describe in brief</option>
                </select>
              </div>
            </div>
            <div className="form__row">
              <div className="form__field">
                <label htmlFor="a-drawers">Number of named drawers</label>
                <select id="a-drawers" name="drawers">
                  <option value="">Select…</option>
                  <option>1 drawer (DPO only)</option>
                  <option>2 drawers (DPO + GC)</option>
                  <option>3 drawers (DPO + GC + Operations)</option>
                  <option>Other (specify in brief)</option>
                </select>
              </div>
              <div className="form__field">
                <label htmlFor="a-start">Preferred start window</label>
                <select id="a-start" name="start">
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
                <label htmlFor="a-brief">Brief the practice</label>
                <textarea id="a-brief" name="brief" placeholder="A few lines on the in-house DPO function, how you'd expect to draw down the retainer, the kinds of cases you imagine bringing to us, and what success looks like at the end of year one." rows="5"></textarea>
              </div>
            </div>
            <button type="submit" className="btn btn--primary form__submit">Brief the practice
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
            </button>
            <p style={{ marginTop: 18, fontFamily: "var(--font-mono)", fontSize: "10.5px", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--ink-soft)" }}>
              Senior practitioner response within 1 working day · Submissions are not passed to a sales desk
            </p>
          </form>
        </div>
      </section>


      <section className="cta-band">
        <div className="container">
          <div className="cta-band__inner reveal">
            <h2 className="cta-band__title">Or have us help you <em>pick the shape.</em></h2>
            <div>
              <p className="cta-band__intro">Standing advisory retainer, DPOaaS, project engagement, Readiness Review — they all do different things. A 30-minute scoping call costs nothing, and we will tell you honestly which engagement shape — if any of them — is right for what you are trying to do.</p>
              <Link href="/contact" className="btn btn--primary">Schedule a call <span className="btn__arrow"></span></Link>
            </div>
          </div>
        </div>
      </section>


    </>
  );
}
