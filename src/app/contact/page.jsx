"use client";

import { useEffect } from "react";
import "./styles.scss";

export default function ContactPage() {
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
    const form = document.querySelector("#contactForm");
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
    <div className="page-intro__crumb">Contact · Brief the practice</div>
    <h1 className="page-intro__title display reveal">Tell us about the <em>regulator</em> you are preparing for.</h1>
    <p className="page-intro__lede reveal">A senior member of the practice will respond within one working day. First conversations are scoping calls — not sales calls. We want to understand the jurisdiction, the risk surface, and what the regulator-facing artefact has to defend before we propose anything.</p>
  </div>
</section>


<section className="section">
  <div className="container">
    <div className="contact-grid">

      
      <div className="contact-info reveal">
        <div className="contact-info__block">
          <h5>01 — Riyadh head office</h5>
          <p>Veltrixair Privacy Unit<br />King Fahd District, Riyadh<br />Kingdom of Saudi Arabia</p>
        </div>
        <div className="contact-info__block">
          <h5>02 — India practice office</h5>
          <p>Veltrixair Privacy Unit<br />Bengaluru / Mumbai delivery presence<br />India DPDP Act 2023 advisory</p>
        </div>
        <div className="contact-info__block">
          <h5>03 — Email the practice</h5>
          <p><a href="mailto:info@veltrixair.com">info@veltrixair.com</a></p>
        </div>
        <div className="contact-info__block">
          <h5>04 — Careers</h5>
          <p><a href="mailto:careers@veltrixair.com">careers@veltrixair.com</a></p>
        </div>
        <div className="contact-info__block">
          <h5>05 — Working hours</h5>
          <p>Sunday – Thursday · 09:00 – 18:00 AST<br />Monday – Friday · 09:30 – 18:30 IST</p>
        </div>
        <div className="contact-info__block">
          <h5>06 — Regulator response</h5>
          <p>For active breach notifications or regulator queries on existing engagements, mark the email <em>"Priority — Regulator Response"</em> and a senior counsel will respond within four working hours.</p>
        </div>
      </div>

      
      <form className="form reveal" id="contactForm">
        <div className="form__row">
          <div className="form__field">
            <label htmlFor="name">Full name</label>
            <input type="text" id="name" name="name" required />
          </div>
          <div className="form__field">
            <label htmlFor="company">Organisation</label>
            <input type="text" id="company" name="company" required />
          </div>
        </div>
        <div className="form__row">
          <div className="form__field">
            <label htmlFor="email">Work email</label>
            <input type="email" id="email" name="email" required />
          </div>
          <div className="form__field">
            <label htmlFor="phone">Phone</label>
            <input type="tel" id="phone" name="phone" />
          </div>
        </div>
        <div className="form__row">
          <div className="form__field">
            <label htmlFor="role">Your role</label>
            <input type="text" id="role" name="role" placeholder="DPO · CISO · GC · CEO" />
          </div>
          <div className="form__field">
            <label htmlFor="jurisdiction">Primary jurisdiction</label>
            <select id="jurisdiction" name="jurisdiction">
              <option value="">Select…</option>
              <option>KSA — Saudi Arabia PDPL</option>
              <option>UAE — Federal PDPL</option>
              <option>India — DPDP Act 2023</option>
              <option>Qatar / Kuwait / Bahrain</option>
              <option>EU / UK — GDPR</option>
              <option>Multi-jurisdiction</option>
            </select>
          </div>
        </div>
        <div className="form__row">
          <div className="form__field form__field--full">
            <label htmlFor="service">Service of interest</label>
            <select id="service" name="service">
              <option value="">Select…</option>
              <option>Privacy Readiness &amp; Compliance Assessment</option>
              <option>Data Discovery &amp; Privacy Mapping</option>
              <option>Privacy Impact &amp; Risk Assessments (DPIA / PIA / TIA)</option>
              <option>Privacy Program Design &amp; Implementation</option>
              <option>Privacy Operations &amp; Controls</option>
              <option>Regulatory Advisory &amp; DPO-as-a-Service</option>
              <option>Not yet sure — exploratory call</option>
            </select>
          </div>
        </div>
        <div className="form__row">
          <div className="form__field form__field--full">
            <label htmlFor="message">Brief the practice</label>
            <textarea id="message" name="message" placeholder="A few lines on the program, the regulator surface, and what you are working towards."></textarea>
          </div>
        </div>
        <button type="submit" className="btn btn--primary form__submit">Send brief
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
        </button>
        <p style={{ marginTop: 18, fontFamily: "var(--font-mono)", fontSize: "10.5px", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--ink-soft)" }}>
          Submissions are reviewed by a senior member of the practice. We do not pass enquiries to a sales desk.
        </p>
      </form>

    </div>
  </div>
</section>


<section className="section section--alt">
  <div className="container">
    <div className="sec-head reveal">
      <div>
        <span className="eyebrow">07 — What happens next</span>
        <h2 className="display h2 sec-head__title mt-m">From brief to <em>engaged</em>.</h2>
      </div>
      <div className="sec-head__intro">
        <p>The first three steps are deliberately structured. We do not propose scope until we understand the regulator surface — and we do not accept engagements we cannot deliver to the standard the practice holds.</p>
      </div>
    </div>

    <div className="two-col reveal">
      <div className="two-col__list">
        <div className="two-col__item">
          <h4>Step 01 — Acknowledgement (within 1 working day)</h4>
          <p>A senior member of the practice acknowledges the brief, confirms the jurisdiction in scope, and proposes a 30-minute scoping call.</p>
        </div>
        <div className="two-col__item">
          <h4>Step 02 — Scoping call (no charge)</h4>
          <p>We listen first. The call is for us to understand what the regulator-facing artefact actually has to defend — and whether the practice is the right fit. Not every brief becomes an engagement.</p>
        </div>
      </div>
      <div className="two-col__list">
        <div className="two-col__item">
          <h4>Step 03 — Written proposal (within 5 working days)</h4>
          <p>If the engagement is a fit, you receive a written proposal: scope, named practice lead, deliverable list, timeline, fees and the regulator standard the work will be benchmarked against.</p>
        </div>
        <div className="two-col__item">
          <h4>Step 04 — Engagement letter &amp; kick-off</h4>
          <p>Standard engagement letter, NDA where required, named DPO sign-off if the mandate includes DPOaaS — and a defined start date. No multi-week procurement loops.</p>
        </div>
      </div>
    </div>
  </div>
</section>


    </>
  );
}
