"use client";

import Link from "next/link";
import { useEffect } from "react";
import "./styles.scss";

export default function BreachResponsePage() {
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
    const form = document.querySelector("#breachForm");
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
    <div className="page-intro__crumb">Engagement · Breach Response Retainer</div>
    <h1 className="page-intro__title display reveal">When the clock starts, you have <em>minutes</em> — not days.</h1>
    <p className="page-intro__lede reveal">A pre-positioned breach response retainer. Named senior practitioner on call 24/7, regulator-clock playbook tailored to your environment, communications and notification templates pre-drafted, forensics partner pre-vetted. The point is not to write the runbook during the breach — the point is to have it written six months earlier.</p>

    <div className="hotline reveal">
      <div>
        <span className="hotline__label">Active incident, existing client?</span>
        <p className="hotline__text">The 24/7 hotline is on your engagement letter. Use it. Read this page <em>before</em> you need to.</p>
      </div>
      <Link href="/contact" className="hotline__action">Pre-position →</Link>
    </div>

    <div className="intake-summary reveal" style={{ marginTop: 32 }}>
      <div className="intake-summary__item">
        <h5>Activation SLA</h5>
        <p>Senior practitioner on call within 60 minutes<br />24/7, including weekends &amp; public holidays</p>
      </div>
      <div className="intake-summary__item">
        <h5>Annual retainer</h5>
        <p>Three tiers, SAR 36k — 180k<br />Activation hours included or hourly</p>
      </div>
      <div className="intake-summary__item">
        <h5>Regulator clock coverage</h5>
        <p>KSA PDPL · India DPDP · UAE PDPL · GDPR<br />Multi-jurisdiction notification choreography</p>
      </div>
    </div>
  </div>
</section>


<section className="section">
  <div className="container">
    <div className="sec-head reveal">
      <div>
        <span className="eyebrow">01 — The regulator clock</span>
        <h2 className="display h2 sec-head__title mt-m">Four jurisdictions. <em>One</em> small window.</h2>
      </div>
      <div className="sec-head__intro">
        <p>The 72-hour regulatory clock is now mainstream across the privacy regulators that matter to you. The first hour is the most expensive: triage, scope, severity rating. By hour 24 the notification draft has to be in motion. By hour 72 — depending on jurisdiction — it has to be filed, often through a regulator-specific portal that nobody has logged into in two years.</p>
      </div>
    </div>

    <div className="clock-band reveal">

      <div className="clock">
        <div className="clock__dial">
          <svg viewBox="0 0 100 100" fill="none">
            <circle cx="50" cy="50" r="45" stroke="#DCCDEF" strokeWidth="2"/>
            <circle cx="50" cy="50" r="45" stroke="#6B2FB5" strokeWidth="3"
                    strokeDasharray="282.7" strokeDashoffset="0"
                    transform="rotate(-90 50 50)" strokeLinecap="round"/>
            <circle cx="50" cy="8" r="3" fill="#3D1670"/>
          </svg>
          <div className="clock__hours">72<small>Hours</small></div>
        </div>
        <div className="clock__regulator">SDAIA</div>
        <span className="clock__law">KSA PDPL</span>
        <p className="clock__cite">Notification to the regulator within 72 hours of becoming aware. Affected individuals notified where the breach is likely to cause harm.</p>
      </div>

      <div className="clock">
        <div className="clock__dial">
          <svg viewBox="0 0 100 100" fill="none">
            <circle cx="50" cy="50" r="45" stroke="#DCCDEF" strokeWidth="2"/>
            <circle cx="50" cy="50" r="45" stroke="#6B2FB5" strokeWidth="3"
                    strokeDasharray="282.7" strokeDashoffset="42.4"
                    transform="rotate(-90 50 50)" strokeLinecap="round"/>
          </svg>
          <div className="clock__hours">ASAP<small>without delay</small></div>
        </div>
        <div className="clock__regulator">DPDP Board</div>
        <span className="clock__law">India DPDP Act 2023</span>
        <p className="clock__cite">Section 8(6) requires notification to the Board and to affected Data Principals "in such form and manner as may be prescribed" — without undue delay.</p>
      </div>

      <div className="clock">
        <div className="clock__dial">
          <svg viewBox="0 0 100 100" fill="none">
            <circle cx="50" cy="50" r="45" stroke="#DCCDEF" strokeWidth="2"/>
            <circle cx="50" cy="50" r="45" stroke="#6B2FB5" strokeWidth="3"
                    strokeDasharray="282.7" strokeDashoffset="0"
                    transform="rotate(-90 50 50)" strokeLinecap="round"/>
            <circle cx="50" cy="8" r="3" fill="#3D1670"/>
          </svg>
          <div className="clock__hours">72<small>Hours</small></div>
        </div>
        <div className="clock__regulator">UAE Data Office</div>
        <span className="clock__law">UAE Federal PDPL</span>
        <p className="clock__cite">Article 9 requires controller notification to the regulator within 72 hours where the breach is likely to result in risk to the rights of data subjects.</p>
      </div>

      <div className="clock">
        <div className="clock__dial">
          <svg viewBox="0 0 100 100" fill="none">
            <circle cx="50" cy="50" r="45" stroke="#DCCDEF" strokeWidth="2"/>
            <circle cx="50" cy="50" r="45" stroke="#6B2FB5" strokeWidth="3"
                    strokeDasharray="282.7" strokeDashoffset="0"
                    transform="rotate(-90 50 50)" strokeLinecap="round"/>
            <circle cx="50" cy="8" r="3" fill="#3D1670"/>
          </svg>
          <div className="clock__hours">72<small>Hours</small></div>
        </div>
        <div className="clock__regulator">EU / UK</div>
        <span className="clock__law">GDPR Art. 33</span>
        <p className="clock__cite">Notification to the supervisory authority within 72 hours of becoming aware. Where notification not made within 72 hours, accompanied by reasons for the delay.</p>
      </div>

    </div>

    <p style={{ marginTop: 32, fontSize: 14, lineHeight: 1.6, color: "var(--ink-soft)", maxWidth: "80ch" }}>
      <strong style={{ fontFamily: "var(--font-display)", fontWeight: 500, color: "var(--ink)" }}>Multi-jurisdiction matters most when the clocks don't agree.</strong> A KSA-headquartered group with India operations and EU data subjects faces three different clocks running concurrently — sometimes with materially different thresholds for what triggers notification at all. The retainer's job is to choreograph the notifications so the timing is right and the wording is consistent.
    </p>
  </div>
</section>


<section className="section section--alt" style={{ background: "rgba(239,230,248,0.4)" }}>
  <div className="container">
    <div className="sec-head reveal">
      <div>
        <span className="eyebrow">02 — Two halves, one engagement</span>
        <h2 className="display h2 sec-head__title mt-m">Done <em>before</em>. Done <em>during</em>.</h2>
      </div>
      <div className="sec-head__intro">
        <p>The retainer has two distinct phases. The first happens in the calm — the work that is impossible to do during a breach: tailoring playbooks to your environment, pre-vetting forensics partners, mapping internal contact trees. The second is the activation itself, where the pre-positioned work pays out.</p>
      </div>
    </div>

    <div className="split reveal">

      <div className="split__col split__col--prep">
        <div className="split__head">
          <span className="split__phase">Phase A · Pre-positioning</span>
          <h3 className="split__title">Done in <em style={{ fontStyle: "italic", color: "var(--violet)" }}>the calm</em></h3>
        </div>
        <p className="split__intro">Setup work completed within the first 4 — 6 weeks of engagement, before any incident has occurred. Refreshed annually or on material change.</p>
        <div className="split__list">
          <div className="split__item">
            <span className="split__item-num">A — 01</span>
            <div><h4>Environment briefing &amp; named lead</h4><p>Senior practitioner assigned, briefed on your data architecture, in-scope jurisdictions, internal contact tree, board reporting expectations.</p></div>
          </div>
          <div className="split__item">
            <span className="split__item-num">A — 02</span>
            <div><h4>Tailored response playbook</h4><p>Generic playbooks fail in real incidents. Yours is written to your systems, your jurisdictions, your sector, your board governance — not a template.</p></div>
          </div>
          <div className="split__item">
            <span className="split__item-num">A — 03</span>
            <div><h4>Communications templates</h4><p>Pre-drafted regulator notification skeletons, individual notification language, internal-leadership briefings, board-statement frameworks. Ready to populate when needed.</p></div>
          </div>
          <div className="split__item">
            <span className="split__item-num">A — 04</span>
            <div><h4>Forensics partner pre-vetting</h4><p>Forensics provider commercial terms pre-agreed (with one of three pre-vetted partners or your nominated firm). MSA executed; rate card known.</p></div>
          </div>
          <div className="split__item">
            <span className="split__item-num">A — 05</span>
            <div><h4>Regulator escalation paths</h4><p>SDAIA, UAE Data Office, India DPDP Board, ICO contact registries confirmed. Submission portal access verified. Sector-specific regulator overlays mapped.</p></div>
          </div>
          <div className="split__item">
            <span className="split__item-num">A — 06</span>
            <div><h4>Annual exercise / drill</h4><p>One tabletop drill per year (Tier 02 / 03). Runs through realistic scenario, identifies decision-tree gaps, rebuilds muscle memory in your team.</p></div>
          </div>
        </div>
      </div>

      <div className="split__col split__col--activation">
        <div className="split__head">
          <span className="split__phase">Phase B · Activation</span>
          <h3 className="split__title">Done in <em style={{ fontStyle: "italic", color: "var(--lavender)" }}>the moment</em></h3>
        </div>
        <p className="split__intro">When the hotline triggers. Senior practitioner on call within 60 minutes, lead activation within 4 hours, structured response from the first call onwards.</p>
        <div className="split__list">
          <div className="split__item">
            <span className="split__item-num">B — 01</span>
            <div><h4>First-hour intake &amp; severity</h4><p>Structured intake call. Initial severity rating, scope estimation, regulator-clock activation across affected jurisdictions, internal stakeholder cascade triggered.</p></div>
          </div>
          <div className="split__item">
            <span className="split__item-num">B — 02</span>
            <div><h4>Forensics coordination</h4><p>Pre-vetted forensics partner brought in within 4 hours. Scope, evidence preservation, chain of custody choreographed alongside investigation.</p></div>
          </div>
          <div className="split__item">
            <span className="split__item-num">B — 03</span>
            <div><h4>Regulator notification drafting</h4><p>Notification populated against pre-drafted skeleton. Multi-jurisdiction divergence handled; submission timing aligned to clock requirements.</p></div>
          </div>
          <div className="split__item">
            <span className="split__item-num">B — 04</span>
            <div><h4>Individual notification scoping</h4><p>Affected-individual scoping based on harm-likelihood threshold per jurisdiction. Notification language drafted; channel selected (email, SMS, post, public).</p></div>
          </div>
          <div className="split__item">
            <span className="split__item-num">B — 05</span>
            <div><h4>Communications support</h4><p>Internal leadership briefings, board statements, customer-facing messaging, media holding statements. Coordinated with your comms or external PR firm.</p></div>
          </div>
          <div className="split__item">
            <span className="split__item-num">B — 06</span>
            <div><h4>Post-incident lessons-learned</h4><p>Within 30 days of incident closure: written lessons-learned, playbook updates, regulator-relationship handover notes, re-positioning recommendations.</p></div>
          </div>
        </div>
      </div>

    </div>
  </div>
</section>


<section className="section approach">
  <div className="container">
    <div className="sec-head reveal">
      <div>
        <span className="eyebrow">03 — The first 72 hours</span>
        <h2 className="display h2 sec-head__title mt-m">Hour by hour, from <em>first call</em> to <em>filing</em>.</h2>
      </div>
      <div className="sec-head__intro">
        <p>What the response actually looks like, on the clock. The timing is indicative — every incident shifts depending on facts, scope and jurisdiction — but the choreography below is the standard template the response lead works from. Numbered milestones are the gates that have to clear before the next phase begins.</p>
      </div>
    </div>

    <div className="h72 reveal">
      <div className="h72__cell h72__cell--milestone">
        <div className="h72__hour">H+0<small>Activation</small></div>
        <h4 className="h72__title">Hotline call received</h4>
        <p className="h72__desc">Named lead reached within 60 minutes. Initial intake call scheduled. Internal activation cascade triggered.</p>
      </div>
      <div className="h72__cell">
        <div className="h72__hour">H+1<small>Assess</small></div>
        <h4 className="h72__title">Initial assessment</h4>
        <p className="h72__desc">Structured intake. What is known vs assumed. In-scope jurisdictions. Affected data categories.</p>
      </div>
      <div className="h72__cell h72__cell--milestone">
        <div className="h72__hour">H+4<small>Severity</small></div>
        <h4 className="h72__title">Severity rated, forensics in</h4>
        <p className="h72__desc">Severity tier set. Forensics partner activated. Regulator-clock countdown formally tracked from this point.</p>
      </div>
      <div className="h72__cell">
        <div className="h72__hour">H+12<small>Scope</small></div>
        <h4 className="h72__title">Initial scope established</h4>
        <p className="h72__desc">First-pass affected-individual count. Data categories confirmed. Notification draft begun.</p>
      </div>
      <div className="h72__cell h72__cell--milestone">
        <div className="h72__hour">H+24<small>Brief</small></div>
        <h4 className="h72__title">Stakeholder briefing</h4>
        <p className="h72__desc">Board, exec, legal, comms briefed against draft regulator notification. Customer comms held; preparing.</p>
      </div>
      <div className="h72__cell">
        <div className="h72__hour">H+48<small>Refine</small></div>
        <h4 className="h72__title">Notification refined</h4>
        <p className="h72__desc">Forensics findings integrated. Multi-jurisdiction divergence resolved. Individual notification scoping locked.</p>
      </div>
      <div className="h72__cell h72__cell--milestone">
        <div className="h72__hour">H+72<small>File</small></div>
        <h4 className="h72__title">Regulator notification filed</h4>
        <p className="h72__desc">Submitted to all in-scope regulators, on or before clock expiry. Individual notifications go out per the agreed channel.</p>
      </div>
    </div>

    <p style={{ marginTop: 32, fontSize: 14, lineHeight: 1.6, color: "rgba(245,239,232,0.65)", maxWidth: "80ch" }}>
      The 72-hour window is the maximum, not the target. Where facts permit and jurisdictions align, we file earlier — there is no benefit to running the clock down. Where the facts genuinely cannot be established within 72 hours, we file an initial notification with the available information and a documented timeline for follow-up filings. Both approaches are explicitly contemplated under GDPR Art. 33 and equivalent provisions in PDPL and DPDP guidance.
    </p>
  </div>
</section>


<section className="section">
  <div className="container">
    <div className="sec-head reveal">
      <div>
        <span className="eyebrow">04 — Three tiers</span>
        <h2 className="display h2 sec-head__title mt-m">Standby, active, <em>embedded</em>.</h2>
      </div>
      <div className="sec-head__intro">
        <p>The right tier depends on your risk surface, the maturity of your in-house security and privacy operations, and how willing you are to face an incident with a runbook written in real time. Pre-positioning costs less than activation; activation costs less than improvisation; improvisation costs more than the regulator's fine.</p>
      </div>
    </div>

    <div className="tier-band reveal">

      <div className="btier">
        <span className="btier__no">Tier 01 · Standby</span>
        <h3 className="btier__name">Glass-break retainer</h3>
        <div className="btier__retainer">SAR 36 — 48k <small>/ year</small></div>
        <div className="btier__activation">Activation: SAR 1,800 / hr (no included hours)</div>
        <p className="btier__desc">Pre-positioning only. Hotline access, named lead, basic playbook tailored to your environment. Activation hours billed in addition at the time of incident.</p>
        <ul className="btier__list">
          <li>24/7 hotline access &amp; named lead</li>
          <li>Tailored playbook (annual refresh)</li>
          <li>Communications template library</li>
          <li>Forensics partner pre-vetting</li>
          <li>1-hour annual review session</li>
        </ul>
      </div>

      <div className="btier btier--feature">
        <span className="btier__pop">Most common</span>
        <span className="btier__no">Tier 02 · Active</span>
        <h3 className="btier__name">Active response retainer</h3>
        <div className="btier__retainer">SAR 60 — 90k <small>/ year</small></div>
        <div className="btier__activation">Activation: 20 hours included; SAR 1,650 / hr after</div>
        <p className="btier__desc">The most common tier. Full pre-positioning plus 20 hours of activation time included annually — typically enough to absorb one incident response or two minor incidents without hourly billing kicking in.</p>
        <ul className="btier__list">
          <li>Everything in Tier 01</li>
          <li>20 activation hours included / year</li>
          <li>Annual tabletop drill (4 hours)</li>
          <li>Quarterly horizon refresh of playbook</li>
          <li>Pre-vetted forensics MSA executed</li>
          <li>Multi-jurisdiction notification choreography</li>
        </ul>
      </div>

      <div className="btier">
        <span className="btier__no">Tier 03 · Embedded</span>
        <h3 className="btier__name">Embedded readiness</h3>
        <div className="btier__retainer">SAR 120 — 180k <small>/ year</small></div>
        <div className="btier__activation">Activation: 60 hours included; SAR 1,500 / hr after</div>
        <p className="btier__desc">For multi-jurisdictional groups with a high-risk surface, regulated sector exposure, or recent breach history. Embedded readiness — full drill cycle, regulator-relationship pre-introduction, deep playbook integration with internal SOC and legal.</p>
        <ul className="btier__list">
          <li>Everything in Tier 02</li>
          <li>60 activation hours included / year</li>
          <li>Two annual tabletop drills (8 hours each)</li>
          <li>SOC integration &amp; alert-routing review</li>
          <li>Regulator pre-introduction (where appropriate)</li>
          <li>Sector-overlay playbooks (financial / health)</li>
          <li>Active investor / board reporting templates</li>
        </ul>
      </div>

    </div>

    <p style={{ marginTop: 32, fontSize: "13.5px", lineHeight: 1.6, color: "var(--ink-soft)", maxWidth: "80ch" }}>
      <strong style={{ fontFamily: "var(--font-display)", fontWeight: 500, color: "var(--ink)" }}>Activation hours during a live incident are billed in 30-minute increments.</strong> Tier-included hours roll over up to 25% if unused. Tier 01 has no included activation hours; the retainer fee covers readiness only. Forensics provider time is billed by the forensics provider directly — not absorbed in our retainer hours.
    </p>
  </div>
</section>


<section className="section section--alt" style={{ background: "rgba(239,230,248,0.4)" }}>
  <div className="container">
    <div className="sec-head reveal">
      <div>
        <span className="eyebrow">05 — What triggers a call</span>
        <h2 className="display h2 sec-head__title mt-m">Eight common <em>activation</em> events.</h2>
      </div>
      <div className="sec-head__intro">
        <p>Not every security event is a privacy breach. Not every privacy event triggers regulator notification. The retainer covers the events where the privacy clock starts running — and the answer to "is this notifiable?" is itself part of the activation work, not something you have to figure out before calling.</p>
      </div>
    </div>

    <div className="incident-grid reveal">
      <div className="incident">
        <svg className="incident__icon" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M16 4 L4 12 L16 20 L28 12 Z M4 12v8l12 8 12-8v-8M4 20l12 8M28 20l-12 8"/></svg>
        <h4 className="incident__title">Confirmed personal-data breach</h4>
        <p className="incident__desc">Unauthorised access, disclosure, alteration or loss of personal data — confirmed or strongly suspected.</p>
        <span className="incident__sla">Activate immediately</span>
      </div>
      <div className="incident">
        <svg className="incident__icon" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.4"><rect x="6" y="14" width="20" height="14" rx="2"/><path d="M10 14V9a6 6 0 0112 0v5"/><circle cx="16" cy="21" r="2"/></svg>
        <h4 className="incident__title">Ransomware with PII exposure</h4>
        <p className="incident__desc">Ransomware event where personal data is in scope of the encrypted or exfiltrated systems.</p>
        <span className="incident__sla">Activate within 4 hours</span>
      </div>
      <div className="incident">
        <svg className="incident__icon" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.4"><circle cx="11" cy="14" r="4"/><path d="M5 26c0-3.3 2.7-6 6-6s6 2.7 6 6M22 8l6 6-6 6M28 14H17"/></svg>
        <h4 className="incident__title">Insider exfiltration</h4>
        <p className="incident__desc">Internal actor — current or former — has exfiltrated personal data outside the controller perimeter.</p>
        <span className="incident__sla">Activate immediately</span>
      </div>
      <div className="incident">
        <svg className="incident__icon" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.4"><rect x="6" y="6" width="14" height="22" rx="2"/><path d="M10 24h6M22 14l6 4M22 18l6-4"/></svg>
        <h4 className="incident__title">Lost / stolen device</h4>
        <p className="incident__desc">Laptop, phone, hard drive lost or stolen with personal data in scope. Encryption-state assessment is the first question.</p>
        <span className="incident__sla">Activate within 12 hours</span>
      </div>
      <div className="incident">
        <svg className="incident__icon" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M6 8h20M6 16h20M6 24h12M22 22l4 4M26 22l-4 4"/></svg>
        <h4 className="incident__title">Vendor / sub-processor breach</h4>
        <p className="incident__desc">Upstream vendor reports a breach. Your controller obligations to your data subjects are still triggered.</p>
        <span className="incident__sla">Activate within 4 hours</span>
      </div>
      <div className="incident">
        <svg className="incident__icon" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.4"><rect x="6" y="6" width="20" height="20" rx="2"/><path d="M11 11h10M11 16h10M11 21h6"/></svg>
        <h4 className="incident__title">Regulator letter received</h4>
        <p className="incident__desc">Inquiry, complaint or formal proceedings letter from a privacy regulator. Response timing is regulator-set.</p>
        <span className="incident__sla">Activate immediately</span>
      </div>
      <div className="incident">
        <svg className="incident__icon" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.4"><circle cx="16" cy="16" r="12"/><path d="M16 8v8l4 4M11 6L9 8M21 6l2 2"/></svg>
        <h4 className="incident__title">DSR deluge</h4>
        <p className="incident__desc">Sudden surge in Data Subject Requests (often following bad press, breach disclosure, or activist campaign). SLA risk.</p>
        <span className="incident__sla">Activate within 24 hours</span>
      </div>
      <div className="incident">
        <svg className="incident__icon" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.4"><circle cx="16" cy="16" r="12"/><path d="M16 11v5M16 19v.5"/></svg>
        <h4 className="incident__title">Unsure — call us first</h4>
        <p className="incident__desc">If you are not sure whether something is notifiable, that itself is the trigger. The first 30 minutes of analysis is what the retainer is for.</p>
        <span className="incident__sla">No threshold</span>
      </div>
    </div>
  </div>
</section>


<section className="section">
  <div className="container">
    <div className="sec-head reveal">
      <div>
        <span className="eyebrow">06 — Scope boundaries</span>
        <h2 className="display h2 sec-head__title mt-m">What the retainer <em>does not</em> cover.</h2>
      </div>
      <div className="sec-head__intro">
        <p>Honest scope boundaries agreed in the engagement letter. The retainer is privacy-incident response, not full-spectrum security operations or primary legal counsel. Here is what sits outside the line.</p>
      </div>
    </div>

    <div className="boundary-list reveal">
      <div className="boundary">
        <span className="boundary__no">N — 01</span>
        <div>
          <h3 className="boundary__title">Cybersecurity SOC operations</h3>
          <p className="boundary__desc">We do not run your Security Operations Centre. Detection, monitoring, alert triage and threat hunting are your SOC's job (or your MSSP's). The retainer activates from a confirmed or suspected privacy event, not from a generic security alert.</p>
        </div>
      </div>
      <div className="boundary">
        <span className="boundary__no">N — 02</span>
        <div>
          <h3 className="boundary__title">Forensics provider</h3>
          <p className="boundary__desc">We coordinate forensics; we do not perform digital forensics. A pre-vetted forensics partner is engaged at activation (or your nominated firm). Their fees are billed by them directly — never absorbed into our retainer hours.</p>
        </div>
      </div>
      <div className="boundary">
        <span className="boundary__no">N — 03</span>
        <div>
          <h3 className="boundary__title">Primary legal counsel</h3>
          <p className="boundary__desc">We provide privacy-domain advisory and regulator-facing drafting. Legal opinion as primary counsel — including litigation strategy, regulatory defence positioning and insurance-coverage advice — sits with your in-house or external lawyers.</p>
        </div>
      </div>
      <div className="boundary">
        <span className="boundary__no">N — 04</span>
        <div>
          <h3 className="boundary__title">PR / external comms execution</h3>
          <p className="boundary__desc">We draft and review communications. Execution — media outreach, statement distribution, social-media response — sits with your PR firm or in-house comms function. We coordinate with them; we do not replace them.</p>
        </div>
      </div>
      <div className="boundary">
        <span className="boundary__no">N — 05</span>
        <div>
          <h3 className="boundary__title">Unlimited activation</h3>
          <p className="boundary__desc">Each tier has a defined activation-hour bucket. Beyond the bucket, hours are billed at the tier's hourly rate. There is no scenario in which we walk away mid-incident over hours; there is also no scenario in which "unlimited" is the actual deal.</p>
        </div>
      </div>
      <div className="boundary">
        <span className="boundary__no">N — 06</span>
        <div>
          <h3 className="boundary__title">Insurance claims management</h3>
          <p className="boundary__desc">Where you carry cyber / privacy insurance, we work with your broker and panel counsel under their direction — but we do not manage the claim, certify damages, or substitute for the insurer's appointed advisors.</p>
        </div>
      </div>
    </div>
  </div>
