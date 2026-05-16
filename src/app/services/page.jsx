"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import "./styles.scss";

export default function ServicesPage() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname !== "/services" || typeof window === "undefined") return;
    const syncScroll = () => {
      const hash = window.location.hash;
      if (hash) {
        const id = decodeURIComponent(hash.slice(1));
        const el = document.getElementById(id);
        if (el) {
          requestAnimationFrame(() => {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
          });
          return;
        }
      }
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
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
      {/* Page intro */}
      <section className="page-intro">
        <div className="container">
          <div className="page-intro__crumb">Services · Full catalogue</div>
          <h1 className="page-intro__title display reveal">
            Six pillars. Every <em>deliverable</em> documented.
          </h1>
          <p className="page-intro__lede reveal">
            The full services catalogue — organised the way regulators evaluate a privacy program. Every sub-service maps to a specific control and a defensible deliverable.
          </p>
        </div>
      </section>

      {/* PILLAR 01 */}
      <section className="pillar" id="pillar-1">
        <div className="container">
          <div className="pillar__head reveal">
            <span className="pillar__no">01</span>
            <div>
              <h2 className="display pillar__title">Privacy Readiness &amp; Compliance Assessment</h2>
              <p className="pillar__intro">
                Independent diagnosis of where your program stands today against the regulations that actually apply to you — and what it takes, in sequence, to close the gap.
              </p>
            </div>
          </div>
          <div className="pillar__items reveal">
            <div className="pillar-item">
              <h4 className="pillar-item__title">Privacy maturity assessment &amp; gap analysis</h4>
              <p className="pillar-item__desc">
                We evaluate your current privacy practices against DPDPA, UAE PDPL, Saudi PDPL and other relevant laws to identify gaps and deliver a prioritised remediation roadmap.
              </p>
            </div>
            <div className="pillar-item">
              <h4 className="pillar-item__title">Multi-jurisdiction compliance audits</h4>
              <p className="pillar-item__desc">
                Independent audits assessing compliance across multiple jurisdictions — GDPR, DPDPA and key GCC data protection laws — with consolidated finding registers.
              </p>
            </div>
            <div className="pillar-item">
              <h4 className="pillar-item__title">Regulatory readiness reviews</h4>
              <p className="pillar-item__desc">
                Pre-inspection reviews to ensure your organisation is fully prepared for regulatory scrutiny or certification under applicable laws.
              </p>
            </div>
            <div className="pillar-item">
              <h4 className="pillar-item__title">Third-party vendor privacy assessments</h4>
              <p className="pillar-item__desc">
                Evaluation of vendor privacy practices and contracts to mitigate third-party risk and ensure compliance with your obligations.
              </p>
            </div>
            <div className="pillar-item">
              <h4 className="pillar-item__title">Cross-border data transfer compliance review</h4>
              <p className="pillar-item__desc">
                Assessment of international data transfer mechanisms to confirm lawful transfers under DPDPA, GCC laws and other applicable frameworks.
              </p>
            </div>
            <div className="pillar-item" style={{ background: "linear-gradient(135deg, var(--mist), var(--pearl))" }}>
              <h4 className="pillar-item__title" style={{ color: "var(--regal)" }}>Typical deliverables</h4>
              <p className="pillar-item__desc">
                Maturity scorecard · Finding register · Prioritised remediation roadmap · Regulator-ready audit pack · Vendor risk register.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PILLAR 02 */}
      <section className="pillar" id="pillar-2">
        <div className="container">
          <div className="pillar__head reveal">
            <span className="pillar__no">02</span>
            <div>
              <h2 className="display pillar__title">Data Discovery &amp; Privacy Mapping</h2>
              <p className="pillar__intro">
                You cannot defend what you cannot see. We inventory every personal data flow across systems, departments, vendors and forgotten archives — and turn it into a living Record of Processing.
              </p>
            </div>
          </div>
          <div className="pillar__items reveal">
            <div className="pillar-item">
              <h4 className="pillar-item__title">Personal data inventory &amp; classification</h4>
              <p className="pillar-item__desc">
                Systematic identification and classification of all personal data held across your organisation, by sensitivity, purpose and lawful basis.
              </p>
            </div>
            <div className="pillar-item">
              <h4 className="pillar-item__title">Data flow mapping across systems and departments</h4>
              <p className="pillar-item__desc">
                Detailed mapping of personal data flows within and across systems, departments and third parties — with visual flow diagrams ready for board reporting.
              </p>
            </div>
            <div className="pillar-item">
              <h4 className="pillar-item__title">Record of Processing Activities (RoPA) development</h4>
              <p className="pillar-item__desc">
                Creation and maintenance of comprehensive Records of Processing Activities as required by applicable regulations — built for ongoing maintenance, not one-time delivery.
              </p>
            </div>
            <div className="pillar-item">
              <h4 className="pillar-item__title">Legacy system data discovery</h4>
              <p className="pillar-item__desc">
                Targeted discovery of personal data in legacy systems and archived environments — the exposures most organisations only find during a breach.
              </p>
            </div>
            <div className="pillar-item">
              <h4 className="pillar-item__title">Shadow IT data discovery</h4>
              <p className="pillar-item__desc">
                Identification of personal data stored in unauthorised or shadow-IT tools and applications — including off-platform spreadsheets, personal drives and unmanaged SaaS.
              </p>
            </div>
            <div className="pillar-item">
              <h4 className="pillar-item__title">Data retention &amp; disposal mapping</h4>
              <p className="pillar-item__desc">
                Mapping retention periods and secure disposal processes to meet legal and regulatory requirements — with an enforceable retention schedule per data category.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PILLAR 03 */}
      <section className="pillar" id="pillar-3">
        <div className="container">
          <div className="pillar__head reveal">
            <span className="pillar__no">03</span>
            <div>
              <h2 className="display pillar__title">Privacy Impact &amp; Risk Assessments</h2>
              <p className="pillar__intro">
                DPIAs, PIAs and Transfer Impact Assessments built to the standard your regulator expects — not the cut-down templates floating around the internet.
              </p>
            </div>
          </div>
          <div className="pillar__items reveal">
            <div className="pillar-item">
              <h4 className="pillar-item__title">Data Protection Impact Assessments (DPIA)</h4>
              <p className="pillar-item__desc">
                Mandatory risk assessments for high-risk processing activities under GCC laws and best practice for DPDPA — with mitigation plans you can actually execute.
              </p>
            </div>
            <div className="pillar-item">
              <h4 className="pillar-item__title">Privacy Impact Assessments (PIA)</h4>
              <p className="pillar-item__desc">
                Broad evaluations of privacy risks introduced by new projects, systems or processes — embedded into your project gate so they happen before exposure, not after.
              </p>
            </div>
            <div className="pillar-item">
              <h4 className="pillar-item__title">Transfer Impact Assessments (TIA)</h4>
              <p className="pillar-item__desc">
                In-depth reviews of safeguards for cross-border data transfers — Standard Contractual Clauses, supplementary measures and adequacy analysis to ensure ongoing compliance.
              </p>
            </div>
            <div className="pillar-item">
              <h4 className="pillar-item__title">Vendor &amp; third-party risk assessments</h4>
              <p className="pillar-item__desc">
                Targeted privacy risk evaluations of vendors and partners handling personal data — with re-assessment cadence baked into the vendor lifecycle.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PILLAR 04 */}
      <section className="pillar" id="pillar-4">
        <div className="container">
          <div className="pillar__head reveal">
            <span className="pillar__no">04</span>
            <div>
              <h2 className="display pillar__title">Privacy Program Design &amp; Implementation</h2>
              <p className="pillar__intro">
                End-to-end program build — governance framework, operating model, policies, procedures and training. The kind of program that lasts past the consultant&apos;s last invoice.
              </p>
            </div>
          </div>
          <div className="pillar__items reveal">
            <div className="pillar-item">
              <h4 className="pillar-item__title">End-to-end privacy program development</h4>
              <p className="pillar-item__desc">
                Design and roll-out of a complete, tailored privacy program aligned with your business model, regulatory exposure and growth roadmap.
              </p>
            </div>
            <div className="pillar-item">
              <h4 className="pillar-item__title">Privacy governance framework design</h4>
              <p className="pillar-item__desc">
                Establishment of governance structures, roles and accountability mechanisms for sustained compliance — with named owners at every layer.
              </p>
            </div>
            <div className="pillar-item">
              <h4 className="pillar-item__title">Privacy policies &amp; procedures development</h4>
              <p className="pillar-item__desc">
                Drafting of clear, compliant policies and operational procedures tailored to your operations — not generic templates with your logo on top.
              </p>
            </div>
            <div className="pillar-item">
              <h4 className="pillar-item__title">Privacy operating model &amp; org structure</h4>
              <p className="pillar-item__desc">
                Design of roles, responsibilities and workflows to embed privacy across the organisation — including the RACI for every privacy decision your business makes.
              </p>
            </div>
            <div className="pillar-item">
              <h4 className="pillar-item__title">Privacy training &amp; awareness programs</h4>
              <p className="pillar-item__desc">
                Customised training sessions and awareness initiatives to build a privacy-conscious culture — calibrated to role and risk exposure.
              </p>
            </div>
            <div className="pillar-item" style={{ background: "linear-gradient(135deg, var(--mist), var(--pearl))" }}>
              <h4 className="pillar-item__title" style={{ color: "var(--regal)" }}>Typical engagement</h4>
              <p className="pillar-item__desc">
                12 — 24 weeks · Senior privacy lead · Steering committee cadence · Executive readout at every phase gate · Documented handover.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PILLAR 05 */}
      <section className="pillar" id="pillar-5">
        <div className="container">
          <div className="pillar__head reveal">
            <span className="pillar__no">05</span>
            <div>
              <h2 className="display pillar__title">Privacy Operations &amp; Controls</h2>
              <p className="pillar__intro">
                The day-to-day machinery — privacy notices, consent, DSR handling, breach response, Privacy by Design and cookie compliance — wired into your tooling and run to a documented SLA.
              </p>
            </div>
          </div>
          <div className="pillar__items reveal">
            <div className="pillar-item">
              <h4 className="pillar-item__title">Privacy notice design &amp; implementation</h4>
              <p className="pillar-item__desc">
                Creation and deployment of clear, compliant privacy notices for customers and employees — multi-jurisdictional, multi-language, version-controlled.
              </p>
            </div>
            <div className="pillar-item">
              <h4 className="pillar-item__title">Consent management framework &amp; solutions</h4>
              <p className="pillar-item__desc">
                Robust systems and processes for obtaining, recording and managing consent — including platform deployment and consent receipt architecture.
              </p>
            </div>
            <div className="pillar-item">
              <h4 className="pillar-item__title">Data Subject Rights (DSR) management</h4>
              <p className="pillar-item__desc">
                Efficient processes and tools to handle access, rectification, erasure and other rights requests — with regulatory-clock SLA tracking and auditable response logs.
              </p>
            </div>
            <div className="pillar-item">
              <h4 className="pillar-item__title">Breach detection, response &amp; notification</h4>
              <p className="pillar-item__desc">
                Comprehensive incident response plans — detection, containment, regulatory notification within statutory timelines, and post-incident defensibility documentation.
              </p>
            </div>
            <div className="pillar-item">
              <h4 className="pillar-item__title">Privacy by Design &amp; by Default</h4>
              <p className="pillar-item__desc">
                Integration of privacy principles into product development and system design from the outset — including PbD review gates in your SDLC.
              </p>
            </div>
            <div className="pillar-item">
              <h4 className="pillar-item__title">Cookie &amp; tracking technology compliance</h4>
              <p className="pillar-item__desc">
                Implementation of compliant cookie banners, preference centres and tracking-technology management — across the full digital estate.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PILLAR 06 */}
      <section className="pillar" id="pillar-6">
        <div className="container">
          <div className="pillar__head reveal">
            <span className="pillar__no">06</span>
            <div>
              <h2 className="display pillar__title">Regulatory Advisory &amp; Ongoing Support</h2>
              <p className="pillar__intro">
                A standing relationship — regulatory horizon-scanning, compliance monitoring and DPO-as-a-Service for organisations that need senior privacy oversight without a full-time hire.
              </p>
            </div>
          </div>
          <div className="pillar__items reveal">
            <div className="pillar-item">
              <h4 className="pillar-item__title">Regulatory change monitoring &amp; impact assessment</h4>
              <p className="pillar-item__desc">
                Proactive tracking of legal changes and guidance on their impact on your operations — including a quarterly regulatory horizon report tailored to your jurisdictions.
              </p>
            </div>
            <div className="pillar-item">
              <h4 className="pillar-item__title">Compliance monitoring &amp; reporting</h4>
              <p className="pillar-item__desc">
                Ongoing monitoring, health checks and reporting to maintain sustained compliance — with executive-grade dashboards and board-ready risk summaries.
              </p>
            </div>
            <div className="pillar-item">
              <h4 className="pillar-item__title">Data Protection Officer as a Service (DPOaaS)</h4>
              <p className="pillar-item__desc">
                Fractional or fully outsourced DPO support — expert guidance, internal oversight and regulatory liaison, delivered through a named senior practitioner.
              </p>
            </div>
            <div className="pillar-item" style={{ background: "linear-gradient(135deg, var(--mist), var(--pearl))" }}>
              <h4 className="pillar-item__title" style={{ color: "var(--regal)" }}>DPOaaS specifics</h4>
              <p className="pillar-item__desc">
                Named senior DPO · Defined response SLA · Regulator liaison authority · Quarterly board reporting · Annual program review · 12-month minimum term.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-band">
        <div className="container">
          <div className="cta-band__inner">
            <h2 className="cta-band__title">
              Not sure which pillar you need <em>first?</em>
            </h2>
            <div>
              <p className="cta-band__intro">
                A short call usually settles it. We&apos;ll listen, ask the right questions, and tell you honestly where the work should start — even if that work is not with us.
              </p>
              <Link href="/contact" className="btn btn--primary">
                Schedule a readiness call <span className="btn__arrow"></span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
