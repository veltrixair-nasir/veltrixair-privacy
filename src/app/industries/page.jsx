"use client";

import Link from "next/link";
import { useEffect } from "react";
import "./styles.scss";

export default function IndustriesPage() {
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

  return (
    <>
      <section className="page-intro">
        <div className="container">
          <div className="page-intro__crumb">Industries · Sector practice</div>
          <h1 className="page-intro__title display reveal">Privacy law is universal. <em>Operational reality</em> is not.</h1>
          <p className="page-intro__lede reveal">We bring sector-specific playbooks for industries where personal data sits at the heart of the business model — and where a generic privacy approach demonstrably fails.</p>
        </div>
      </section>

      {/* Industry Detail Sections */}
      <section className="pillar" id="healthcare">
        <div className="container">
          <div className="pillar__head reveal">
            <span className="pillar__no">01</span>
            <div>
              <h2 className="display pillar__title">Healthcare</h2>
              <p className="pillar__intro">Patient data is the most regulated category of personal data in every jurisdiction we work in. Hospitals, telehealth platforms and pharmaceutical operations need privacy programs engineered for clinical reality — not adapted from a B2B SaaS template.</p>
            </div>
          </div>
          <div className="pillar__items reveal">
            <div className="pillar-item">
              <h4 className="pillar-item__title">Patient consent &amp; clinical workflow</h4>
              <p className="pillar-item__desc">Consent architecture that survives clinical-shift handovers, telehealth across borders, and integration with HIS/EMR systems.</p>
            </div>
            <div className="pillar-item">
              <h4 className="pillar-item__title">Cross-border medical records</h4>
              <p className="pillar-item__desc">TIA frameworks for medical tourism flows, second-opinion services and cross-border specialist consults under PDPL and DPDPA constraints.</p>
            </div>
            <div className="pillar-item">
              <h4 className="pillar-item__title">Research &amp; clinical trial privacy</h4>
              <p className="pillar-item__desc">DPIAs for research databases, anonymisation/pseudonymisation review, and ethics-board-grade privacy documentation.</p>
            </div>
            <div className="pillar-item">
              <h4 className="pillar-item__title">Genetic &amp; biometric data</h4>
              <p className="pillar-item__desc">Special-category processing controls — including consent uplift, retention boundaries and onward-transfer governance.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="pillar" id="publication">
        <div className="container">
          <div className="pillar__head reveal">
            <span className="pillar__no">02</span>
            <div>
              <h2 className="display pillar__title">Publication &amp; Media</h2>
              <p className="pillar__intro">Subscriber data, ad-tech, contributor agreements and editorial source protection — across digital, print and audio platforms. Privacy here meets press freedom, and the lines have to be drawn deliberately.</p>
            </div>
          </div>
          <div className="pillar__items reveal">
            <div className="pillar-item">
              <h4 className="pillar-item__title">Subscriber consent &amp; ad-tech governance</h4>
              <p className="pillar-item__desc">Consent strings, IAB TCF compliance, and the cookie-and-tracking architecture for digital publishing operations across multiple jurisdictions.</p>
            </div>
            <div className="pillar-item">
              <h4 className="pillar-item__title">Editorial source protection</h4>
              <p className="pillar-item__desc">Privacy controls that protect journalistic sources — including contributor data, anonymous tip channels and editorial-CRM segregation.</p>
            </div>
            <div className="pillar-item">
              <h4 className="pillar-item__title">Reader analytics &amp; profiling</h4>
              <p className="pillar-item__desc">DPIAs for behavioural profiling, paywall analytics and recommendation engines — including the lawful-basis analysis for each.</p>
            </div>
            <div className="pillar-item">
              <h4 className="pillar-item__title">Public-interest exemptions</h4>
              <p className="pillar-item__desc">Practical guidance on the journalism, research and public-interest exemptions across DPDPA, GDPR and GCC frameworks.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="pillar" id="education">
        <div className="container">
          <div className="pillar__head reveal">
            <span className="pillar__no">03</span>
            <div>
              <h2 className="display pillar__title">Education &amp; E-Learning</h2>
              <p className="pillar__intro">Minor data sits at the centre of every K-12, EdTech and higher-education privacy program. The standard is higher, the stakes are personal, and the regulatory expectations — particularly the UAE Child Digital Safety regime and DPDPA's parental consent requirements — are uncompromising.</p>
            </div>
          </div>
          <div className="pillar__items reveal">
            <div className="pillar-item">
              <h4 className="pillar-item__title">Parental consent &amp; verifiable age-gating</h4>
              <p className="pillar-item__desc">Engineered parental-consent architecture under DPDPA Section 9, UAE Child Digital Safety, and COPPA-class principles.</p>
            </div>
            <div className="pillar-item">
              <h4 className="pillar-item__title">Learning analytics &amp; profiling</h4>
              <p className="pillar-item__desc">DPIAs for learning analytics platforms — including AI-driven adaptive learning and the lawful-basis review every regulator now expects.</p>
            </div>
            <div className="pillar-item">
              <h4 className="pillar-item__title">Student record retention &amp; transcript transfer</h4>
              <p className="pillar-item__desc">Long-tail retention frameworks, secure transcript transfer and the cross-border safeguards for international student mobility.</p>
            </div>
            <div className="pillar-item">
              <h4 className="pillar-item__title">EdTech vendor privacy review</h4>
              <p className="pillar-item__desc">Third-party assessment of every EdTech tool touching minor data — including conditional approval frameworks for procurement.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="pillar" id="hospitality">
        <div className="container">
          <div className="pillar__head reveal">
            <span className="pillar__no">04</span>
            <div>
              <h2 className="display pillar__title">Hospitality</h2>
              <p className="pillar__intro">Reservation systems, loyalty programs, biometric access and guest analytics — across multi-property, multi-jurisdiction operations. Privacy here is operational, real-time, and inseparable from guest experience.</p>
            </div>
          </div>
          <div className="pillar__items reveal">
            <div className="pillar-item">
              <h4 className="pillar-item__title">Loyalty program privacy architecture</h4>
              <p className="pillar-item__desc">Group-wide loyalty data flows, profiling controls, and the cross-property consent architecture that lets a single guest-record travel lawfully.</p>
            </div>
            <div className="pillar-item">
              <h4 className="pillar-item__title">Biometric guest access</h4>
              <p className="pillar-item__desc">DPIAs for facial recognition, biometric room access and contactless check-in — with the consent-and-alternative pathways every regulator requires.</p>
            </div>
            <div className="pillar-item">
              <h4 className="pillar-item__title">CCTV &amp; behavioural analytics</h4>
              <p className="pillar-item__desc">Property-level surveillance governance, signage compliance, and retention controls for footage and derived analytics.</p>
            </div>
            <div className="pillar-item">
              <h4 className="pillar-item__title">Cross-border booking &amp; payment</h4>
              <p className="pillar-item__desc">Transfer mechanisms for OTA integrations, cross-border payments and the data-sharing flows inherent to multi-property operations.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="pillar" id="commercial">
        <div className="container">
          <div className="pillar__head reveal">
            <span className="pillar__no">05</span>
            <div>
              <h2 className="display pillar__title">Commercial</h2>
              <p className="pillar__intro">B2B SaaS, e-commerce and retail enterprises — consent infrastructure, marketing data flows, vendor contracts and the cross-border transfer mechanics that scale with growth.</p>
            </div>
          </div>
          <div className="pillar__items reveal">
            <div className="pillar-item">
              <h4 className="pillar-item__title">Marketing &amp; CRM consent</h4>
              <p className="pillar-item__desc">Consent strings, lawful-basis records and the marketing-platform architecture that withstands a regulator inspection.</p>
            </div>
            <div className="pillar-item">
              <h4 className="pillar-item__title">SaaS privacy posture</h4>
              <p className="pillar-item__desc">Sub-processor governance, customer DPA architecture, and the data-residency commitments your enterprise customers will increasingly demand.</p>
            </div>
            <div className="pillar-item">
              <h4 className="pillar-item__title">E-commerce data flows</h4>
              <p className="pillar-item__desc">Customer-data architecture across storefront, payment, fulfilment and analytics — with the lawful basis mapped for each downstream use.</p>
            </div>
            <div className="pillar-item">
              <h4 className="pillar-item__title">Cross-border transfer engineering</h4>
              <p className="pillar-item__desc">SCC architecture, TIA libraries and the ongoing transfer-monitoring program that keeps cross-border flows defensible as regulations shift.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="pillar" id="transportation">
        <div className="container">
          <div className="pillar__head reveal">
            <span className="pillar__no">06</span>
            <div>
              <h2 className="display pillar__title">Transportation &amp; Mobility</h2>
              <p className="pillar__intro">Telematics, ride-sharing, fleet data and biometric driver monitoring — including the cross-border transfer mechanisms for regional fleet and logistics operations.</p>
            </div>
          </div>
          <div className="pillar__items reveal">
            <div className="pillar-item">
              <h4 className="pillar-item__title">Telematics &amp; driver monitoring</h4>
              <p className="pillar-item__desc">DPIAs for telematics platforms, driver-behaviour analytics and the consent architecture for fleet operations across jurisdictions.</p>
            </div>
            <div className="pillar-item">
              <h4 className="pillar-item__title">Ride-share &amp; rider data</h4>
              <p className="pillar-item__desc">Two-sided-marketplace privacy architecture — driver data, rider data, location histories, and the lawful-basis split between them.</p>
            </div>
            <div className="pillar-item">
              <h4 className="pillar-item__title">Logistics &amp; supply-chain personal data</h4>
              <p className="pillar-item__desc">Privacy controls for last-mile delivery, recipient data, and the third-party logistics flows that often slip through standard privacy programs.</p>
            </div>
            <div className="pillar-item">
              <h4 className="pillar-item__title">Cross-border fleet data</h4>
              <p className="pillar-item__desc">Transfer mechanisms for regional fleet operations across KSA, the GCC and India — including the regulatory-clock for cross-border vehicle data.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-band">
        <div className="container">
          <div className="cta-band__inner">
            <h2 className="cta-band__title">Sector you don't see <em>here?</em></h2>
            <div>
              <p className="cta-band__intro">We work selectively. If your industry isn't listed and you think there's a fit, talk to us — we'll tell you honestly whether the work matches our practice.</p>
              <Link href="/contact" className="btn btn--primary">Start the conversation <span className="btn__arrow"></span></Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
