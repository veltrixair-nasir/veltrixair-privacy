"use client";

import Link from "next/link";
import { useEffect } from "react";
import "./styles.scss";

export default function GdprPage() {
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
          <div className="page-intro__crumb">Regulation · European Union · United Kingdom</div>
          <h1 className="page-intro__title page-intro__title--stacked display reveal">
            GDPR — the global
            <br />
            benchmark,{" "}
            <em>
              now
              <br />
              diverging
            </em>.
          </h1>
          <p className="page-intro__lede reveal">The EU General Data Protection Regulation defined the modern privacy landscape — every framework on the other pages of this site is descended from it, compared to it, or measured against it. The UK retained its own version after Brexit, and through the Data (Use and Access) Act 2025 has now begun to actively diverge — particularly on automated decision-making, recognised legitimate interests, and DSAR mechanics. EU adequacy held in July 2025; the divergence is real but the bridge stands. This page is the working brief for organisations operating into the EEA, the UK, or both.</p>

          <div className="glance reveal">
            <div className="glance__item">
              <span className="glance__label">EU GDPR</span>
              <span className="glance__value">Regulation 2016/679<small>Effective 25 May 2018</small></span>
            </div>
            <div className="glance__item">
              <span className="glance__label">UK GDPR</span>
              <span className="glance__value">Retained EU law<small>Plus DPA 2018 + DUAA 2025</small></span>
            </div>
            <div className="glance__item">
              <span className="glance__label">Maximum penalty</span>
              <span className="glance__value">€20M / 4% turnover<small>Whichever is higher (UK: £17.5M)</small></span>
            </div>
            <div className="glance__item">
              <span className="glance__label">Adequacy status</span>
              <span className="glance__value">UK adequate<small>Held July 2025 post-DUAA</small></span>
            </div>
          </div>
        </div>
      </section>

      {/* Two GDPRs panel */}
      <section className="section">
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">01 — Two GDPRs, one foundation</span>
              <h2 className="display h2 sec-head__title mt-m">Common ancestry, <em>diverging</em> futures.</h2>
            </div>
            <div className="sec-head__intro">
              <p>The EU GDPR is the source. The UK GDPR is the post-Brexit retained version, operating alongside the Data Protection Act 2018. For five years they were operationally identical. The Data (Use and Access) Act 2025 — Royal Assent 19 June 2025 — changed that. The frameworks now share most of their text but diverge meaningfully on automated decision-making, lawful bases, DSAR mechanics and a number of operational details. Both regimes still anchor to the same global standards.</p>
            </div>
          </div>

          <div className="juris-panel reveal">

            <div className="juris juris--eu">
              <div className="juris__head">
                <span className="juris__code">EU</span>
              </div>
              <h3 className="juris__name">EU GDPR</h3>
              <span className="juris__law">Regulation (EU) 2016/679</span>
              <div className="juris__field">
                <span className="juris__field-label">Regulator</span>
                <span className="juris__field-value">National DPAs · EDPB coordination</span>
              </div>
              <div className="juris__field">
                <span className="juris__field-label">Coverage</span>
                <span className="juris__field-value">EEA-resident data subjects · extra-territorial Art. 3(2)</span>
              </div>
              <div className="juris__field">
                <span className="juris__field-label">Lawful bases</span>
                <span className="juris__field-value">Six bases (Art. 6) including legitimate interests</span>
              </div>
              <div className="juris__field">
                <span className="juris__field-label">Maximum penalty</span>
                <span className="juris__field-value">€20M or 4% global turnover</span>
              </div>
              <div className="juris__highlight">
                <strong>Distinctive feature</strong>
                The world's most-enforced privacy framework. Multi-billion euro fines, including Meta €1.2bn (May 2023), Amazon €746m, TikTok €530m (May 2025). The CJEU's Schrems II decision reshaped international transfers globally. Effectively the global privacy benchmark.
              </div>
            </div>

            <div className="juris juris--uk">
              <div className="juris__head">
                <span className="juris__code">UK</span>
              </div>
              <h3 className="juris__name">UK GDPR + DPA 2018 + DUAA</h3>
              <span className="juris__law">Retained EU law + Data Protection Act 2018 + Data (Use and Access) Act 2025</span>
              <div className="juris__field">
                <span className="juris__field-label">Regulator</span>
                <span className="juris__field-value">Information Commissioner's Office (ICO)</span>
              </div>
              <div className="juris__field">
                <span className="juris__field-label">Coverage</span>
                <span className="juris__field-value">UK-resident data subjects · extra-territorial mirror</span>
              </div>
              <div className="juris__field">
                <span className="juris__field-label">Lawful bases</span>
                <span className="juris__field-value">Seven bases — added Recognised Legitimate Interests (RLI) under DUAA</span>
              </div>
              <div className="juris__field">
                <span className="juris__field-label">Maximum penalty</span>
                <span className="juris__field-value">£17.5M or 4% global turnover</span>
              </div>
              <div className="juris__highlight">
                <strong>Distinctive feature</strong>
                The most actively reformed major privacy regime. Three waves of reform attempts since 2022 — DPDI (1), DPDI (2), and finally the DUAA which received Royal Assent 19 June 2025. Most provisions in force from 5 February 2026. EU adequacy held under the new framework.
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* EU GDPR deep dive */}
      <section className="section section--alt" style={{ background: "rgba(239,230,248,0.4)" }}>
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">02 — EU GDPR</span>
              <h2 className="display h2 sec-head__title mt-m">The <em>global</em> benchmark.</h2>
            </div>
            <div className="sec-head__intro">
              <p>The General Data Protection Regulation entered force on 25 May 2018 — replacing the 1995 Data Protection Directive and introducing direct effect across all EU member states. Eight years on, it is the most enforced privacy framework in the world, with cumulative fines exceeding €5 billion and a body of regulatory guidance and case law that defines current practice not just in Europe but globally.</p>
            </div>
          </div>

          <div className="country-detail reveal">
            <div className="country-detail__sidebar">
              <div className="country-detail__hero">
                <span className="country-detail__big-code">EU</span>
                <span className="country-detail__big-name">European Union</span>
              </div>
              <div className="country-detail__quick">
                <div className="country-detail__quick-item">
                  <span className="country-detail__quick-label">Primary law</span>
                  <span className="country-detail__quick-value">Regulation (EU) 2016/679</span>
                </div>
                <div className="country-detail__quick-item">
                  <span className="country-detail__quick-label">Adopted</span>
                  <span className="country-detail__quick-value">14 April 2016</span>
                </div>
                <div className="country-detail__quick-item">
                  <span className="country-detail__quick-label">Effective</span>
                  <span className="country-detail__quick-value">25 May 2018</span>
                </div>
                <div className="country-detail__quick-item">
                  <span className="country-detail__quick-label">Regulator</span>
                  <span className="country-detail__quick-value">27 national DPAs · EDPB coordination</span>
                </div>
                <div className="country-detail__quick-item">
                  <span className="country-detail__quick-label">Penalty ceiling</span>
                  <span className="country-detail__quick-value">€20M or 4% global turnover</span>
                </div>
              </div>
            </div>

            <div className="country-detail__body">
              <div className="country-detail__section">
                <h4>What it covers</h4>
                <p>Processing of personal data in the context of activities of an establishment in the EU, regardless of where processing takes place. Plus extra-territorial reach under Article 3(2) — non-EU controllers and processors offering goods/services to EEA-resident data subjects, or monitoring their behaviour. Excludes processing by competent authorities for law enforcement (Law Enforcement Directive 2016/680 covers that), national security, and purely personal/household activity.</p>
              </div>
              <div className="country-detail__section">
                <h4>The enforcement reality</h4>
                <p>The fine regime under Article 83 has produced multi-billion euro outcomes. Meta — €1.2 billion (May 2023, Irish DPC, transfer mechanisms). Amazon — €746 million (Luxembourg, 2021). TikTok — €530 million (May 2025, Irish DPC, transfers to China). Beyond headline fines, the practical day-to-day discipline is shaped by the EDPB's binding decisions, national DPA guidance, and a substantial body of CJEU case law — including Schrems II (transfers), Planet49 (cookies), and Bindl (right to be forgotten).</p>
              </div>
              <div className="country-detail__points">
                <div className="country-detail__point">
                  <h5>Lawful bases (Art. 6)</h5>
                  <p>Six bases: consent, contract, legal obligation, vital interests, public interest / official authority, legitimate interests. Each with its own conditions and proper applicability test.</p>
                </div>
                <div className="country-detail__point">
                  <h5>DPO regime (Art. 37)</h5>
                  <p>Mandatory for public authorities, large-scale regular monitoring, large-scale special category data. Must be independent, expert, reachable. Reports to highest management.</p>
                </div>
                <div className="country-detail__point">
                  <h5>International transfers (Ch. V)</h5>
                  <p>Adequacy decisions (Art. 45), SCCs (Art. 46, 2021 modular set), BCRs (Art. 47), derogations (Art. 49). Schrems II requires Transfer Impact Assessment for non-adequate corridors.</p>
                </div>
                <div className="country-detail__point">
                  <h5>Breach notification (Art. 33-34)</h5>
                  <p>72-hour notification to supervisory authority. Individual notification where high risk. NIS2 sectoral overlay for critical entities adds 24-hour early warning.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* UK GDPR deep dive */}
      <section className="section">
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">03 — UK GDPR + DUAA 2025</span>
              <h2 className="display h2 sec-head__title mt-m">The framework that <em>actively reforms</em>.</h2>
            </div>
            <div className="sec-head__intro">
              <p>The UK retained the GDPR text after Brexit, supplementing it with the Data Protection Act 2018. For five years the regime ran in lock-step with the EU. The Data (Use and Access) Act 2025 — third attempt at reform after two failed DPDI bills — received Royal Assent on 19 June 2025, with most provisions in force from 5 February 2026. The reform is targeted rather than radical, deliberately calibrated to preserve EU adequacy while introducing meaningful divergence on specific operational areas.</p>
            </div>
          </div>

          <div className="country-detail reveal">
            <div className="country-detail__sidebar">
              <div className="country-detail__hero">
                <span className="country-detail__big-code">UK</span>
                <span className="country-detail__big-name">United Kingdom</span>
              </div>
              <div className="country-detail__quick">
                <div className="country-detail__quick-item">
                  <span className="country-detail__quick-label">Primary law</span>
                  <span className="country-detail__quick-value">UK GDPR + DPA 2018</span>
                </div>
                <div className="country-detail__quick-item">
                  <span className="country-detail__quick-label">Reform act</span>
                  <span className="country-detail__quick-value">Data (Use and Access) Act 2025</span>
                </div>
                <div className="country-detail__quick-item">
                  <span className="country-detail__quick-label">DUAA Royal Assent</span>
                  <span className="country-detail__quick-value">19 June 2025</span>
                </div>
                <div className="country-detail__quick-item">
                  <span className="country-detail__quick-label">Most provisions in force</span>
                  <span className="country-detail__quick-value">5 February 2026</span>
                </div>
                <div className="country-detail__quick-item">
                  <span className="country-detail__quick-label">Regulator</span>
                  <span className="country-detail__quick-value">Information Commissioner's Office</span>
                </div>
                <div className="country-detail__quick-item">
                  <span className="country-detail__quick-label">Penalty ceiling</span>
                  <span className="country-detail__quick-value">£17.5M or 4% global turnover</span>
                </div>
              </div>
            </div>

            <div className="country-detail__body">
              <div className="country-detail__section">
                <h4>The reform context</h4>
                <p>The DUAA is the third major reform attempt — succeeding two earlier DPDI Bills that expired in Parliament. The earlier bills proposed more radical departure from EU GDPR; concerns about EU adequacy renewal — set to expire December 2025 — pushed the government toward a more measured DUAA text. The European Commission launched the process to adopt new adequacy decisions on 22 July 2025, confirming the UK regime remained adequate notwithstanding the DUAA changes.</p>
              </div>
              <div className="country-detail__section">
                <h4>Adequacy holds — for now</h4>
                <p>UK adequacy was originally conferred in June 2021. The decisions were due to expire June 2025; were extended to December 2025 to allow DUAA assessment; and the European Commission moved to adopt new adequacy decisions in July 2025. The position is stable but not permanent — future divergence (particularly any future expansion of the DUAA or successor reforms) could trigger renewed adequacy review. Practitioners should treat adequacy as an ongoing watch item, not a settled matter.</p>
              </div>
              <div className="country-detail__points">
                <div className="country-detail__point">
                  <h5>ICO enforcement</h5>
                  <p>Active enforcement track record. Penalty ceilings: £17.5M / 4% standard, £8.7M / 2% lower tier. Recent material fines on TikTok (children's data), Clearview AI, multiple data brokers.</p>
                </div>
                <div className="country-detail__point">
                  <h5>DUAA implementation</h5>
                  <p>Provisions taking effect in phases — most on 5 February 2026, others requiring further commencement regulations and ICO guidance through 2026.</p>
                </div>
                <div className="country-detail__point">
                  <h5>What didn't change</h5>
                  <p>RoPA still required. UK representative still required for foreign controllers. DSAR refusal grounds for vexatious requests not extended (DPDI proposal that didn't survive).</p>
                </div>
                <div className="country-detail__point">
                  <h5>What did change</h5>
                  <p>RLI lawful basis added. ADM regime fundamentally reworked. DSAR clock-stopping permitted. International transfers reformed. ICO governance overhauled. Children's data new provisions.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DUAA divergence callout */}
      <section className="section section--alt" style={{ background: "rgba(239,230,248,0.4)" }}>
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">04 — Where the DUAA actually diverges</span>
              <h2 className="display h2 sec-head__title mt-m">Six <em>real</em> changes from the EU regime.</h2>
            </div>
            <div className="sec-head__intro">
              <p>The DUAA is targeted reform — most of the UK GDPR remains identical to the EU GDPR, but there are six specific areas where divergence is now operationally real. Multinational organisations operating into both EU and UK need to understand each — for UK-only processing the new flexibilities can be material; for cross-jurisdictional processing the divergence creates compliance complexity rather than relief.</p>
            </div>
          </div>

          <div className="duaa-call reveal">
            <div className="duaa-call__lead">
              <span className="duaa-call__badge">Data (Use and Access) Act 2025</span>
              <h3 className="duaa-call__title">Six <em>operational</em> divergences.</h3>
              <p className="duaa-call__intro">Each of the six changes below alters specific UK GDPR mechanics. None changes the core protective architecture — but each creates UK-specific operational practice that diverges from EU GDPR baseline.</p>
            </div>
            <div className="duaa-call__obs">
              <div className="duaa-ob">
                <span className="duaa-ob__num">D — 01</span>
                <h4 className="duaa-ob__title">Recognised Legitimate Interests</h4>
                <p className="duaa-ob__desc">A new seventh lawful basis under Article 6(1) of UK GDPR — "Recognised Legitimate Interests" (RLI). Defined categories where the legitimate interests balancing test does not need to be performed.</p>
                <span className="duaa-ob__cite">UK GDPR Art. 6(1) — new RLI</span>
              </div>
              <div className="duaa-ob">
                <span className="duaa-ob__num">D — 02</span>
                <h4 className="duaa-ob__title">Article 22 replaced</h4>
                <p className="duaa-ob__desc">The most significant divergence. Article 22 (automated decision-making prohibition) repealed and replaced with new Articles 22A — 22D. ADM with significant effects now generally permitted with safeguards, not prohibited by default.</p>
                <span className="duaa-ob__cite">UK GDPR Arts. 22A — 22D</span>
              </div>
              <div className="duaa-ob">
                <span className="duaa-ob__num">D — 03</span>
                <h4 className="duaa-ob__title">DSAR clock-stopping</h4>
                <p className="duaa-ob__desc">Controllers may stop the DSAR response clock when they reasonably need clarification of scope from the requester. Not in the EU regime — practical operational relief for UK-only DSAR handling.</p>
                <span className="duaa-ob__cite">DUAA ss. 75 — 79</span>
              </div>
              <div className="duaa-ob">
                <span className="duaa-ob__num">D — 04</span>
                <h4 className="duaa-ob__title">International transfers reform</h4>
                <p className="duaa-ob__desc">Chapter V of UK GDPR amended through DUAA Schedules 7 — 9. New "data protection test" framework for adequacy assessments. Practical effect: more flexibility for UK adequacy decisions, but core SCC / BCR mechanics retained.</p>
                <span className="duaa-ob__cite">DUAA s. 85 + Schedules 7 — 9</span>
              </div>
              <div className="duaa-ob">
                <span className="duaa-ob__num">D — 05</span>
                <h4 className="duaa-ob__title">RAS purposes consolidated</h4>
                <p className="duaa-ob__desc">New Chapter 8A in UK GDPR. Research, archiving and statistics ("RAS purposes") consolidated under one set of safeguards — combining what was Article 89 plus DPA 2018 s.19. Operational simplification for legitimate research processing.</p>
                <span className="duaa-ob__cite">UK GDPR Ch. 8A · new Art. 84A</span>
              </div>
              <div className="duaa-ob">
                <span className="duaa-ob__num">D — 06</span>
                <h4 className="duaa-ob__title">ICO governance reform</h4>
                <p className="duaa-ob__desc">Composition and powers of the Information Commissioner's Office reformed. Move toward statutory board structure. New duties on the ICO regarding growth and innovation balance. Practical effect on enforcement style still developing.</p>
                <span className="duaa-ob__cite">DUAA ICO provisions</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison matrix */}
      <section className="section">
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">05 — EU vs UK matrix</span>
              <h2 className="display h2 sec-head__title mt-m">The two regimes, <em>side by side</em>.</h2>
            </div>
            <div className="sec-head__intro">
              <p>Working comparison matrix for groups operating into both EU and UK. The Diverges chip flags the points where the DUAA introduced UK-specific change. For most processing, the regimes remain operationally close enough that a single program with UK-specific overlays handles both. For ADM-heavy processing or RLI-reliant operations, the divergence is material enough to warrant explicit jurisdictional split.</p>
            </div>
          </div>

          <div className="reveal">
            <table className="matrix-table">
              <thead>
                <tr>
                  <th style={{ width: "24%" }}>Dimension</th>
                  <th className="matrix-th-juris" style={{ width: "38%" }}><span className="matrix-juris-code">EU</span><br /><span style={{ fontSize: "11px", letterSpacing: "0.1em" }}>EU GDPR</span></th>
                  <th className="matrix-th-juris" style={{ width: "38%" }}><span className="matrix-juris-code">UK</span><br /><span style={{ fontSize: "11px", letterSpacing: "0.1em" }}>UK GDPR + DUAA 2025</span></th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td data-label="Dimension"><span className="matrix-dim">Primary instrument</span></td>
                  <td data-label="EU" className="matrix-cell"><strong>Regulation (EU) 2016/679</strong>Direct effect across EEA</td>
                  <td data-label="UK" className="matrix-cell"><strong>UK GDPR + DPA 2018 + DUAA 2025</strong>Retained EU law as amended</td>
                </tr>
                <tr>
                  <td data-label="Dimension"><span className="matrix-dim">Regulator</span></td>
                  <td data-label="EU" className="matrix-cell"><strong>27 national DPAs</strong>EDPB coordinates; one-stop-shop for cross-border</td>
                  <td data-label="UK" className="matrix-cell"><strong>ICO</strong>Single national regulator</td>
                </tr>
                <tr>
                  <td data-label="Dimension"><span className="matrix-dim">Lawful bases (Art. 6)</span></td>
                  <td data-label="EU" className="matrix-cell"><strong>Six bases</strong>Consent, contract, legal obligation, vital interests, public interest, legitimate interests</td>
                  <td data-label="UK" className="matrix-cell"><strong>Seven bases<span className="matrix-diverge">Diverges</span></strong>Six EU bases + Recognised Legitimate Interests (RLI)</td>
                </tr>
                <tr>
                  <td data-label="Dimension"><span className="matrix-dim">Automated decisions (Art. 22)</span></td>
                  <td data-label="EU" className="matrix-cell"><strong>Prohibited by default</strong>Unless narrow exception applies — explicit consent, contract, legal authority</td>
                  <td data-label="UK" className="matrix-cell"><strong>Generally permitted with safeguards<span className="matrix-diverge">Diverges</span></strong>Art. 22 replaced by 22A — 22D; legitimate interests acceptable for non-special-category ADM</td>
                </tr>
                <tr>
                  <td data-label="Dimension"><span className="matrix-dim">DPO requirement (Art. 37)</span></td>
                  <td data-label="EU" className="matrix-cell"><strong>Three triggers</strong>Public authority, large-scale regular monitoring, large-scale special category</td>
                  <td data-label="UK" className="matrix-cell"><strong>Three triggers</strong>Same as EU; DUAA did not change DPO appointment grounds</td>
                </tr>
                <tr>
                  <td data-label="Dimension"><span className="matrix-dim">DSAR mechanics</span></td>
                  <td data-label="EU" className="matrix-cell"><strong>One-month response window</strong>Extendable by 2 months for complex / numerous; manifestly unfounded refusal limited</td>
                  <td data-label="UK" className="matrix-cell"><strong>One-month + clock-stop<span className="matrix-diverge">Diverges</span></strong>Controllers may stop the clock when reasonably needing scope clarification (DUAA ss.75 — 79)</td>
                </tr>
                <tr>
                  <td data-label="Dimension"><span className="matrix-dim">Breach notification</span></td>
                  <td data-label="EU" className="matrix-cell"><strong>72 hours to DPA</strong>Individuals notified where high risk · NIS2 24-hour overlay for critical entities</td>
                  <td data-label="UK" className="matrix-cell"><strong>72 hours to ICO</strong>Same threshold as EU; aligned breach notification regime</td>
                </tr>
                <tr>
                  <td data-label="Dimension"><span className="matrix-dim">International transfers (Ch. V)</span></td>
                  <td data-label="EU" className="matrix-cell"><strong>Adequacy + SCCs + BCRs</strong>Schrems II TIA requirement; new EU-US Data Privacy Framework (Jul 2023)</td>
                  <td data-label="UK" className="matrix-cell"><strong>Reformed under DUAA<span className="matrix-diverge">Diverges</span></strong>New "data protection test"; UK SCCs / IDTA + Addendum mechanics retained</td>
                </tr>
                <tr>
                  <td data-label="Dimension"><span className="matrix-dim">Research / archiving (RAS)</span></td>
                  <td data-label="EU" className="matrix-cell"><strong>Article 89 safeguards</strong>Member-state derogations possible; fragmented in practice</td>
                  <td data-label="UK" className="matrix-cell"><strong>New Chapter 8A<span className="matrix-diverge">Diverges</span></strong>RAS purposes consolidated; clearer single safeguards regime</td>
                </tr>
                <tr>
                  <td data-label="Dimension"><span className="matrix-dim">Penalty ceiling</span></td>
                  <td data-label="EU" className="matrix-cell"><strong>€20M or 4% turnover</strong>Whichever higher; lower tier €10M / 2%</td>
                  <td data-label="UK" className="matrix-cell"><strong>£17.5M or 4% turnover</strong>Whichever higher; lower tier £8.7M / 2%</td>
                </tr>
                <tr>
                  <td data-label="Dimension"><span className="matrix-dim">Enforcement maturity</span></td>
                  <td data-label="EU" className="matrix-cell"><strong>€5bn+ cumulative fines</strong>Meta €1.2bn, TikTok €530m, Amazon €746m; deep CJEU case law</td>
                  <td data-label="UK" className="matrix-cell"><strong>Active ICO enforcement</strong>TikTok children's data, Clearview AI, data brokers; new ICO governance under DUAA</td>
                </tr>
                <tr>
                  <td data-label="Dimension"><span className="matrix-dim">Cross-flow status</span></td>
                  <td data-label="EU" className="matrix-cell"><strong>Adequacy decision in place</strong>UK adequate; July 2025 process to renew under post-DUAA framework</td>
                  <td data-label="UK" className="matrix-cell"><strong>Adequacy held</strong>EU declared UK adequate post-DUAA; future divergence remains a watch item</td>
                </tr>
              </tbody>
            </table>

            <p style={{ marginTop: "24px", fontSize: "13.5px", lineHeight: "1.6", color: "var(--ink-soft)", maxWidth: "80ch" }}>
              <strong style={{ fontFamily: "var(--font-display)", fontWeight: "500", color: "var(--ink)" }}>For most multinational programs, a single GDPR-aligned operating model still works.</strong> Treat the EU regime as the baseline, layer UK-specific overlays for the four divergences (RLI, ADM, DSAR clock-stop, RAS purposes) in UK-only processing flows. Where ADM is core to product — recruitment platforms, lending decisions, content moderation — the divergence is material enough to warrant explicit jurisdictional design rather than a single program.
            </p>
          </div>
        </div>
      </section>

      {/* What the work looks like */}
      <section className="section section--alt" style={{ background: "rgba(239,230,248,0.4)" }}>
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">06 — What the work looks like</span>
              <h2 className="display h2 sec-head__title mt-m">Eleven workstreams GDPR <em>actually triggers</em>.</h2>
            </div>
            <div className="sec-head__intro">
              <p>Practical workstreams for organisations operating into the EEA, the UK, or both. Most clients already have some GDPR program in place — the work is more often gap-closing, audit-readiness and divergence-mapping than ground-up build. Where ground-up build is needed (typical for new market entry from outside Europe), the workstreams below are the structural baseline.</p>
            </div>
          </div>

          <div className="services-grid reveal">

            <div className="service">
              <span className="service__no">W-01</span>
              <h3 className="service__title">EU / UK readiness assessment</h3>
              <p className="service__desc">Diagnostic against EU GDPR and UK GDPR (post-DUAA). Gap report against current state, prioritised remediation, divergence-aware program design. Where the organisation has existing GDPR posture, reassessment for DUAA changes lands as targeted update rather than full rebuild.</p>
            </div>

            <div className="service">
              <span className="service__no">W-02</span>
              <h3 className="service__title">Divergence mapping</h3>
              <p className="service__desc">For multinationals — explicit mapping of where EU and UK regimes now differ. ADM operations, RLI-reliant processing, DSAR workflows, RAS-purposes processing all require jurisdiction-specific design. Single-program-with-overlays vs. fully-split-program decision sits here.</p>
            </div>

            <div className="service">
              <span className="service__no">W-03</span>
              <h3 className="service__title">DPO appointment &amp; function</h3>
              <p className="service__desc">Trigger assessment under EU GDPR Art. 37 / UK GDPR Art. 37. DPO recruitment, qualification, independence, reporting line. For multinationals, single DPO function with EU-rep and UK-rep coverage. DPOaaS arrangements common where in-house hire is not justified.</p>
            </div>

            <div className="service">
              <span className="service__no">W-04</span>
              <h3 className="service__title">RoPA &amp; data inventory</h3>
              <p className="service__desc">Records of Processing under Article 30. Single integrated register with regime-tagging. For ADM-heavy organisations, additional Article 22 / 22A — D processing inventory. Sub-processor mapping; international flow visibility.</p>
            </div>

            <div className="service">
              <span className="service__no">W-05</span>
              <h3 className="service__title">DPIA library</h3>
              <p className="service__desc">DPIA methodology aligned to Article 35. DPIA library covering all high-risk processing. Active register, sign-off governance, refresh cycle on material change. EDPB and ICO methodology guidance both incorporated.</p>
            </div>

            <div className="service">
              <span className="service__no">W-06</span>
              <h3 className="service__title">International transfers</h3>
              <p className="service__desc">Inventory of cross-border flows. Schrems II Transfer Impact Assessment for EU-to-non-adequate corridors. EU SCCs (2021 modular set) for EU outbound. UK IDTA + UK Addendum for UK outbound. EU-US Data Privacy Framework where applicable.</p>
            </div>

            <div className="service">
              <span className="service__no">W-07</span>
              <h3 className="service__title">Consent &amp; lawful basis architecture</h3>
              <p className="service__desc">Consent flow design meeting Article 7 standards. Lawful basis register for non-consent processing. For UK, RLI assessment for processing falling within the new recognised categories. EU separate balancing test for Art. 6(1)(f) legitimate interests.</p>
            </div>

            <div className="service">
              <span className="service__no">W-08</span>
              <h3 className="service__title">DSR machinery</h3>
              <p className="service__desc">Operational mechanism for Articles 12 — 22 rights. One-month response window with documented extension protocol. For UK, DUAA clock-stop protocol where scope clarification needed. Channel accessibility, ID verification, response templates.</p>
            </div>

            <div className="service">
              <span className="service__no">W-09</span>
              <h3 className="service__title">ADM governance overlay</h3>
              <p className="service__desc">Where ADM is in scope — Article 22 (EU) and 22A — 22D (UK) governance. EU explicit consent / contractual basis design. UK safeguard architecture (information, response opportunity, human intervention, contestability). Material divergence point — separate workflow design typically required.</p>
            </div>

            <div className="service">
              <span className="service__no">W-10</span>
              <h3 className="service__title">Breach response playbook</h3>
              <p className="service__desc">72-hour notification protocol — EU national DPA and UK ICO mechanisms. Multi-jurisdiction breach choreography for incidents touching both. NIS2 24-hour overlay for critical entities under EU regime. Coordinated drafting; consistent factual narrative across jurisdictions.</p>
            </div>

            <div className="service">
              <span className="service__no">W-11</span>
              <h3 className="service__title">EU representative &amp; UK representative</h3>
              <p className="service__desc">For controllers / processors outside EEA / UK, mandatory representative appointments under Article 27 EU GDPR and equivalent UK provisions. Practical engagement of representative service providers, contact-point publication, regulator-facing role.</p>
            </div>

          </div>
        </div>
      </section>

      {/* Engagement routing */}
      <section className="section">
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">07 — How this is delivered</span>
              <h2 className="display h2 sec-head__title mt-m">Three engagement <em>shapes</em>.</h2>
            </div>
            <div className="sec-head__intro">
              <p>GDPR work is delivered through one of three engagement shapes — depending on whether the program needs building, operating, or specialist input. For organisations entering EU / UK markets for the first time, the build is substantial. For groups with established programs, the work is typically divergence reassessment plus DUAA-driven update.</p>
            </div>
          </div>

          <div className="routing reveal">

            <Link href="/project-engagement" className="route">
              <span className="route__shape">Engagement shape · 01</span>
              <h3 className="route__title">As a project — build or refresh</h3>
              <p className="route__desc">For organisations entering EU / UK markets, or with material program gaps. End-to-end build: readiness, RoPA, DPIA library, transfer mechanism, DSR machinery, ADM governance, breach playbook. Or refresh-engagement for established programs adapting to DUAA changes.</p>
              <div className="route__details">
                <div className="route__detail"><span>Typical duration</span><strong>12 — 18 weeks</strong></div>
                <div className="route__detail"><span>Fee band</span><strong>SAR 280k — 600k</strong></div>
                <div className="route__detail"><span>Output</span><strong>Working program + handoff</strong></div>
              </div>
              <div className="route__link">See Project Engagement <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg></div>
            </Link>

            <Link href="/dpo-as-a-service" className="route">
              <span className="route__shape">Engagement shape · 02</span>
              <h3 className="route__title">DPOaaS — for triggered DPO</h3>
              <p className="route__desc">For organisations triggered into mandatory DPO appointment under Article 37. Named DPO carried, DPA / ICO-facing, board-engaged. For multinationals, single DPO function covering both EU and UK regimes with appropriate independence and resourcing.</p>
              <div className="route__details">
                <div className="route__detail"><span>Commitment</span><strong>12-month retainer</strong></div>
                <div className="route__detail"><span>Fee model</span><strong>Monthly tier-based</strong></div>
                <div className="route__detail"><span>Coverage</span><strong>EU / UK regulator-facing DPO</strong></div>
              </div>
              <div className="route__link">See DPOaaS <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg></div>
            </Link>

            <Link href="/advisory-retainer" className="route">
              <span className="route__shape">Engagement shape · 03</span>
              <h3 className="route__title">On call — GDPR specialist</h3>
              <p className="route__desc">For organisations with in-house privacy capability needing senior backup on harder GDPR questions — Schrems II analysis, Art. 22 / 22A — D ADM design, RLI assessment, DUAA divergence interpretation, regulator escalation strategy. Block-hour retainer.</p>
              <div className="route__details">
                <div className="route__detail"><span>Commitment</span><strong>12-month, hour-banked</strong></div>
                <div className="route__detail"><span>Fee model</span><strong>SAR 65k — 220k / yr</strong></div>
                <div className="route__detail"><span>Coverage</span><strong>EU / UK specialist</strong></div>
              </div>
              <div className="route__link">See Advisory Retainer <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg></div>
            </Link>

          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section--alt" style={{ background: "rgba(239,230,248,0.4)" }}>
        <div className="container">
          <div className="sec-head reveal">
            <div>
              <span className="eyebrow">08 — Common questions</span>
              <h2 className="display h2 sec-head__title mt-m">Things people <em>ask</em> on first call.</h2>
            </div>
            <div className="sec-head__intro">
              <p>Common GDPR questions in late 2025 / early 2026 — particularly around the DUAA divergence and what it means operationally for organisations that already have established GDPR programs.</p>
            </div>
          </div>

          <div className="faq-list reveal">
            <div className="faq">
              <div className="faq__q">Do we need separate EU and UK privacy programs?<span className="faq__sign">＋</span></div>
              <div className="faq__a">For most organisations, no — a single GDPR-aligned operating model with UK-specific overlays still works. Treat EU GDPR as the baseline, layer DUAA overlays for UK-only processing on the four divergence points (Recognised Legitimate Interests, ADM, DSAR clock-stop, RAS purposes consolidation). Where ADM is genuinely core to your product or service — recruitment platforms, automated lending, content moderation — the divergence is material enough to warrant explicit jurisdictional design. For everyone else, single program with overlays is the right approach and the cheaper one.</div>
            </div>
            <div className="faq">
              <div className="faq__q">Has UK adequacy actually held under the DUAA?<span className="faq__sign">＋</span></div>
              <div className="faq__a">Yes — the European Commission launched the process to adopt new adequacy decisions on 22 July 2025, post-DUAA Royal Assent. The original UK adequacy decisions, set to expire June 2025, were extended to December 2025 to allow DUAA assessment, and the renewal moved through the Commission process. Adequacy holds, but it is not permanent — future UK divergence (whether through DUAA expansion or successor reform) could trigger renewed adequacy review. Practitioners should treat adequacy as an ongoing watch item, not a settled position.</div>
            </div>
            <div className="faq">
              <div className="faq__q">What's actually different about UK ADM after DUAA?<span className="faq__sign">＋</span></div>
              <div className="faq__a">Article 22 of the UK GDPR has been repealed and replaced with Articles 22A — 22D. Under the previous regime (still operative under EU GDPR), solely automated decision-making with significant effects was prohibited unless one of a narrow list of conditions applied (explicit consent, contract necessity, authorising legislation). The DUAA fundamentally inverts this for non-special-category data: ADM is now generally permitted with safeguards, including reliance on legitimate interests. The safeguards required: information to data subjects, ability to respond, meaningful human intervention, contestability of decisions. For automated decisions involving special category data (health, biometric, etc.), the previous restrictive regime substantially continues.</div>
            </div>
            <div className="faq">
              <div className="faq__q">Is the new UK Recognised Legitimate Interest basis worth using?<span className="faq__sign">＋</span></div>
              <div className="faq__a">For the specific categories that fall within RLI — typically national security, crime prevention, safeguarding vulnerable individuals, and certain other defined purposes — yes, RLI removes the legitimate interests balancing test that would otherwise apply. For most commercial processing, the new RLI basis will not apply, and standard Article 6(1)(f) legitimate interests with the LIA still does. RLI is operationally helpful in narrow circumstances, not a general relaxation.</div>
            </div>
            <div className="faq">
              <div className="faq__q">How are international transfers handled post-DUAA?<span className="faq__sign">＋</span></div>
              <div className="faq__a">Chapter V of UK GDPR has been amended through DUAA Schedules 7 — 9, introducing a new "data protection test" framework for adequacy assessments. Practical effect: more flexibility for the UK government to make adequacy decisions about non-EU jurisdictions, but the core SCC / IDTA + UK Addendum mechanics are retained. For UK outbound transfers, the IDTA or the EU SCCs with UK Addendum remain the standard contractual mechanisms. EU outbound transfers continue to use EU SCCs with the standard Schrems II Transfer Impact Assessment requirement.</div>
            </div>
            <div className="faq">
              <div className="faq__q">Do we still need an EU representative if we're UK-based?<span className="faq__sign">＋</span></div>
              <div className="faq__a">Yes — UK-established controllers offering goods or services to EEA-located data subjects, or monitoring their behaviour, must appoint an EU representative under Article 27 of the EU GDPR. Symmetrically, EEA-established controllers offering services into the UK must appoint a UK representative under the UK regime. The DUAA did not change this requirement (one of the DPDI proposals that didn't survive into the final Act). For multinationals operating into both blocks, this often means dual representative appointments — typically through dedicated representative service providers.</div>
            </div>
            <div className="faq">
              <div className="faq__q">What's the practical impact of DSAR clock-stopping?<span className="faq__sign">＋</span></div>
              <div className="faq__a">Under DUAA sections 75 — 79, controllers may stop the DSAR response clock when they reasonably need additional information from the requester to confirm the scope of the request — for example, where the request is broadly worded and could refer to multiple processing contexts. This is an operational improvement for UK DSAR handling and addresses a long-standing source of dispute under the EU regime. The clock resumes once the requester provides clarification (or fails to). This change applies only to UK GDPR; EU DSAR mechanics retain the standard one-month-extendable-by-two-months structure without clock-stop.</div>
            </div>
            <div className="faq">
              <div className="faq__q">When do the DUAA changes actually take effect?<span className="faq__sign">＋</span></div>
              <div className="faq__a">Phased commencement. Royal Assent was 19 June 2025. Most provisions of operational significance to organisations took effect on 5 February 2026. Some provisions require further commencement regulations and ICO guidance, which the ICO is producing on a published timetable through 2026. Practitioners working on UK programs should track the ICO's commencement and guidance schedule — and should treat the DUAA changes as fully operational from February 2026 onward, with individual ICO guidance arriving on a rolling basis through the year.</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-band">
        <div className="container">
          <div className="cta-band__inner reveal">
            <h2 className="cta-band__title">Most programs need <em>more than a refresh</em>.</h2>
            <div>
              <p className="cta-band__intro">The DUAA isn't a complete overhaul — but the changes to ADM, lawful bases, DSAR mechanics and transfers are real. Most established GDPR programs need targeted update rather than ground-up rebuild. A 30-minute scoping call costs nothing — we will tell you honestly which DUAA changes affect your processing, where the EU / UK divergence creates compliance complexity, and what the right shape of work looks like.</p>
              <Link href="/contact" className="btn btn--primary">Schedule a call <span className="btn__arrow"></span></Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
