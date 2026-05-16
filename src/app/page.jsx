"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function Home() {
  const pathname = usePathname();

  const scrollIfSame = (path) => () => {
    if (pathname === path) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  };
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
    const counters = document.querySelectorAll("[data-counter]");
    if (!counters.length || !("IntersectionObserver" in window)) return;
    const animate = (el) => {
      const target = parseInt(el.dataset.counter || "0", 10);
      const suffix = el.dataset.suffix || "";
      const duration = 1400;
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.floor(eased * target) + suffix;
        if (p < 1) requestAnimationFrame(tick);
        else el.textContent = String(target) + suffix;
      };
      requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animate(entry.target);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.6 }
    );
    counters.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const form = document.querySelector(".form");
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
      {/*=========== HERO ===========*/}
      <section className="hero">
        <div className="container">
          <div className="hero__grid">
            <div>
              <div className="hero__chips reveal">
                <Link className="chip" href="/dpdp-act" onClick={scrollIfSame("/dpdp-act")}>
                  DPDPA 2023
                </Link>
                <Link className="chip" href="/ksa-pdpl" onClick={scrollIfSame("/ksa-pdpl")}>
                  KSA PDPL
                </Link>
                <Link className="chip" href="/uae-pdpl" onClick={scrollIfSame("/uae-pdpl")}>
                  UAE PDPL
                </Link>
                <Link className="chip" href="/gdpr" onClick={scrollIfSame("/gdpr")}>
                  GDPR
                </Link>
                <span className="chip">ISO 27701</span>
              </div>
              <h1 className="display h1 hero__title reveal">
                Privacy that holds up under <em>scrutiny.</em>
              </h1>
              <p className="lede hero__lede reveal">
                We design, deploy and operate defensible privacy programs for enterprises across KSA, the GCC and India — the kind that survive regulator audits, board reviews and acquisition diligence.
              </p>
              <div className="hero__cta reveal">
                <Link href="/services" className="btn btn--primary" onClick={scrollIfSame("/services")}>
                  Explore services <span className="btn__arrow"></span>
                </Link>
                <Link href="/readiness-review" className="btn btn--ghost" onClick={scrollIfSame("/readiness-review")}>
                  Book a readiness review
                </Link>
              </div>
            </div>
          </div>

          <div className="hero__meta reveal">
            <div className="hero__meta-item">
              <h4>
                <span data-counter="6" data-suffix="+">
                  0
                </span>
              </h4>
              <p>
                Regulated jurisdictions covered — DPDPA, KSA PDPL, UAE PDPL, Bahrain, Qatar, Kuwait, GDPR.
              </p>
            </div>
            <div className="hero__meta-item">
              <h4>
                <span data-counter="40" data-suffix="+">
                  0
                </span>
              </h4>
              <p>Privacy advisory engagements delivered across regulated industries since inception.</p>
            </div>
            <div className="hero__meta-item">
              <h4>
                <span data-counter="100" data-suffix="%">
                  0
                </span>
              </h4>
              <p>Of programs delivered with full Record of Processing, DPIA library and breach playbook.</p>
            </div>
          </div>
        </div>

        {/*Background visual: concentric privacy mark*/}
        <svg
          className="hero__visual"
          viewBox="0 0 540 540"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="hg" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#A77BE8" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#A77BE8" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="270" cy="270" r="268" stroke="#A77BE8" strokeWidth="0.6" strokeDasharray="2 4" opacity="0.5" />
          <circle cx="270" cy="270" r="220" stroke="#A77BE8" strokeWidth="0.6" opacity="0.5" />
          <circle cx="270" cy="270" r="170" stroke="#6B2FB5" strokeWidth="0.8" opacity="0.5" />
          <circle cx="270" cy="270" r="120" stroke="#6B2FB5" strokeWidth="1" opacity="0.6" />
          <circle cx="270" cy="270" r="70" fill="url(#hg)" />
          <circle cx="270" cy="270" r="40" stroke="#3D1670" strokeWidth="1.2" />
          <circle cx="270" cy="270" r="6" fill="#3D1670" />
          <line
            x1="50"
            y1="270"
            x2="490"
            y2="270"
            stroke="#A77BE8"
            strokeWidth="0.4"
            opacity="0.4"
            strokeDasharray="1 6"
          />
          <line
            x1="270"
            y1="50"
            x2="270"
            y2="490"
            stroke="#A77BE8"
            strokeWidth="0.4"
            opacity="0.4"
            strokeDasharray="1 6"
          />
        </svg>
      </section>

      {/*=========== TICKER ===========*/}
      <div className="ticker">
        <div className="ticker__track">
          <Link className="ticker__item" href="/dpdp-act" onClick={scrollIfSame("/dpdp-act")}>
            DPDPA 2023
          </Link>
          <Link className="ticker__item" href="/ksa-pdpl" onClick={scrollIfSame("/ksa-pdpl")}>
            KSA PDPL
          </Link>
          <Link className="ticker__item" href="/uae-pdpl" onClick={scrollIfSame("/uae-pdpl")}>
            UAE PDPL
          </Link>
          <Link className="ticker__item" href="/child-safety" onClick={scrollIfSame("/child-safety")}>
            UAE Child Digital Safety
          </Link>
          <Link className="ticker__item" href="/gdpr" onClick={scrollIfSame("/gdpr")}>
            GDPR
          </Link>
          <Link className="ticker__item" href="/gcc-laws" onClick={scrollIfSame("/gcc-laws")}>
            Qatar PDPPL
          </Link>
          <Link className="ticker__item" href="/gcc-laws" onClick={scrollIfSame("/gcc-laws")}>
            Bahrain PDPL
          </Link>
          <Link className="ticker__item" href="/gcc-laws" onClick={scrollIfSame("/gcc-laws")}>
            Kuwait Data Protection
          </Link>
          <span className="ticker__item">ISO 27701</span>
          {/*duplicate for seamless loop*/}
          <Link className="ticker__item" href="/dpdp-act" onClick={scrollIfSame("/dpdp-act")}>
            DPDPA 2023
          </Link>
          <Link className="ticker__item" href="/ksa-pdpl" onClick={scrollIfSame("/ksa-pdpl")}>
            KSA PDPL
          </Link>
          <Link className="ticker__item" href="/uae-pdpl" onClick={scrollIfSame("/uae-pdpl")}>
            UAE PDPL
          </Link>
          <Link className="ticker__item" href="/child-safety" onClick={scrollIfSame("/child-safety")}>
            UAE Child Digital Safety
          </Link>
          <Link className="ticker__item" href="/gdpr" onClick={scrollIfSame("/gdpr")}>
            GDPR
          </Link>
          <Link className="ticker__item" href="/gcc-laws" onClick={scrollIfSame("/gcc-laws")}>
            Qatar PDPPL
          </Link>
          <Link className="ticker__item" href="/gcc-laws" onClick={scrollIfSame("/gcc-laws")}>
            Bahrain PDPL
          </Link>
          <Link className="ticker__item" href="/gcc-laws" onClick={scrollIfSame("/gcc-laws")}>
            Kuwait Data Protection
          </Link>
          <span className="ticker__item">ISO 27701</span>
        </div>
      </div>

      {/*=========== SERVICES OVERVIEW ===========*/}
      <section className="section">
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">02 — What we do</span>
              <h2 className="display h2 sec-head__title mt-m">
                Six pillars. One <em>defensible</em> program.
              </h2>
            </div>
            <div className="sec-head__intro">
              <p>
                Our practice is organised around six interlocking pillars — from regulatory readiness through to the operational controls that keep a program running between audits. Each is delivered to a documented standard, with deliverables that survive external review.
              </p>
            </div>
          </div>

          <div className="services-grid reveal">
            <Link className="service" href="/services#pillar-1">
              <span className="service__no">01</span>
              <h3 className="service__title">Privacy Readiness & Compliance Assessment</h3>
              <p className="service__desc">
                Maturity assessments, multi-jurisdiction audits and regulator-ready reviews — anchored to a prioritised remediation roadmap your board will actually approve.
              </p>
              <ul className="service__list">
                <li>Privacy maturity & gap analysis</li>
                <li>Multi-jurisdiction compliance audits</li>
                <li>Cross-border data transfer review</li>
              </ul>
              <span className="service__link" aria-hidden="true">
                →
              </span>
            </Link>

            <Link className="service" href="/services#pillar-2">
              <span className="service__no">02</span>
              <h3 className="service__title">Data Discovery & Privacy Mapping</h3>
              <p className="service__desc">
                You cannot defend what you cannot see. We inventory every personal data flow, system, vendor and legacy archive — and put it into a Record of Processing your DPO can keep current.
              </p>
              <ul className="service__list">
                <li>Personal data inventory & classification</li>
                <li>Record of Processing Activities (RoPA)</li>
                <li>Shadow IT & legacy data discovery</li>
              </ul>
              <span className="service__link" aria-hidden="true">
                →
              </span>
            </Link>

            <Link className="service" href="/services#pillar-3">
              <span className="service__no">03</span>
              <h3 className="service__title">Privacy Impact & Risk Assessments</h3>
              <p className="service__desc">
                DPIAs, PIAs and Transfer Impact Assessments built to the standard your regulator expects — not the cut-down templates floating around the internet.
              </p>
              <ul className="service__list">
                <li>Data Protection Impact Assessments</li>
                <li>Transfer Impact Assessments (TIA)</li>
                <li>Vendor & third-party risk assessments</li>
              </ul>
              <span className="service__link" aria-hidden="true">
                →
              </span>
            </Link>

            <Link className="service" href="/services#pillar-4">
              <span className="service__no">04</span>
              <h3 className="service__title">Privacy Program Design & Implementation</h3>
              <p className="service__desc">
                End-to-end program build — governance framework, operating model, policies, procedures and the training plan that embeds privacy into how your business actually works.
              </p>
              <ul className="service__list">
                <li>Privacy governance framework</li>
                <li>Policies, procedures & operating model</li>
                <li>Privacy training & awareness</li>
              </ul>
              <span className="service__link" aria-hidden="true">
                →
              </span>
            </Link>

            <Link className="service" href="/services#pillar-5">
              <span className="service__no">05</span>
              <h3 className="service__title">Privacy Operations & Controls</h3>
              <p className="service__desc">
                The day-to-day machinery — privacy notices, consent, DSR handling, breach response, Privacy by Design and cookie compliance — wired into your tools and run to SLA.
              </p>
              <ul className="service__list">
                <li>Consent management & DSR handling</li>
                <li>Breach detection & notification</li>
                <li>Privacy by Design integration</li>
              </ul>
              <span className="service__link" aria-hidden="true">
                →
              </span>
            </Link>

            <Link className="service" href="/services#pillar-6">
              <span className="service__no">06</span>
              <h3 className="service__title">Regulatory Advisory & Ongoing Support</h3>
              <p className="service__desc">
                A standing advisory relationship — regulatory horizon-scanning, compliance monitoring and DPO-as-a-Service for organisations that need senior privacy oversight without full-time hire.
              </p>
              <ul className="service__list">
                <li>Regulatory change monitoring</li>
                <li>Compliance monitoring & reporting</li>
                <li>DPO-as-a-Service (DPOaaS)</li>
              </ul>
              <span className="service__link" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/*=========== APPROACH ===========*/}
      <section className="section approach">
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">03 — How we work</span>
              <h2 className="display h2 sec-head__title mt-m">
                A method, <em>not</em> a checklist.
              </h2>
            </div>
            <div className="sec-head__intro">
              <p>
                Templates do not pass audits. Our delivery method moves from regulatory diagnosis through controlled execution — every output mapped to a clause, every clause mapped to a control owner.
              </p>
            </div>
          </div>

          <div className="steps reveal">
            <div className="step">
              <span className="step__no">PHASE 01</span>
              <h4 className="step__title">Diagnose</h4>
              <p className="step__desc">
                Maturity assessment against the regulations that apply to you, scored against a 5-level model with a regulator-style finding register.
              </p>
            </div>
            <div className="step">
              <span className="step__no">PHASE 02</span>
              <h4 className="step__title">Design</h4>
              <p className="step__desc">
                Governance framework, operating model and remediation roadmap — sequenced to clear material risk first, defensibility next, optimisation last.
              </p>
            </div>
            <div className="step">
              <span className="step__no">PHASE 03</span>
              <h4 className="step__title">Deploy</h4>
              <p className="step__desc">
                Implementation of policies, controls, consent and DSR machinery, with control-owner training and a documented evidence trail.
              </p>
            </div>
            <div className="step">
              <span className="step__no">PHASE 04</span>
              <h4 className="step__title">Defend</h4>
              <p className="step__desc">
                Standing advisory, regulatory monitoring and DPO support — keeping the program current, audited and ready for inspection.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/*=========== INDUSTRIES ===========*/}
      <section className="section">
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">04 — Industries</span>
              <h2 className="display h2 sec-head__title mt-m">
                Where we are <em>fluent.</em>
              </h2>
            </div>
            <div className="sec-head__intro">
              <p>
                Privacy law is universal; the operational reality is not. We bring sector-specific playbooks for the industries where personal data sits at the heart of the business model.
              </p>
            </div>
          </div>

          <div className="industries-grid reveal">
            <a href="/industries#healthcare" className="industry">
              <svg className="industry__icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.4">
                <path d="M24 8v32M8 24h32" />
                <circle cx="24" cy="24" r="20" />
              </svg>
              <h3 className="industry__title">Healthcare</h3>
              <p className="industry__desc">
                Patient data, clinical systems, telehealth and cross-border medical records — built to PDPL, DPDPA and HIPAA-aligned standards.
              </p>
              <span className="industry__tag">Hospitals · Pharma · Telehealth</span>
            </a>
            <a href="/industries#publication" className="industry">
              <svg className="industry__icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.4">
                <rect x="8" y="8" width="32" height="32" />
                <path d="M14 16h20M14 24h20M14 32h12" />
              </svg>
              <h3 className="industry__title">Publication</h3>
              <p className="industry__desc">
                Subscriber data, ad-tech, contributor agreements and editorial source protection — across digital, print and audio platforms.
              </p>
              <span className="industry__tag">News · Publishing · Media</span>
            </a>
            <a href="/industries#education" className="industry">
              <svg className="industry__icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.4">
                <path d="M24 12 4 22l20 10 20-10z" />
                <path d="M14 27v9c0 2 4 4 10 4s10-2 10-4v-9" />
              </svg>
              <h3 className="industry__title">Education & E-Learning</h3>
              <p className="industry__desc">
                Minor data, learning analytics and parental consent — engineered to UAE Child Digital Safety, DPDPA and FERPA-class requirements.
              </p>
              <span className="industry__tag">K-12 · Higher Ed · EdTech</span>
            </a>
            <a href="/industries#hospitality" className="industry">
              <svg className="industry__icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.4">
                <path d="M6 36V20l18-12 18 12v16" />
                <path d="M14 36V26h20v10" />
              </svg>
              <h3 className="industry__title">Hospitality</h3>
              <p className="industry__desc">
                Reservation systems, loyalty programs, biometric access and guest analytics — across multi-property, multi-jurisdiction operations.
              </p>
              <span className="industry__tag">Hotels · F&B · Tourism</span>
            </a>
            <a href="/industries#commercial" className="industry">
              <svg className="industry__icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.4">
                <rect x="6" y="14" width="36" height="26" />
                <path d="M16 14V8h16v6" />
                <path d="M6 22h36" />
              </svg>
              <h3 className="industry__title">Commercial</h3>
              <p className="industry__desc">
                B2B SaaS, e-commerce and retail — consent infrastructure, marketing data flows, vendor contracts and cross-border transfer mechanics.
              </p>
              <span className="industry__tag">Retail · SaaS · B2B</span>
            </a>
            <a href="/industries#transportation" className="industry">
              <svg className="industry__icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.4">
                <path d="M8 32V18c0-2 2-4 4-4h24c2 0 4 2 4 4v14" />
                <circle cx="14" cy="36" r="4" />
                <circle cx="34" cy="36" r="4" />
                <path d="M18 36h12" />
              </svg>
              <h3 className="industry__title">Transportation</h3>
              <p className="industry__desc">
                Telematics, ride-sharing, fleet data and biometric driver monitoring — including cross-border transfer mechanisms for regional fleets.
              </p>
              <span className="industry__tag">Logistics · Mobility · Fleet</span>
            </a>
          </div>
        </div>
      </section>

      {/*=========== TESTIMONIALS ===========*/}
      <section className="section">
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">05 — Voices</span>
              <h2 className="display h2 sec-head__title mt-m">
                What clients <em>actually</em> say.
              </h2>
            </div>
            <div className="sec-head__intro">
              <p>
                The work we are proudest of is the work that keeps a regulator inspection short and a board meeting calm. Here is what the people who lived through it said afterwards.
              </p>
            </div>
          </div>

          <div className="testimonials reveal">
            <div className="testimonial">
              <p className="testimonial__quote">
                The Veltrixair team didn&apos;t deliver a slide deck — they handed us a working program. When the regulator asked, we had the evidence trail ready that day.
              </p>
              <div className="testimonial__author">
                <div className="testimonial__avatar">SF</div>
                <div>
                  <span className="testimonial__name">Sara Faisal</span>
                  <span className="testimonial__role">CISO · Regional Healthcare Group, KSA</span>
                </div>
              </div>
            </div>
            <div className="testimonial">
              <p className="testimonial__quote">
                DPDPA readiness in twelve weeks across four entities. The Record of Processing alone saved us months. Pragmatic, senior, and unfailingly precise.
              </p>
              <div className="testimonial__author">
                <div className="testimonial__avatar">RM</div>
                <div>
                  <span className="testimonial__name">Rajat Mehta</span>
                  <span className="testimonial__role">General Counsel · ED-Tech Platform, India</span>
                </div>
              </div>
            </div>
            <div className="testimonial">
              <p className="testimonial__quote">
                Their DPIAs hold up in board reviews. That used to be a sentence I never thought I&apos;d write about a privacy consultancy.
              </p>
              <div className="testimonial__author">
                <div className="testimonial__avatar">AK</div>
                <div>
                  <span className="testimonial__name">Ahmed Khalil</span>
                  <span className="testimonial__role">Chief Risk Officer · Hospitality Group, UAE</span>
                </div>
              </div>
            </div>
            <div className="testimonial">
              <p className="testimonial__quote">
                A standing advisor we trust at the level of outside counsel. Their fractional DPO arrangement gave us a senior privacy voice without the burn rate.
              </p>
              <div className="testimonial__author">
                <div className="testimonial__avatar">MN</div>
                <div>
                  <span className="testimonial__name">Maya Nair</span>
                  <span className="testimonial__role">VP, Compliance · B2B SaaS, India/GCC</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/*=========== CTA BAND ===========*/}
      <section className="cta-band">
        <div className="container">
          <div className="cta-band__inner">
            <h2 className="cta-band__title">
              Defensibility is a posture, <em>not a project.</em>
            </h2>
            <div>
              <p className="cta-band__intro">
                Whether you need a regulator-ready assessment, a fractional DPO, or a full program built from zero — we&apos;ll tell you honestly what the work looks like and what it doesn&apos;t.
              </p>
              <a href="/contact" className="btn btn--primary">
                Schedule a call <span className="btn__arrow"></span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
