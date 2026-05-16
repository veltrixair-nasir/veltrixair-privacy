"use client";

import Link from "next/link";
import { useEffect } from "react";
import "./styles.scss";

export default function ReadinessReviewPage() {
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
    const form = document.querySelector("#readinessForm");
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
          <div className="page-intro__crumb">Engagement · Readiness Review</div>
          <h1 className="page-intro__title display reveal">
            Start with what a regulator would <em>actually find.</em>
          </h1>
          <p className="page-intro__lede reveal">
            A four-week structured privacy diagnostic against the regulator that matters to you — KSA PDPL, India DPDP Act 2023, UAE PDPL, GDPR or any combination. Fixed scope. Fixed fee. Senior practitioner-led, end-to-end. The output is a finding register your board can act on within thirty days.
          </p>

          <div className="intake-summary reveal" style={{ marginTop: 48 }}>
            <div className="intake-summary__item">
              <h5>Duration</h5>
              <p>
                4 working weeks<br />3 weeks (rush, +25%)
              </p>
            </div>
            <div className="intake-summary__item">
              <h5>Fee bands</h5>
              <p>
                SAR 65,000 — 180,000+<br />By scope and entity count
              </p>
            </div>
            <div className="intake-summary__item">
              <h5>Engagement model</h5>
              <p>
                Fixed scope · Fixed fee<br />50/50 milestone billing
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What you get */}
      <section className="section">
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">01 — What you get</span>
              <h2 className="display h2 sec-head__title mt-m">
                Four <em>defensible</em> deliverables.
              </h2>
            </div>
            <div className="sec-head__intro">
              <p>
                The output of a Readiness Review is a finite, named deliverable set — not a slide deck. Every artefact is written in the format an external auditor or regulator would expect to see, so the work survives review long after the engagement closes.
              </p>
            </div>
          </div>

          <div className="services-grid reveal">
            <div className="service">
              <span className="service__no">D-01</span>
              <h3 className="service__title">Maturity scorecard</h3>
              <p className="service__desc">
                Your current state mapped against the regulation in scope, scored on a five-level model. Same scoring methodology a regulator uses on inspection — not a vendor&apos;s branded &ldquo;privacy score.&rdquo;
              </p>
              <ul className="service__list">
                <li>5-level maturity model per clause</li>
                <li>Per-domain heat map</li>
                <li>Comparator benchmark to peer enterprises</li>
              </ul>
            </div>
            <div className="service">
              <span className="service__no">D-02</span>
              <h3 className="service__title">Regulator-style finding register</h3>
              <p className="service__desc">
                Every gap documented as a finding — clause-anchored, severity-rated, control-owner assigned. Written in the same format your DPO will recognise from any external audit, ISO certification or regulator inspection.
              </p>
              <ul className="service__list">
                <li>Clause-anchored findings</li>
                <li>Severity rating (Critical / High / Medium / Low)</li>
                <li>Named owner per finding</li>
              </ul>
            </div>
            <div className="service">
              <span className="service__no">D-03</span>
              <h3 className="service__title">Prioritized remediation roadmap</h3>
              <p className="service__desc">
                A sequenced 6 — 12 month roadmap. Material risk first, defensibility next, optimisation last — with costed bands, dependencies, and a critical-path view your CFO can sign off.
              </p>
              <ul className="service__list">
                <li>Sequenced quarter-by-quarter view</li>
                <li>Costed bands per workstream</li>
                <li>Dependencies and critical path mapped</li>
              </ul>
            </div>
            <div className="service">
              <span className="service__no">D-04</span>
              <h3 className="service__title">Board-ready summary memo</h3>
              <p className="service__desc">
                A two-page memo your board can read in five minutes — current state, top three risks, recommended next steps, and the specific decisions the board needs to take. No jargon, no padding.
              </p>
              <ul className="service__list">
                <li>Two-page executive memo</li>
                <li>Top 3 risks, plain language</li>
                <li>Specific board decisions required</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* The process */}
      <section className="section approach">
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">02 — The process</span>
              <h2 className="display h2 sec-head__title mt-m">
                Four weeks, <em>structured.</em>
              </h2>
            </div>
            <div className="sec-head__intro">
              <p>
                The engagement runs to a documented timeline. You will know what is happening, who is doing it, and what the next deliverable is — every week.
              </p>
            </div>
          </div>

          <div className="steps reveal">
            <div className="step">
              <span className="step__no">WEEK 01</span>
              <h4 className="step__title">Scoping &amp; kickoff</h4>
              <p className="step__desc">
                Joint scoping call to confirm regulators in scope, entities covered and the timeline. Document request issued, NDA executed, named practice lead introduced.
              </p>
            </div>
            <div className="step">
              <span className="step__no">WEEK 02</span>
              <h4 className="step__title">Diagnostic interviews</h4>
              <p className="step__desc">
                Structured interviews with DPO, CISO, IT, marketing, HR and legal. Review of existing privacy notices, contracts, RoPA (if any), DPIAs and breach playbook.
              </p>
            </div>
            <div className="step">
              <span className="step__no">WEEK 03</span>
              <h4 className="step__title">Drafting &amp; internal QC</h4>
              <p className="step__desc">
                Findings drafted to regulator-style format. Internal QC review against firm methodology. Draft shared with you for factual accuracy check before final.
              </p>
            </div>
            <div className="step">
              <span className="step__no">WEEK 04</span>
              <h4 className="step__title">Final report &amp; readout</h4>
              <p className="step__desc">
                Final report, finding register, roadmap and board memo delivered. Optional 90-minute board readout where we present findings and answer questions live.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Who's it for */}
      <section className="section">
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">03 — Who it&apos;s for</span>
              <h2 className="display h2 sec-head__title mt-m">
                Right fit, <em>and</em> not.
              </h2>
            </div>
            <div className="sec-head__intro">
              <p>
                We are deliberate about which engagements we accept. A Readiness Review is the right starting point for some organisations and the wrong one for others — and we&apos;d rather tell you up front.
              </p>
            </div>
          </div>

          <div className="two-col reveal">
            <div>
              <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 500, fontSize: 22, color: "var(--ink)", marginBottom: 24 }}>
                Strong fit
              </h3>
              <div className="two-col__list">
                <div className="two-col__item">
                  <h4>Multi-jurisdiction operators</h4>
                  <p>Groups operating across two or more of KSA, UAE, the wider GCC and India — where regulator surface is real and growing.</p>
                </div>
                <div className="two-col__item">
                  <h4>Boards approaching scrutiny</h4>
                  <p>Organisations approaching ZATCA, SDAIA, DPDP Board or GCC regulator inspection — and the privacy program has to hold up to it.</p>
                </div>
                <div className="two-col__item">
                  <h4>Acquisition / IPO candidates</h4>
                  <p>Enterprises preparing for diligence where a defensible privacy posture is no longer optional. Diligence questions arrive faster than answers.</p>
                </div>
                <div className="two-col__item">
                  <h4>First-time external review</h4>
                  <p>Organisations that have built privacy in-house but never had an external practitioner audit it. The blind-spot risk alone is worth the engagement.</p>
                </div>
              </div>
            </div>
            <div>
              <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 500, fontSize: 22, color: "var(--ink)", marginBottom: 24 }}>
                Probably <em style={{ fontStyle: "italic", color: "var(--violet)" }}>not</em> a fit
              </h3>
              <div className="two-col__list">
                <div className="two-col__item">
                  <h4>Pen-test or security-only need</h4>
                  <p>If the question is technical security testing or vulnerability assessment, this isn&apos;t the engagement — that&apos;s a separate cybersecurity scope.</p>
                </div>
                <div className="two-col__item">
                  <h4>Mature in-house DPO, single jurisdiction</h4>
                  <p>If you have a senior in-house DPO running a single-jurisdiction program, you may need a targeted second opinion — not a full review. Talk to us about a standing advisory retainer instead.</p>
                </div>
                <div className="two-col__item">
                  <h4>Last-week-before-inspection emergencies</h4>
                  <p>If a regulator letter has already arrived and the inspection is in seven days, this is the wrong shape of engagement. Speak to us about an interim DPO or breach response retainer.</p>
                </div>
                <div className="two-col__item">
                  <h4>Privacy theatre</h4>
                  <p>If what&apos;s wanted is a polished report to wave at the board with no intent to act on it, we will not be the right firm. We don&apos;t do privacy theatre.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What it costs */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">04 — What it costs</span>
              <h2 className="display h2 sec-head__title mt-m">
                Fixed-fee, <em>banded</em> by scope.
              </h2>
            </div>
            <div className="sec-head__intro">
              <p>
                No retainer pressure, no time-and-materials creep. The fee is agreed in the engagement letter and held to milestone-billed delivery: 50% on engagement-letter signature, 50% on final report delivery.
              </p>
            </div>
          </div>

          <div className="price-card reveal">
            <div>
              <h3>Fee bands</h3>
              <div className="price-bands">
                <div className="price-band">
                  <div>
                    <div className="price-band__name">Single jurisdiction · single legal entity</div>
                    <div className="price-band__detail">e.g. KSA only, one operating entity</div>
                  </div>
                  <div className="price-band__amount">SAR 65 — 95k</div>
                </div>
                <div className="price-band">
                  <div>
                    <div className="price-band__name">Two jurisdictions · multi-entity</div>
                    <div className="price-band__detail">e.g. KSA + UAE, three to five entities</div>
                  </div>
                  <div className="price-band__amount">SAR 110 — 165k</div>
                </div>
                <div className="price-band">
                  <div>
                    <div className="price-band__name">Group-wide · three+ jurisdictions</div>
                    <div className="price-band__detail">Custom-scoped engagement letter</div>
                  </div>
                  <div className="price-band__amount">SAR 180k+</div>
                </div>
              </div>
            </div>
            <div className="price-included">
              <h4>What is included</h4>
              <ul>
                <li>Senior practitioner time, end-to-end</li>
                <li>All scoping, interviews and document review</li>
                <li>Draft and final report, finding register</li>
                <li>Remediation roadmap and board memo</li>
                <li>One 90-minute board readout session</li>
                <li className="is-not">Travel beyond Riyadh / Bengaluru / Mumbai (at cost)</li>
                <li className="is-not">Platform deployment or technical implementation</li>
                <li className="is-not">Ongoing remediation work (separate retainer)</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Who runs it */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">05 — Who runs it</span>
              <h2 className="display h2 sec-head__title mt-m">
                A named senior <em>signs</em> the report.
              </h2>
            </div>
            <div className="sec-head__intro">
              <p>
                Every Readiness Review is led personally by a senior member of the practice and signed off before delivery. There is no junior-staffed delivery model and no &ldquo;we&apos;ll have someone get back to you&rdquo; handoff.
              </p>
            </div>
          </div>

          <div className="review-lead reveal">
            <div className="review-lead__portrait">
              <svg viewBox="0 0 200 250" preserveAspectRatio="xMidYMid slice">
                <rect width="200" height="250" fill="#EFE6F8" />
                <circle cx="100" cy="100" r="42" fill="#6B2FB5" opacity="0.55" />
                <path d="M40 250 Q40 170 100 170 Q160 170 160 250" fill="#A77BE8" opacity="0.7" />
                <text x="100" y="108" fontFamily="Fraunces, serif" fontSize="44" fontStyle="italic" fill="#3D1670" textAnchor="middle" fontWeight="500">SC</text>
              </svg>
            </div>
            <div>
              <h3 className="review-lead__name">Senior Privacy Counsel</h3>
              <span className="review-lead__role">Practice Lead — Regulatory Advisory</span>
              <p className="review-lead__bio">
                Day-to-day regulatory liaison across KSA SDAIA, UAE Data Office and India DPDP Board. Personally signs off every Readiness Review report before delivery, and is named on the engagement letter as the responsible practitioner — not as an account manager.
              </p>
              <p className="review-lead__bio">
                For multi-jurisdictional engagements, additional senior practitioners are named for the specific regulators in scope. The lead remains constant for the full four weeks.
              </p>
              <blockquote className="review-lead__quote">
                &ldquo;The point of a readiness review is not to look good. It is to know — and to have a defensible roadmap before someone else writes one for you.&rdquo;
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* What it doesn't do */}
      <section className="section section--alt" style={{ background: "rgba(239,230,248,0.4)" }}>
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">06 — Honest scope</span>
              <h2 className="display h2 sec-head__title mt-m">
                What this <em>does not</em> do.
              </h2>
            </div>
            <div className="sec-head__intro">
              <p>
                We are clear about scope boundaries before the engagement starts. The Readiness Review is a finite diagnostic — not a perpetual subscription, not a remediation engagement, not a regulatory submission.
              </p>
            </div>
          </div>

          <div className="scope-not reveal">
            <div className="scope-not__item">
              <span className="scope-not__no">N — 01</span>
              <h4 className="scope-not__title">It is not a remediation engagement</h4>
              <p className="scope-not__desc">
                We diagnose the gaps; you decide what to do next. If you want us to lead the remediation, that is a separate project engagement with its own scope.
              </p>
            </div>
            <div className="scope-not__item">
              <span className="scope-not__no">N — 02</span>
              <h4 className="scope-not__title">It is not an audit certification</h4>
              <p className="scope-not__desc">
                Findings are not lodged with any regulator on your behalf. The deliverable is internal-use, written to regulator-quality standards but not filed externally.
              </p>
            </div>
            <div className="scope-not__item">
              <span className="scope-not__no">N — 03</span>
              <h4 className="scope-not__title">It is not a substitute for in-house counsel</h4>
              <p className="scope-not__desc">
                We surface legal questions and frame regulatory exposure. We do not provide legal opinion as primary counsel — your in-house or external lawyers retain that role.
              </p>
            </div>
            <div className="scope-not__item">
              <span className="scope-not__no">N — 04</span>
              <h4 className="scope-not__title">It is not a perpetual subscription</h4>
              <p className="scope-not__desc">
                The deliverable set is finite. Engagement ends when the final report is delivered. Ongoing work — remediation, DPOaaS, advisory retainer — is contracted separately.
              </p>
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
                Things people <em>ask</em> us.
              </h2>
            </div>
            <div className="sec-head__intro">
              <p>
                The questions below come up on most kickoff calls. If yours is not here, the contact form below is the right place to ask — a senior member of the practice will respond within one working day.
              </p>
            </div>
          </div>

          <div className="faq-list reveal">
            <div className="faq">
              <div className="faq__q">
                How long does the engagement take?<span className="faq__sign">＋</span>
              </div>
              <div className="faq__a">
                Four working weeks from engagement-letter signature. In urgent cases we offer a three-week rush at a 25% premium with reduced interview depth — though honestly, we do not recommend it. Privacy posture rarely benefits from being assessed in a hurry.
              </div>
            </div>
            <div className="faq">
              <div className="faq__q">
                Do you sign NDAs?<span className="faq__sign">＋</span>
              </div>
              <div className="faq__a">
                Yes — a mutual NDA is signed before kickoff in every engagement, no exceptions. We have our own template if you do not have one. We are also comfortable signing client-specific NDAs as long as scope and term are reasonable.
              </div>
            </div>
            <div className="faq">
              <div className="faq__q">
                Can you cover regulators not on your standard list?<span className="faq__sign">＋</span>
              </div>
              <div className="faq__a">
                Often, yes. We have run engagements covering Egyptian PDPL, Turkish KVKK, Singapore PDPA and Pakistan PDPA on bespoke scope. Tell us what you need on the intake form and we will say honestly whether it is a fit.
              </div>
            </div>
            <div className="faq">
              <div className="faq__q">
                What if the findings are bad?<span className="faq__sign">＋</span>
              </div>
              <div className="faq__a">
                They sometimes are. The point of the review is to know — and to have a defensible roadmap before the regulator writes one for you. We do not editorialise findings to make them more comfortable, and we do not soften the severity rating to manage the relationship.
              </div>
            </div>
            <div className="faq">
              <div className="faq__q">
                Can we engage you for the remediation afterwards?<span className="faq__sign">＋</span>
              </div>
              <div className="faq__a">
                If you want us to. Many clients move directly to a project engagement (for finite remediation workstreams) or a DPO-as-a-Service retainer (for ongoing oversight) once the Readiness Review report is delivered. Both are scoped and contracted separately.
              </div>
            </div>
            <div className="faq">
              <div className="faq__q">
                Do you work with venture capital / private equity portfolio companies?<span className="faq__sign">＋</span>
              </div>
              <div className="faq__a">
                Yes — both for diligence support and for portfolio-wide privacy uplift programs. PE/VC engagements often have shorter scoping timelines and tighter board reporting cadences; we accommodate this in the engagement letter.
              </div>
            </div>
            <div className="faq">
              <div className="faq__q">
                What languages do you deliver in?<span className="faq__sign">＋</span>
              </div>
              <div className="faq__a">
                English by default. Arabic-language deliverables and bilingual board readouts are available on KSA / UAE / GCC engagements at no premium when notified at scoping. Hindi-language working sessions for India engagements available on request.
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
              <span className="eyebrow">08 — Request the review</span>
              <h2 className="display h2 sec-head__title mt-m">
                Brief us on the <em>regulator</em>.
              </h2>
            </div>
            <div className="sec-head__intro">
              <p>
                A senior member of the practice will respond within one working day with a proposed scoping call. Submissions are reviewed by a practitioner — never a sales desk.
              </p>
            </div>
          </div>

          <form className="form reveal" id="readinessForm" style={{ maxWidth: 920 }}>
            <div className="form__row">
              <div className="form__field">
                <label htmlFor="r-name">Full name</label>
                <input type="text" id="r-name" name="name" required />
              </div>
              <div className="form__field">
                <label htmlFor="r-org">Organisation</label>
                <input type="text" id="r-org" name="organisation" required />
              </div>
            </div>
            <div className="form__row">
              <div className="form__field">
                <label htmlFor="r-role">Your role</label>
                <input type="text" id="r-role" name="role" placeholder="DPO · CISO · GC · CEO · CFO" />
              </div>
              <div className="form__field">
                <label htmlFor="r-email">Work email</label>
                <input type="email" id="r-email" name="email" required />
              </div>
            </div>
            <div className="form__row">
              <div className="form__field">
                <label htmlFor="r-phone">Phone (optional)</label>
                <input type="tel" id="r-phone" name="phone" />
              </div>
              <div className="form__field">
                <label htmlFor="r-jurisdiction">Primary jurisdiction</label>
                <select id="r-jurisdiction" name="jurisdiction" required defaultValue="">
                  <option value="">Select…</option>
                  <option>KSA — Saudi Arabia PDPL</option>
                  <option>UAE — Federal PDPL</option>
                  <option>India — DPDP Act 2023</option>
                  <option>Qatar PDPPL</option>
                  <option>Bahrain PDPL</option>
                  <option>Kuwait Data Protection</option>
                  <option>EU / UK — GDPR</option>
                  <option>Multi-jurisdiction (specify in brief)</option>
                  <option>Other (specify in brief)</option>
                </select>
              </div>
            </div>
            <div className="form__row">
              <div className="form__field">
                <label htmlFor="r-entities">Number of legal entities in scope</label>
                <select id="r-entities" name="entities" defaultValue="">
                  <option value="">Select…</option>
                  <option>1 entity</option>
                  <option>2 — 5 entities</option>
                  <option>6 — 10 entities</option>
                  <option>10+ entities</option>
                  <option>Not yet defined</option>
                </select>
              </div>
              <div className="form__field">
                <label htmlFor="r-window">Preferred start window</label>
                <select id="r-window" name="window" defaultValue="">
                  <option value="">Select…</option>
                  <option>Within 2 weeks</option>
                  <option>Within 1 month</option>
                  <option>1 — 3 months out</option>
                  <option>3+ months out</option>
                  <option>Flexible</option>
                </select>
              </div>
            </div>
            <div className="form__row">
              <div className="form__field form__field--full">
                <label htmlFor="r-active">Any active regulator engagement we should know about?</label>
                <select id="r-active" name="active" defaultValue="">
                  <option value="">Select…</option>
                  <option>No active engagement</option>
                  <option>Inquiry letter received</option>
                  <option>Active inspection in progress</option>
                  <option>Breach notification in progress</option>
                  <option>Diligence underway (M&amp;A / IPO)</option>
                  <option>Other (specify in brief)</option>
                </select>
              </div>
            </div>
            <div className="form__row">
              <div className="form__field form__field--full">
                <label htmlFor="r-brief">Brief the practice</label>
                <textarea
                  id="r-brief"
                  name="brief"
                  placeholder="A few lines on what is driving the review, the regulator surface, and what the board is expecting to see at the end of it."
                  rows="5"
                ></textarea>
              </div>
            </div>
            <button type="submit" className="btn btn--primary form__submit">
              Request the review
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
              Or just <em>talk</em> to us first.
            </h2>
            <div>
              <p className="cta-band__intro">
                Not sure if a Readiness Review is the right starting point? A 30-minute call costs nothing. We will tell you honestly whether it is the right shape of engagement for what you are trying to do — and what is, if it isn&apos;t.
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
