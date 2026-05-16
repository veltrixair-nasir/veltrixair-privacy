"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import "./styles.scss";

export default function PeoplePage() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname !== "/people" || typeof window === "undefined") return;
    if (window.location.hash === "#career") {
      requestAnimationFrame(() => {
        document.getElementById("career")?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      return;
    }
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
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
      {/* Page intro */}
      <section className="page-intro">
        <div className="container">
          <div className="page-intro__crumb">People · Culture, careers, the firm</div>
          <h1 className="page-intro__title display reveal">
            A small bench of <em>senior</em> privacy practitioners — and the standard we hold each other to.
          </h1>
          <p className="page-intro__lede reveal">
            The Veltrixair Privacy Unit is built deliberately small. Every engagement is led by someone who can sign their name to a regulator-facing document. There is no junior-staffed delivery model, no offshore back office, no analyst layer between the partner and the work.
          </p>
        </div>
      </section>

      {/* Culture / Values */}
      <section className="section">
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">01 — Culture</span>
              <h2 className="display h2 sec-head__title mt-m">
                How the practice <em>operates</em>.
              </h2>
            </div>
            <div className="sec-head__intro">
              <p>
                Six operating principles. They are not aspirational — they are the working contract between every member of the practice and every client engagement we accept.
              </p>
            </div>
          </div>

          <div className="values-grid reveal">
            <div className="value">
              <span className="value__no">01</span>
              <h3 className="value__title">Defensibility over decoration.</h3>
              <p className="value__desc">
                Every artefact we produce — a RoPA, a DPIA, a breach playbook — is written to survive a regulator&apos;s review, not to look good in a board pack. If it cannot defend itself in front of SDAIA, the DPDP Board or a UAE inspector, it does not leave the practice.
              </p>
            </div>
            <div className="value">
              <span className="value__no">02</span>
              <h3 className="value__title">Senior delivery, by default.</h3>
              <p className="value__desc">
                No analyst layer. No &ldquo;we&apos;ll have someone get back to you.&rdquo; The privacy counsel on the kickoff call is the privacy counsel writing the deliverable — and the one named in the DPO-as-a-Service mandate.
              </p>
            </div>
            <div className="value">
              <span className="value__no">03</span>
              <h3 className="value__title">Jurisdiction-honest.</h3>
              <p className="value__desc">
                KSA PDPL is not GDPR. India DPDP Act is not the UAE law. We write to the actual local regulation in front of us — not to a generic &ldquo;global privacy&rdquo; template imported from a Western framework.
              </p>
            </div>
            <div className="value">
              <span className="value__no">04</span>
              <h3 className="value__title">Quiet professionalism.</h3>
              <p className="value__desc">
                We do not publish client logos without permission. We do not name engagements in marketing material. The work speaks at the regulator&apos;s desk — not on a homepage carousel.
              </p>
            </div>
            <div className="value">
              <span className="value__no">05</span>
              <h3 className="value__title">Plain language, always.</h3>
              <p className="value__desc">
                If a privacy notice cannot be read by a customer, it has failed. If a board memo cannot be read by a non-lawyer director, it has failed. Complexity is a craft problem — and our job is to absorb it on the client&apos;s behalf.
              </p>
            </div>
            <div className="value">
              <span className="value__no">06</span>
              <h3 className="value__title">Long client relationships.</h3>
              <p className="value__desc">
                Privacy is not a one-time project. The DPOaaS retainer that started in year one is the one quietly handling the regulator notification in year four. We staff and price for the long arc — not the engagement quarter.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Career */}
      <section className="section section--alt" id="career">
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">02 — Career</span>
              <h2 className="display h2 sec-head__title mt-m">
                We are hiring <em>practitioners</em>, not headcount.
              </h2>
            </div>
            <div className="sec-head__intro">
              <p>
                Open roles across Riyadh and the India practice. Every position is senior — minimum five years on the privacy side, with at least one named regulator engagement on the CV. If you are looking for a generalist compliance role, this is not the firm.
              </p>
            </div>
          </div>

          <div className="career-list reveal">
            <a href="mailto:careers@veltrixair.com" className="career">
              <div>
                <div className="career__title">Senior Privacy Counsel — KSA &amp; GCC</div>
              </div>
              <span className="career__type">Full-time</span>
              <span className="career__loc">Riyadh, KSA</span>
              <span className="career__btn">Apply →</span>
            </a>
            <a href="mailto:careers@veltrixair.com" className="career">
              <div>
                <div className="career__title">Privacy Advisor — DPOaaS Practice</div>
              </div>
              <span className="career__type">Full-time</span>
              <span className="career__loc">Riyadh / Remote KSA</span>
              <span className="career__btn">Apply →</span>
            </a>
            <a href="mailto:careers@veltrixair.com" className="career">
              <div>
                <div className="career__title">Senior Privacy Engineer — Privacy by Design</div>
              </div>
              <span className="career__type">Full-time</span>
              <span className="career__loc">Bengaluru, India</span>
              <span className="career__btn">Apply →</span>
            </a>
            <a href="mailto:careers@veltrixair.com" className="career">
              <div>
                <div className="career__title">DPIA Lead — Healthcare &amp; Life Sciences</div>
              </div>
              <span className="career__type">Full-time</span>
              <span className="career__loc">Riyadh / Hybrid</span>
              <span className="career__btn">Apply →</span>
            </a>
            <a href="mailto:careers@veltrixair.com" className="career">
              <div>
                <div className="career__title">Privacy Operations Specialist — DSR &amp; Consent</div>
              </div>
              <span className="career__type">Full-time</span>
              <span className="career__loc">Mumbai, India</span>
              <span className="career__btn">Apply →</span>
            </a>
            <a href="mailto:careers@veltrixair.com" className="career">
              <div>
                <div className="career__title">Cross-Border Transfers Specialist</div>
              </div>
              <span className="career__type">Full-time</span>
              <span className="career__loc">Riyadh, KSA</span>
              <span className="career__btn">Apply →</span>
            </a>
            <a href="mailto:careers@veltrixair.com" className="career">
              <div>
                <div className="career__title">Privacy Trainer &amp; Awareness Lead</div>
              </div>
              <span className="career__type">Contract</span>
              <span className="career__loc">Riyadh / India</span>
              <span className="career__btn">Apply →</span>
            </a>
          </div>

          <p className="reveal" style={{ marginTop: 48, fontSize: 14, color: "var(--ink-soft)", maxWidth: 680 }}>
            Don&apos;t see a role that fits? We keep a standing bench of associate counsel and fractional DPOs — write to{" "}
            <a href="mailto:careers@veltrixair.com" style={{ color: "var(--violet)", textDecoration: "underline" }}>
              careers@veltrixair.com
            </a>{" "}
            with a short note on the regulator-facing work you&apos;ve signed your name to.
          </p>
        </div>
      </section>

      {/* Meet the Team */}
      <section className="section">
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">03 — Meet the team</span>
              <h2 className="display h2 sec-head__title mt-m">
                The <em>practitioners</em> on the work.
              </h2>
            </div>
            <div className="sec-head__intro">
              <p>
                Six senior team members carry the weight of every active engagement. Each is named on at least one DPOaaS mandate. Each has signed off on a regulator submission in the last twelve months.
              </p>
            </div>
          </div>

          <div className="leader-grid reveal">
            <div className="leader">
              <div className="leader__portrait">
                <svg viewBox="0 0 200 250" preserveAspectRatio="xMidYMid slice">
                  <rect width="200" height="250" fill="#EFE6F8" />
                  <circle cx="100" cy="100" r="42" fill="#A77BE8" opacity="0.6" />
                  <path d="M40 250 Q40 170 100 170 Q160 170 160 250" fill="#6B2FB5" opacity="0.6" />
                  <text x="100" y="108" fontFamily="Fraunces, serif" fontSize="44" fontStyle="italic" fill="#3D1670" textAnchor="middle" fontWeight="500">TA</text>
                </svg>
              </div>
              <h3 className="leader__name">Tarique Ahmad</h3>
              <span className="leader__role">Chairman · VP, Data Protection &amp; InfoSec Advisory</span>
              <p className="leader__bio">
                Practice lead. Owns the firm&apos;s privacy methodology end-to-end — and personally signs off every cross-border transfer assessment that leaves the practice.
              </p>
            </div>
            <div className="leader">
              <div className="leader__portrait">
                <svg viewBox="0 0 200 250" preserveAspectRatio="xMidYMid slice">
                  <rect width="200" height="250" fill="#F5EFE8" />
                  <circle cx="100" cy="100" r="42" fill="#D4C2F2" opacity="0.85" />
                  <path d="M40 250 Q40 170 100 170 Q160 170 160 250" fill="#6B2FB5" opacity="0.55" />
                  <text x="100" y="108" fontFamily="Fraunces, serif" fontSize="44" fontStyle="italic" fill="#3D1670" textAnchor="middle" fontWeight="500">RA</text>
                </svg>
              </div>
              <h3 className="leader__name">Rehan Afzal</h3>
              <span className="leader__role">Co-Chairman &amp; COO</span>
              <p className="leader__bio">
                Operational governance lead. Owns engagement SLAs, the cross-jurisdiction delivery model, and the firm&apos;s quality gate before any artefact leaves the practice.
              </p>
            </div>
            <div className="leader">
              <div className="leader__portrait">
                <svg viewBox="0 0 200 250" preserveAspectRatio="xMidYMid slice">
                  <rect width="200" height="250" fill="#EFE6F8" />
                  <circle cx="100" cy="100" r="42" fill="#6B2FB5" opacity="0.55" />
                  <path d="M40 250 Q40 170 100 170 Q160 170 160 250" fill="#A77BE8" opacity="0.7" />
                  <text x="100" y="108" fontFamily="Fraunces, serif" fontSize="44" fontStyle="italic" fill="#3D1670" textAnchor="middle" fontWeight="500">SC</text>
                </svg>
              </div>
              <h3 className="leader__name">Senior Privacy Counsel</h3>
              <span className="leader__role">Practice Lead — Regulatory Advisory</span>
              <p className="leader__bio">
                Named expert on SDAIA, UAE Data Office and DPDP Board engagements. Lead author on every regulator-response document the firm files.
              </p>
            </div>
            <div className="leader">
              <div className="leader__portrait">
                <svg viewBox="0 0 200 250" preserveAspectRatio="xMidYMid slice">
                  <rect width="200" height="250" fill="#F5EFE8" />
                  <circle cx="100" cy="100" r="42" fill="#A77BE8" opacity="0.5" />
                  <path d="M40 250 Q40 170 100 170 Q160 170 160 250" fill="#3D1670" opacity="0.5" />
                  <text x="100" y="108" fontFamily="Fraunces, serif" fontSize="44" fontStyle="italic" fill="#3D1670" textAnchor="middle" fontWeight="500">DA</text>
                </svg>
              </div>
              <h3 className="leader__name">DPIA Practice Lead</h3>
              <span className="leader__role">Senior Advisor — Risk Assessments</span>
              <p className="leader__bio">
                Heads the DPIA / PIA / TIA bench. Owns the firm&apos;s risk-rating methodology and the playbook for high-risk processing under KSA PDPL Article 19 and India DPDP Section 10.
              </p>
            </div>
            <div className="leader">
              <div className="leader__portrait">
                <svg viewBox="0 0 200 250" preserveAspectRatio="xMidYMid slice">
                  <rect width="200" height="250" fill="#EFE6F8" />
                  <circle cx="100" cy="100" r="42" fill="#D4C2F2" opacity="0.9" />
                  <path d="M40 250 Q40 170 100 170 Q160 170 160 250" fill="#6B2FB5" opacity="0.45" />
                  <text x="100" y="108" fontFamily="Fraunces, serif" fontSize="44" fontStyle="italic" fill="#3D1670" textAnchor="middle" fontWeight="500">PE</text>
                </svg>
              </div>
              <h3 className="leader__name">Privacy Engineering Lead</h3>
              <span className="leader__role">Director — Privacy by Design</span>
              <p className="leader__bio">
                Engineering bench lead. Owns the consent-management deployment model, DSR automation patterns, and the technical control library used across enterprise clients.
              </p>
            </div>
            <div className="leader">
              <div className="leader__portrait">
                <svg viewBox="0 0 200 250" preserveAspectRatio="xMidYMid slice">
                  <rect width="200" height="250" fill="#F5EFE8" />
                  <circle cx="100" cy="100" r="42" fill="#6B2FB5" opacity="0.5" />
                  <path d="M40 250 Q40 170 100 170 Q160 170 160 250" fill="#A77BE8" opacity="0.6" />
                  <text x="100" y="108" fontFamily="Fraunces, serif" fontSize="44" fontStyle="italic" fill="#3D1670" textAnchor="middle" fontWeight="500">OP</text>
                </svg>
              </div>
              <h3 className="leader__name">Privacy Operations Lead</h3>
              <span className="leader__role">Director — DPOaaS Delivery</span>
              <p className="leader__bio">
                Runs the fractional DPO bench. Personally fronts retained DPO mandates for healthcare, edtech and hospitality clients across the GCC.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-band">
        <div className="container">
          <div className="cta-band__inner reveal">
            <h2 className="display h2">
              <em>Work</em> with the practice — or work <em>at</em> the practice.
            </h2>
            <p>
              Whether you are looking to brief us on a regulator-facing program, or you are a senior privacy practitioner looking for a firm that takes the work seriously — the conversation starts the same way.
            </p>
            <div className="cta-band__actions">
              <Link href="/contact" className="btn btn--white">Schedule a call</Link>
              <a href="mailto:careers@veltrixair.com" className="btn btn--ghost-white">Apply to the practice</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