</section>


<section className="section section--alt" style={{ background: "rgba(239,230,248,0.4)" }}>
  <div className="container">
    <div className="sec-head reveal">
      <div>
        <span className="eyebrow">07 — Common questions</span>
        <h2 className="display h2 sec-head__title mt-m">Things people <em>ask</em> before signing.</h2>
      </div>
      <div className="sec-head__intro">
        <p>Common questions about how the retainer activates, what counts as a trigger, and what happens if it never gets used. If yours is not here, the intake form below is the right place — a senior member of the practice will respond within one working day.</p>
      </div>
    </div>

    <div className="faq-list reveal">
      <div className="faq">
        <div className="faq__q">What actually activates the retainer?<span className="faq__sign">＋</span></div>
        <div className="faq__a">A call to the 24/7 hotline by a named contact on your engagement letter, confirming an active or suspected privacy incident. The threshold is deliberately low — "we think this might be a breach" is a valid trigger. Triage is part of the activation work; you do not have to be sure something is notifiable before calling. Hours start from the moment the lead picks up.</div>
      </div>
      <div className="faq">
        <div className="faq__q">Can we test the retainer with a drill?<span className="faq__sign">＋</span></div>
        <div className="faq__a">Yes — and we strongly recommend it. Tier 02 includes an annual tabletop drill (4 hours); Tier 03 includes two (8 hours each). Drills run a realistic scenario, exercise your decision tree, surface gaps in the playbook, and rebuild muscle memory in your team. The point is not to pass — it is to find what doesn't work in the calm, not in the panic.</div>
      </div>
      <div className="faq">
        <div className="faq__q">What if it's unclear whether the event is even a breach?<span className="faq__sign">＋</span></div>
        <div className="faq__a">That is the most common activation pattern. Many incidents start as "we noticed something odd" rather than "we have confirmed a breach." The first 30 — 90 minutes of activation work is spent answering the threshold question — is this notifiable, in which jurisdictions, against which clock. If the answer comes back "no breach," activation closes with a written note and minimal hours consumed.</div>
      </div>
      <div className="faq">
        <div className="faq__q">How does multi-jurisdiction notification actually work?<span className="faq__sign">＋</span></div>
        <div className="faq__a">Each in-scope jurisdiction is treated independently for its own clock and threshold, then choreographed for consistency. A typical multi-jurisdiction filing might involve SDAIA (KSA), DPDP Board (India), UAE Data Office and a UK ICO submission — different portals, different language, different threshold tests, but consistent factual narrative. We draft each notification against the regulator-specific template and submit on the right clock.</div>
      </div>
      <div className="faq">
        <div className="faq__q">What if our existing legal counsel wants to lead the response?<span className="faq__sign">＋</span></div>
        <div className="faq__a">That is a common and welcome arrangement. The retainer can run under attorney-client privilege when your counsel is engaged at activation — we work as their privacy-domain advisor, with the legal-strategy decisions remaining with them. The engagement letter contemplates this model; activation just routes through your counsel's instructions rather than directly to your operational team.</div>
      </div>
      <div className="faq">
        <div className="faq__q">Can we have multiple incidents in the same year?<span className="faq__sign">＋</span></div>
        <div className="faq__a">Yes — the retainer covers as many activations as occur in the year. Activation hours draw from the included pool first; once exhausted, hours bill at the tier's hourly rate. There is no per-incident limit. Where a year has been particularly active, the post-year review usually leads to a tier step-up — that is the right response, not absorbing extreme hour overruns at the existing tier.</div>
      </div>
      <div className="faq">
        <div className="faq__q">What happens if we never have an incident?<span className="faq__sign">＋</span></div>
        <div className="faq__a">The retainer fee paid for readiness — that is the deliverable, regardless of activation. The pre-positioning work, drills, playbook refreshes and forensics MSA execution all happen whether or not an incident occurs. Some clients renew for five consecutive years without a single notifiable activation. The argument for the retainer is the same in year five as in year one: the cost of having it is materially smaller than the cost of trying to assemble it during an incident.</div>
      </div>
      <div className="faq">
        <div className="faq__q">How does this fit alongside DPOaaS or an Advisory Retainer?<span className="faq__sign">＋</span></div>
        <div className="faq__a">It complements both. DPOaaS handles the standing privacy function — operations, oversight, board reporting. An Advisory Retainer handles ongoing senior advisory for an in-house DPO. The Breach Response Retainer is specifically the incident-readiness layer. Many clients on Tier 02 or 03 of DPOaaS also carry a Breach Response Retainer at Tier 01 or 02, and the engagement letter cross-references the two so activation handoff is seamless.</div>
      </div>
    </div>
  </div>
