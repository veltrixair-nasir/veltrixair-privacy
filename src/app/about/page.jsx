"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import "./styles.scss";

export default function AboutPage() {
  const pathname = usePathname();

  useEffect(() => {
    const syncScroll = () => {
      const hash = window.location.hash;
      if (hash) {
        const id = decodeURIComponent(hash.slice(1));
        const el = document.getElementById(id);
        if (el) {
          requestAnimationFrame(() => {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
          });
        }
      } else {
        window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      }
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

  return (
    <>
      <section className="page-intro">
        <div className="container">
          <div className="page-intro__crumb">About · The firm</div>
          <h1 className="page-intro__title display reveal">
            A privacy practice for organisations that <em>cannot</em> get this wrong.
          </h1>
          <p className="page-intro__lede reveal">
            Veltrixair Privacy Unit is the data protection &amp; advisory practice of Veltrixair — built for
            enterprises operating across KSA, the GCC and India where regulatory exposure is real, scrutiny is
            rising, and the cost of getting privacy wrong is no longer abstract.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">01 — Who we serve</span>
              <h2 className="display h2 sec-head__title mt-m">
                Built for the <em>regulated</em> enterprise.
              </h2>
            </div>
            <div className="sec-head__intro">
              <p>
                We work best with organisations whose business model touches personal data at scale — and who are
                operating across at least one regulated jurisdiction. Our typical client has a compliance function in
                place but needs senior privacy depth their internal team cannot resource alone.
              </p>
            </div>
          </div>

          <div className="two-col reveal">
            <div className="two-col__list">
              <div className="two-col__item">
                <h4>Multi-jurisdiction operators</h4>
                <p>
                  Groups operating across two or more of: KSA, UAE, the wider GCC, and India — where every cross-border
                  data flow is a compliance question.
                </p>
              </div>
              <div className="two-col__item">
                <h4>Regulated industries</h4>
                <p>
                  Healthcare, education, hospitality, media, transportation and B2B commercial — sectors where personal
                  data is the operational substrate, not a side effect.
                </p>
              </div>
              <div className="two-col__item">
                <h4>Boards under audit pressure</h4>
                <p>
                  Organisations approaching ZATCA, SDAIA, DPDP Board or GCC regulator scrutiny — and the privacy program
                  has to hold up to it.
                </p>
              </div>
              <div className="two-col__item">
                <h4>Acquisition / IPO candidates</h4>
                <p>
                  Enterprises preparing for diligence where a defensible privacy posture is no longer optional — it&apos;s
                  a deal-breaker.
                </p>
              </div>
            </div>
            <div className="two-col__list">
              <div className="two-col__item">
                <h4>What you can expect from us</h4>
                <p>
                  Senior practitioners on every engagement — not pyramid staffing. Documented deliverables,
                  evidence-trail discipline, and a deliberate refusal to ship work that cannot survive a regulator
                  review.
                </p>
              </div>
              <div className="two-col__item">
                <h4>What we will tell you up front</h4>
                <p>
                  If we are not the right fit. If your timeline is unrealistic. If a &quot;compliance&quot; question is
                  actually a governance question. We&apos;d rather lose the engagement than deliver something that
                  won&apos;t hold up.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <hr className="rule" />

      <section className="section" id="leadership">
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">02 — Leadership</span>
              <h2 className="display h2 sec-head__title mt-m">
                The senior practitioners <em>on every engagement.</em>
              </h2>
            </div>
            <div className="sec-head__intro">
              <p>
                Veltrixair Privacy is led by a small core of senior privacy professionals with practitioner careers spanning
                DPO advisory, regulatory liaison, and InfoSec governance. Every engagement has a named senior owner — not
                a project manager and a deck.
              </p>
            </div>
          </div>

          <div className="leader-grid reveal">
            <div className="leader">
              <div className="leader__portrait">
                <svg viewBox="0 0 200 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                  <rect width="200" height="250" fill="#EFE6F8" />
                  <circle cx="100" cy="100" r="42" fill="#A77BE8" opacity="0.6" />
                  <path d="M40 250 Q40 170 100 170 Q160 170 160 250" fill="#6B2FB5" opacity="0.6" />
                  <text
                    x="100"
                    y="108"
                    fontFamily="Fraunces, serif"
                    fontSize="44"
                    fontStyle="italic"
                    fill="#3D1670"
                    textAnchor="middle"
                    fontWeight="500"
                  >
                    TA
                  </text>
                </svg>
              </div>
              <h3 className="leader__name">Tarique Ahmad</h3>
              <span className="leader__role">Chairman / VP — Data Protection &amp; InfoSec Advisory</span>
              <p className="leader__bio">
                Practitioner-leader of the Privacy Unit. Designs and signs off the firm&apos;s full privacy methodology —
                DPIA standards, RoPA architecture, and the fractional DPO operating model.
              </p>
            </div>
            <div className="leader">
              <div className="leader__portrait">
                <svg viewBox="0 0 200 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                  <rect width="200" height="250" fill="#EFE6F8" />
                  <circle cx="100" cy="100" r="42" fill="#A77BE8" opacity="0.6" />
                  <path d="M40 250 Q40 170 100 170 Q160 170 160 250" fill="#6B2FB5" opacity="0.6" />
                  <text
                    x="100"
                    y="108"
                    fontFamily="Fraunces, serif"
                    fontSize="44"
                    fontStyle="italic"
                    fill="#3D1670"
                    textAnchor="middle"
                    fontWeight="500"
                  >
                    RA
                  </text>
                </svg>
              </div>
              <h3 className="leader__name">Rehan Afzal</h3>
              <span className="leader__role">Co-Chairman &amp; COO — Veltrixair Group</span>
              <p className="leader__bio">
                Operational lead for the Privacy Unit&apos;s delivery engine. Owns engagement governance, SLA discipline,
                and the cross-jurisdiction execution model.
              </p>
            </div>
            <div className="leader">
              <div className="leader__portrait">
                <svg viewBox="0 0 200 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                  <rect width="200" height="250" fill="#EFE6F8" />
                  <circle cx="100" cy="100" r="42" fill="#A77BE8" opacity="0.6" />
                  <path d="M40 250 Q40 170 100 170 Q160 170 160 250" fill="#6B2FB5" opacity="0.6" />
                  <text
                    x="100"
                    y="108"
                    fontFamily="Fraunces, serif"
                    fontSize="44"
                    fontStyle="italic"
                    fill="#3D1670"
                    textAnchor="middle"
                    fontWeight="500"
                  >
                    VP
                  </text>
                </svg>
              </div>
              <h3 className="leader__name">Senior Privacy Counsel</h3>
              <span className="leader__role">Practice Lead — Regulatory Advisory</span>
              <p className="leader__bio">
                Day-to-day regulatory liaison across KSA SDAIA, UAE Data Office and India DPDP Board — and the named
                expert on every cross-border transfer engagement.
              </p>
            </div>
          </div>
        </div>
      </section>

      <hr className="rule" />

      <section className="section">
        <div className="container">
          <div className="two-col reveal">
            <div>
              <span className="eyebrow">03 — Recognition</span>
              <h2 className="display h3 mt-m" style={{ marginBottom: 24 }}>
                Trusted by the <em style={{ color: "var(--violet)", fontStyle: "italic" }}>people who matter.</em>
              </h2>
              <ul style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                <li style={{ padding: "18px 0", borderBottom: "1px solid var(--rule)" }}>
                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 500,
                      fontSize: 18,
                      marginBottom: 4,
                    }}
                  >
                    CERT-In Empanelled (Application in Progress)
                  </div>
                  <div
                    style={{
                      fontSize: 13,
                      color: "var(--ink-soft)",
                      fontFamily: "var(--font-mono)",
                      letterSpacing: "0.05em",
                    }}
                  >
                    India — for cyber and privacy advisory
                  </div>
                </li>
                <li style={{ padding: "18px 0", borderBottom: "1px solid var(--rule)" }}>
                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 500,
                      fontSize: 18,
                      marginBottom: 4,
                    }}
                  >
                    SDAIA Alignment Partner Track
                  </div>
                  <div
                    style={{
                      fontSize: 13,
                      color: "var(--ink-soft)",
                      fontFamily: "var(--font-mono)",
                      letterSpacing: "0.05em",
                    }}
                  >
                    Saudi Arabia — privacy &amp; AI governance
                  </div>
                </li>
                <li style={{ padding: "18px 0", borderBottom: "1px solid var(--rule)" }}>
                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 500,
                      fontSize: 18,
                      marginBottom: 4,
                    }}
                  >
                    ISO 27701 Lead Implementer Certified Team
                  </div>
                  <div
                    style={{
                      fontSize: 13,
                      color: "var(--ink-soft)",
                      fontFamily: "var(--font-mono)",
                      letterSpacing: "0.05em",
                    }}
                  >
                    Privacy Information Management Systems
                  </div>
                </li>
                <li style={{ padding: "18px 0", borderBottom: "1px solid var(--rule)" }}>
                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 500,
                      fontSize: 18,
                      marginBottom: 4,
                    }}
                  >
                    CIPP/E, CIPM, CIPT Practitioners
                  </div>
                  <div
                    style={{
                      fontSize: 13,
                      color: "var(--ink-soft)",
                      fontFamily: "var(--font-mono)",
                      letterSpacing: "0.05em",
                    }}
                  >
                    IAPP-credentialed advisors on every engagement
                  </div>
                </li>
              </ul>
            </div>
            <div>
              <span className="eyebrow">04 — Partnerships</span>
              <h2 className="display h3 mt-m" style={{ marginBottom: 24 }}>
                Tooling and <em style={{ color: "var(--violet)", fontStyle: "italic" }}>platform partners.</em>
              </h2>
              <p
                style={{
                  fontSize: 15,
                  lineHeight: 1.6,
                  color: "var(--ink-soft)",
                  marginBottom: 24,
                  maxWidth: "48ch",
                }}
              >
                We are deliberately platform-aware but vendor-neutral. Where a client benefits from privacy automation,
                consent management or DSR tooling, we deploy through partner platforms — and tell you honestly when no
                platform is needed at all.
              </p>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(2, 1fr)",
                  gap: 1,
                  background: "var(--rule)",
                  border: "1px solid var(--rule)",
                  borderRadius: 4,
                  overflow: "hidden",
                }}
              >
                <div style={{ background: "var(--white)", padding: 24, fontFamily: "var(--font-display)", fontWeight: 500, fontSize: 17 }}>
                  OneTrust
                </div>
                <div style={{ background: "var(--white)", padding: 24, fontFamily: "var(--font-display)", fontWeight: 500, fontSize: 17 }}>
                  Securiti.ai
                </div>
                <div style={{ background: "var(--white)", padding: 24, fontFamily: "var(--font-display)", fontWeight: 500, fontSize: 17 }}>
                  TrustArc
                </div>
                <div style={{ background: "var(--white)", padding: 24, fontFamily: "var(--font-display)", fontWeight: 500, fontSize: 17 }}>
                  Ketch
                </div>
                <div style={{ background: "var(--white)", padding: 24, fontFamily: "var(--font-display)", fontWeight: 500, fontSize: 17 }}>
                  DataGrail
                </div>
                <div style={{ background: "var(--white)", padding: 24, fontFamily: "var(--font-display)", fontWeight: 500, fontSize: 17 }}>
                  BigID
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <hr className="rule" />

      <section className="section" id="engagement">
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">05 — Engagement models</span>
              <h2 className="display h2 sec-head__title mt-m">
                Three ways to <em>work with us.</em>
              </h2>
            </div>
            <div className="sec-head__intro">
              <p>
                We don&apos;t try to fit every problem into the same SOW. Pick the engagement shape that matches the work
                — or talk to us and we&apos;ll tell you which it is.
              </p>
            </div>
          </div>

          <div className="services-grid reveal">
            <div className="service">
              <span className="service__no">MODEL A</span>
              <h3 className="service__title">Project-based engagement</h3>
              <p className="service__desc">
                A defined scope of work with a fixed deliverable set — typically readiness assessments, RoPA build, DPIA
                libraries or full program implementations. SOW-driven, milestone-billed.
              </p>
              <ul className="service__list">
                <li>Best for one-time deliverables</li>
                <li>Fixed-scope, fixed-fee</li>
                <li>4 — 16 week typical duration</li>
              </ul>
            </div>
            <div className="service">
              <span className="service__no">MODEL B</span>
              <h3 className="service__title">DPO-as-a-Service (DPOaaS)</h3>
              <p className="service__desc">
                A standing fractional DPO arrangement — senior privacy oversight, regulator liaison, ongoing program
                management — without the cost or recruitment lead-time of a full-time hire.
              </p>
              <ul className="service__list">
                <li>Monthly retainer, defined SLA</li>
                <li>Named senior DPO advisor</li>
                <li>12-month minimum engagement</li>
              </ul>
            </div>
            <div className="service">
              <span className="service__no">MODEL C</span>
              <h3 className="service__title">Standing advisory retainer</h3>
              <p className="service__desc">
                For organisations with an in-house DPO who needs senior backup. Hourly or block-hour retainer covering
                escalation, second-opinion review and regulatory horizon-scanning.
              </p>
              <ul className="service__list">
                <li>Pay-as-used or block hours</li>
                <li>Same-week response SLA</li>
                <li>Quarterly relationship review</li>
              </ul>
            </div>
            <div className="service">
              <span className="service__no">MODEL D</span>
              <h3 className="service__title">Embedded interim DPO</h3>
              <p className="service__desc">
                Senior privacy practitioner embedded full-time inside your organisation for a defined window — typically
                during program build, regulator inspection, or DPO transition.
              </p>
              <ul className="service__list">
                <li>3 — 9 month embedded placement</li>
                <li>Reports into your governance committee</li>
                <li>Knowledge-transfer plan included</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container">
          <div className="cta-band__inner">
            <h2 className="cta-band__title">
              Talk to us before you need <em>to.</em>
            </h2>
            <div>
              <p className="cta-band__intro">
                A 30-minute conversation will tell us — and you — whether we&apos;re the right firm for what you&apos;re
                trying to do. Sometimes the answer is no, and we&apos;ll tell you that too.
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