</section>


<section className="section">
  <div className="container">
    <div className="sec-head reveal">
      <div>
        <span className="eyebrow">08 — Pre-position</span>
        <h2 className="display h2 sec-head__title mt-m">Get the playbook written <em>before</em> you need it.</h2>
      </div>
      <div className="sec-head__intro">
        <p>A senior member of the practice will respond within one working day with a proposed scoping call. Submissions go to a practitioner — never a sales desk. <strong style={{ color: "var(--ink)" }}>If you are in an active incident now, do not use this form — call your existing breach response contacts. If you do not have any, contact us directly.</strong></p>
      </div>
    </div>

    <form className="form reveal" id="breachForm" style={{ maxWidth: 920 }}>
      <div className="form__row">
        <div className="form__field">
          <label htmlFor="b-name">Full name</label>
          <input type="text" id="b-name" name="name" required />
        </div>
        <div className="form__field">
          <label htmlFor="b-org">Organisation</label>
          <input type="text" id="b-org" name="organisation" required />
        </div>
      </div>
      <div className="form__row">
        <div className="form__field">
          <label htmlFor="b-role">Your role</label>
          <input type="text" id="b-role" name="role" placeholder="DPO · CISO · GC · CEO · CRO" />
        </div>
        <div className="form__field">
          <label htmlFor="b-email">Work email</label>
          <input type="email" id="b-email" name="email" required />
        </div>
      </div>
      <div className="form__row">
        <div className="form__field">
          <label htmlFor="b-tier">Indicative tier</label>
          <select id="b-tier" name="tier" required>
            <option value="">Select…</option>
            <option>Tier 01 — Standby (SAR 36 — 48k / yr)</option>
            <option>Tier 02 — Active (SAR 60 — 90k / yr, 20 incl. hrs)</option>
            <option>Tier 03 — Embedded (SAR 120 — 180k / yr, 60 incl. hrs)</option>
            <option>Not yet sure — recommend during scoping</option>
          </select>
        </div>
        <div className="form__field">
          <label htmlFor="b-jurisdictions">Jurisdictions in scope</label>
          <select id="b-jurisdictions" name="jurisdictions" required>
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
          <label htmlFor="b-driver">Primary driver</label>
          <select id="b-driver" name="driver">
            <option value="">Select…</option>
            <option>Pre-positioning — no recent incidents</option>
            <option>Recent near-miss / minor event</option>
            <option>Recent breach — strengthening readiness</option>
            <option>Board / audit committee mandate</option>
            <option>Insurance carrier requirement</option>
            <option>Pre-IPO / acquisition diligence readiness</option>
            <option>Other (specify in brief)</option>
          </select>
        </div>
        <div className="form__field">
          <label htmlFor="b-existing">Existing arrangement</label>
          <select id="b-existing" name="existing">
            <option value="">Select…</option>
            <option>No formal breach response capability</option>
            <option>Internal SOC, no privacy-side capability</option>
            <option>Cyber response retainer, no privacy overlay</option>
            <option>Ad-hoc with multiple firms</option>
            <option>Existing retainer, considering switching</option>
          </select>
        </div>
      </div>
      <div className="form__row">
        <div className="form__field">
          <label htmlFor="b-data">Highest-risk data category in scope</label>
          <select id="b-data" name="data">
            <option value="">Select…</option>
            <option>Standard personal data only</option>
            <option>Financial / payment data</option>
            <option>Health / medical data</option>
            <option>Children's data</option>
            <option>Sensitive-category (race, religion, biometric, etc.)</option>
            <option>Multiple sensitive categories</option>
          </select>
        </div>
        <div className="form__field">
          <label htmlFor="b-start">Preferred start window</label>
          <select id="b-start" name="start">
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
          <label htmlFor="b-brief">Brief the practice</label>
          <textarea id="b-brief" name="brief" placeholder="A few lines on the data architecture, the regulator surface, what's driving the timing, and any incident history we should know about." rows="5"></textarea>
        </div>
      </div>
      <button type="submit" className="btn btn--primary form__submit">Brief the practice
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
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
      <h2 className="cta-band__title">The right time to position is <em>not</em> after the breach.</h2>
      <div>
        <p className="cta-band__intro">A 30-minute scoping call costs nothing. We will tell you honestly which tier is the right fit, whether your existing arrangements have material gaps, and what an annual exercise would look like — pre-positioning is a disciplined exercise, and we'd rather you have it done well than have it done quickly.</p>
        <Link href="/contact" className="btn btn--primary">Schedule a call <span className="btn__arrow"></span></Link>
      </div>
    </div>
  </div>
</section>


    </>
  );
}
