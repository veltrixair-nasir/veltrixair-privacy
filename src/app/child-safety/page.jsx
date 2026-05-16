"use client";

import Link from "next/link";
import { useEffect } from "react";
import "./styles.scss";

export default function ChildSafetyPage() {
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

<section className="page-intro">
  <div className="container">
    <div className="page-intro__crumb">Regulation · United Arab Emirates · Child Digital Safety</div>
    <h1 className="page-intro__title display reveal">UAE Child Digital Safety — <em>under-18s</em>, by design.</h1>
    <p className="page-intro__lede reveal">Federal Decree-Law No. 26 of 2025 establishes the UAE's first dedicated regime for protecting children in digital environments. The law operates on two parallel tracks — distinct obligations for digital platforms (gaming, social media, live-streaming, e-commerce) and for internet service providers. The strictest provisions target children under 13, where verifiable parental consent and a near-total prohibition on data collection apply. The law is in force from 1 January 2026, with full compliance required by 1 January 2027.</p>

    <div className="glance reveal">
      <div className="glance__item">
        <span className="glance__label">In force</span>
        <span className="glance__value">1 January 2026<small>Federal Decree-Law 26 / 2025</small></span>
      </div>
      <div className="glance__item">
        <span className="glance__label">Compliance deadline</span>
        <span className="glance__value">1 January 2027<small>One-year grace period</small></span>
      </div>
      <div className="glance__item">
        <span className="glance__label">"Child" definition</span>
        <span className="glance__value">Under 18<small>Heightened protections under 13</small></span>
      </div>
      <div className="glance__item">
        <span className="glance__label">Implementing regulations</span>
        <span className="glance__value">Pending<small>Penalties &amp; enforcement to be specified</small></span>
      </div>
    </div>
  </div>
</section>


<section className="section">
  <div className="container">
    <div className="sec-head reveal">
      <div>
        <span className="eyebrow">01 — Compliance trajectory</span>
        <h2 className="display h2 sec-head__title mt-m">In force <em>now</em>. Deadline 1 Jan 2027.</h2>
      </div>
      <div className="sec-head__intro">
        <p>The compliance window is short. The law took effect 1 January 2026. Affected entities have one year to come into compliance — meaning operational obligations land 1 January 2027, with implementing regulations and the Cabinet platform classification expected during the grace period. Practitioners should treat the year as build time, not headroom.</p>
      </div>
    </div>

    <div className="trajectory reveal">
      <div className="trajectory__points">
        <div className="trajectory__point">
          <span className="trajectory__label">Issued</span>
          <div className="trajectory__dot trajectory__dot--past">●</div>
          <span className="trajectory__date">Late 2025</span>
          <span className="trajectory__desc">Federal Decree-Law No. 26 of 2025 issued by the UAE Government.</span>
        </div>
        <div className="trajectory__point">
          <span className="trajectory__label">In force</span>
          <div className="trajectory__dot trajectory__dot--current">●</div>
          <span className="trajectory__date">1 January 2026</span>
          <span className="trajectory__desc">Law takes effect. One-year grace period begins for in-scope entities.</span>
        </div>
        <div className="trajectory__point">
          <span className="trajectory__label">Implementing regs</span>
          <div className="trajectory__dot trajectory__dot--future">●</div>
          <span className="trajectory__date">During 2026</span>
          <span className="trajectory__desc">Cabinet platform classification, Administrative Penalties Regulation, TDRA standards expected.</span>
        </div>
        <div className="trajectory__point">
          <span className="trajectory__label">Compliance deadline</span>
          <div className="trajectory__dot trajectory__dot--future">●</div>
          <span className="trajectory__date">1 January 2027</span>
          <span className="trajectory__desc">Full operational compliance required for all in-scope entities.</span>
        </div>
      </div>
    </div>
  </div>
</section>


<section className="section section--alt" style={{ background: "rgba(239,230,248,0.4)" }}>
  <div className="container">
    <div className="sec-head reveal">
      <div>
        <span className="eyebrow">02 — Two parallel tracks</span>
        <h2 className="display h2 sec-head__title mt-m">Digital platforms <em>and</em> ISPs. Different obligations.</h2>
      </div>
      <div className="sec-head__intro">
        <p>The Child Digital Safety Law is structurally bifurcated. Digital platforms — gaming, social media, live-streaming, e-commerce, and similar consumer-facing digital services — carry one set of obligations focused on age verification, content moderation, advertising restrictions and data protection for children. ISPs carry a parallel but narrower set focused on network-level filtering and infrastructure-level safe-access measures. Most groups operating in or into the UAE need to map their entities to one or both tracks.</p>
      </div>
    </div>

    <div className="track-panel reveal">

      <div className="track track--platforms">
        <div className="track__head">
          <span className="track__badge">Track 01</span>
        </div>
        <h3 className="track__name">Digital Platforms</h3>
        <p className="track__lead">Gaming, social media, live-streaming, e-commerce, and other consumer-facing digital services. Obligations are user-facing, age-aware, and content-aware. Platform classification by Cabinet decision will determine the proportionality of each obligation to platform risk profile.</p>
        <div className="track__obs">
          <div className="track__ob">
            <span className="track__ob-num">P-01</span>
            <span className="track__ob-text"><strong>Privacy by default</strong>Default privacy settings calibrated for child users — lowest data exposure as the starting state.</span>
          </div>
          <div className="track__ob">
            <span className="track__ob-num">P-02</span>
            <span className="track__ob-text"><strong>Age verification</strong>Effective and reasonable mechanisms, proportionate to platform risk classification.</span>
          </div>
          <div className="track__ob">
            <span className="track__ob-num">P-03</span>
            <span className="track__ob-text"><strong>Content blocking &amp; filtering</strong>Tools to block, filter, and age-rate content. Enforcement of platform-side age restrictions.</span>
          </div>
          <div className="track__ob">
            <span className="track__ob-num">P-04</span>
            <span className="track__ob-text"><strong>Advertising regulation</strong>Restrictions on targeted electronic advertising directed at children, including profiling-based ad targeting.</span>
          </div>
          <div className="track__ob">
            <span className="track__ob-num">P-05</span>
            <span className="track__ob-text"><strong>Gambling &amp; commercial gaming prohibition</strong>Children must not be able to participate in, create accounts for, or access online commercial gaming or betting.</span>
          </div>
          <div className="track__ob">
            <span className="track__ob-num">P-06</span>
            <span className="track__ob-text"><strong>Parental controls &amp; reporting tools</strong>Functional parental control mechanisms; child-accessible reporting tools for harmful content.</span>
          </div>
        </div>
      </div>

      <div className="track track--isps">
        <div className="track__head">
          <span className="track__badge">Track 02</span>
        </div>
        <h3 className="track__name">Internet Service Providers</h3>
        <p className="track__lead">Network-level obligations on entities licensed by the TDRA to provide internet access in the UAE. The ISP track is narrower than the platform track — focused on infrastructure-level filtering and supervised-access support — but applies independently of any platform-side compliance.</p>
        <div className="track__obs">
          <div className="track__ob">
            <span className="track__ob-num">I-01</span>
            <span className="track__ob-text"><strong>Network-level content filtering</strong>Activate content filtering systems on the network to support compliance with prohibitions on harmful content for children.</span>
          </div>
          <div className="track__ob">
            <span className="track__ob-num">I-02</span>
            <span className="track__ob-text"><strong>Safe and supervised access</strong>Take necessary measures to enable safe and supervised internet access by children — including parental control compatibility.</span>
          </div>
          <div className="track__ob">
            <span className="track__ob-num">I-03</span>
            <span className="track__ob-text"><strong>Support for parental controls</strong>Network-level provisioning of parental control measures and compliance with TDRA-issued standards.</span>
          </div>
          <div className="track__ob">
            <span className="track__ob-num">I-04</span>
            <span className="track__ob-text"><strong>Regulator cooperation</strong>Cooperation with the TDRA, the Child Digital Safety Council and other competent authorities. Reporting obligations as set by TDRA standards.</span>
          </div>
        </div>
      </div>

    </div>

    <p style={{ marginTop: 32, fontSize: 14, lineHeight: 1.6, color: "var(--ink-soft)", maxWidth: "80ch" }}>
      <strong style={{ fontFamily: "var(--font-display)", fontWeight: 500, color: "var(--ink)" }}>A single corporate group can sit on both tracks.</strong> A telco offering broadband (ISP track) plus a content streaming service (platform track) carries dual obligations under the same Decree-Law, with separate compliance discipline for each. Many Gulf and regional telecoms groups will fall into this category by virtue of vertical integration.
    </p>
  </div>
</section>


<section className="section">
  <div className="container">
    <div className="sec-head reveal">
      <div>
        <span className="eyebrow">03 — Who's in scope</span>
        <h2 className="display h2 sec-head__title mt-m">Extra-territorial. <em>Scope</em> is broad.</h2>
      </div>
      <div className="sec-head__intro">
        <p>The Child Digital Safety Law has explicit extra-territorial reach. It applies to digital platforms and ISPs operating in the UAE, and equally to those targeting users in the UAE — even with no UAE legal presence. Foreign platforms with material UAE user bases are squarely in scope, and the Implementing Regulations will set the basis for enforcement actions including service blocking, suspension, or closure.</p>
      </div>
    </div>

    <div className="applic-grid reveal">

      <div className="applic applic--in">
        <div className="applic__head">
          <span className="applic__role">UAE-based digital platform</span>
          <span className="applic__chip">In scope</span>
        </div>
        <p className="applic__desc">Any digital platform — gaming, social media, live-streaming, e-commerce, content sharing, similar — established in the UAE and accessible to or used by children. Carries the full digital platform obligations track. Subject to forthcoming Cabinet platform classification system.</p>
        <span className="applic__cite">CDS Law · Track 01 obligations</span>
      </div>

      <div className="applic applic--in">
        <div className="applic__head">
          <span className="applic__role">UAE-licensed ISP</span>
          <span className="applic__chip">In scope</span>
        </div>
        <p className="applic__desc">Any ISP licensed by the TDRA to provide internet access services in the UAE. Carries the ISP obligations track — network-level filtering, supervised-access support, parental control infrastructure, regulator cooperation.</p>
        <span className="applic__cite">CDS Law · Track 02 obligations</span>
      </div>

      <div className="applic applic--out">
        <div className="applic__head">
          <span className="applic__role">Foreign platform targeting UAE users</span>
          <span className="applic__chip applic__chip--out">Extra-territorial</span>
        </div>
        <p className="applic__desc">Platforms with no UAE legal presence but with a material UAE user base or with content directed at UAE users. Squarely in scope. Combination of extra-territorial reach, mandatory cooperation, and service-blocking enforcement creates significant exposure even without UAE establishment.</p>
        <span className="applic__cite">CDS Law · Extra-territorial reach</span>
      </div>

      <div className="applic applic--out">
        <div className="applic__head">
          <span className="applic__role">Vertically integrated telco / digital group</span>
          <span className="applic__chip applic__chip--out">Both tracks</span>
        </div>
        <p className="applic__desc">Groups operating both ISP services and consumer-facing digital platforms — common in Gulf and regional telcos. Both obligation tracks apply; compliance must be designed independently per track and reconciled at the group level. Common scenario for major regional groups.</p>
        <span className="applic__cite">Both tracks · Group-level compliance</span>
      </div>

    </div>
  </div>
</section>


<section className="section">
  <div className="container">
    <div className="sec-head reveal">
      <div>
        <span className="eyebrow">04 — Under 13 — heightened protection</span>
        <h2 className="display h2 sec-head__title mt-m">The age-13 line is <em>the strictest</em> provision.</h2>
      </div>
      <div className="sec-head__intro">
        <p>While the law applies to all under-18s, the strictest provisions kick in at age 13. Below 13, the regime moves from "protective controls" to "near-total restriction" on platform data handling. Verifiable parental consent becomes the only viable basis for processing; commercialisation of children's data is prohibited; and the obligations apply directly to digital platforms regardless of jurisdiction. This is the most demanding provision in the entire UAE privacy framework — stricter than anything in Federal PDPL, DIFC or ADGM.</p>
      </div>
    </div>

    <div className="u13-call reveal">
      <div className="u13-call__lead">
        <span className="u13-call__badge">CDS Law · Children under 13</span>
        <h3 className="u13-call__title">Strictest line in <em>UAE privacy law</em>.</h3>
        <p className="u13-call__intro">Four interlocking restrictions. The age-13 boundary is the operational threshold every digital platform with UAE users needs to identify, verify, and manage as a hard cut-off in product flows.</p>
      </div>
      <div className="u13-call__points">
        <div className="u13-pt">
          <span className="u13-pt__no">01</span>
          <div className="u13-pt__body">
            <span className="u13-pt__title">Verifiable parental consent</span>
            <span className="u13-pt__desc">Personal data processing of children under 13 requires verifiable parental consent — not the child's own consent. The verification mechanism must be effective; standard click-through cannot satisfy this requirement.</span>
          </div>
        </div>
        <div className="u13-pt">
          <span className="u13-pt__no">02</span>
          <div className="u13-pt__body">
            <span className="u13-pt__title">Prohibition on commercialisation</span>
            <span className="u13-pt__desc">Strict prohibition on collecting, processing, or selling personal data of children under 13. The line on data sale is absolute — no consent-based exception. This is the most restrictive provision in the entire UAE privacy framework.</span>
          </div>
        </div>
        <div className="u13-pt">
          <span className="u13-pt__no">03</span>
          <div className="u13-pt__body">
            <span className="u13-pt__title">Targeted advertising prohibited</span>
            <span className="u13-pt__desc">Targeted electronic advertising directed at children — including under-13 profiling-based targeting — is prohibited. Contextual non-personalised advertising remains possible; behavioural and personalised advertising is not.</span>
          </div>
        </div>
        <div className="u13-pt">
          <span className="u13-pt__no">04</span>
          <div className="u13-pt__body">
            <span className="u13-pt__title">Commercial gaming hard cut-off</span>
            <span className="u13-pt__desc">Children of any age must not access online commercial gaming or betting platforms — directly or indirectly through advertising, promotion, or data-based exploitation. Platform-side enforcement and ISP-side network blocking expected.</span>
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
        <span className="eyebrow">05 — Multi-regulator governance</span>
        <h2 className="display h2 sec-head__title mt-m">No <em>single</em> regulator. Layered authority.</h2>
      </div>
      <div className="sec-head__intro">
        <p>Unlike the Federal PDPL — which sits with the UAE Data Office — the Child Digital Safety Law distributes regulatory authority across multiple bodies. The TDRA holds authority over ISPs and standards-setting; competent authorities (typically media, child protection and cybersecurity bodies) supervise platforms in their respective remits; and the Child Digital Safety Council coordinates the overall framework. Practitioners should expect compliance interactions with multiple authorities, not one.</p>
      </div>
    </div>

    <div className="gov-stack reveal">

      <div className="gov-layer">
        <div className="gov-layer__name">
          <span className="gov-layer__no">Layer 01</span>
          <span className="gov-layer__title">TDRA</span>
        </div>
        <p className="gov-layer__desc"><strong>Telecommunications and Digital Government Regulatory Authority.</strong> Issues policies and standards for ISP compliance under the law. Supervises ISP-track obligations — network filtering, parental control infrastructure, supervised-access measures. The primary regulator for the ISP track.</p>
      </div>

      <div className="gov-layer">
        <div className="gov-layer__name">
          <span className="gov-layer__no">Layer 02</span>
          <span className="gov-layer__title">Competent Authorities</span>
        </div>
        <p className="gov-layer__desc"><strong>Authorities responsible for child affairs, media, and cybersecurity.</strong> Each supervises platform obligations within their respective remits. A gaming platform might engage with media authority; a social-media platform with cybersecurity authority; a financial e-commerce platform with multiple authorities. Allocation of authority is content- and sector-driven.</p>
      </div>

      <div className="gov-layer">
        <div className="gov-layer__name">
          <span className="gov-layer__no">Layer 03</span>
          <span className="gov-layer__title">Child Digital Safety Council</span>
        </div>
        <p className="gov-layer__desc"><strong>Chaired by the Minister of Family.</strong> Advisory and coordinating body bringing together federal entities, local entities, and the private sector. Proposes strategic policies and initiatives, ensures alignment with international standards. Not a direct enforcement body — sits above the operational regulators in a coordination role.</p>
      </div>

      <div className="gov-layer">
        <div className="gov-layer__name">
          <span className="gov-layer__no">Layer 04</span>
          <span className="gov-layer__title">UAE Federal PDPL overlay</span>
        </div>
        <p className="gov-layer__desc"><strong>Federal Decree-Law No. 45 of 2021 — Personal Data Protection Law.</strong> The CDS Law's data-protection obligations explicitly align with the broader Federal PDPL framework. Where children's personal data is processed, both laws apply concurrently. The under-13 protections are stricter than anything in Federal PDPL — when both apply, the stricter standard prevails.</p>
      </div>

      <div className="gov-layer">
        <div className="gov-layer__name">
          <span className="gov-layer__no">Layer 05</span>
          <span className="gov-layer__title">Cabinet platform classification</span>
        </div>
        <p className="gov-layer__desc"><strong>Forthcoming Cabinet decision.</strong> Will classify digital platforms by risk profile — determining the proportionality of obligations like age verification mechanisms, content moderation depth, and parental control sophistication. Higher-risk platforms (live-streaming, gaming with chat) will carry stronger obligations than lower-risk platforms (static content, e-commerce). Classification system pending publication.</p>
      </div>

    </div>
  </div>
</section>


<section className="section">
  <div className="container">
    <div className="sec-head reveal">
      <div>
        <span className="eyebrow">06 — Penalty regime</span>
        <h2 className="display h2 sec-head__title mt-m">Pending — <em>but</em> not toothless.</h2>
      </div>
      <div className="sec-head__intro">
        <p>The specific administrative penalty figures are pending the Implementing Regulations expected during 2026. The law itself names the categories of enforcement available — and these are substantial. Service blocking, account suspension, and platform closure are explicitly on the table, alongside whatever financial penalty schedule the Cabinet sets. Plus the Cybercrime Law and PDPL operate in parallel where their respective triggers are met.</p>
      </div>
    </div>

    <div className="reveal">
      <table className="penalty-table">
        <thead>
          <tr>
            <th>Enforcement category</th>
            <th>Source</th>
            <th>Practical scope</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td data-label="Penalty">
              <span className="penalty-amt">Administrative fines<small>To be set by Implementing Regulations</small></span>
              <span className="penalty-tag penalty-tag--admin">CDS Law</span>
            </td>
            <td data-label="Source">Forthcoming Administrative Penalties Regulation under the CDS Law.</td>
            <td data-label="Practical scope">Specific figures pending. Expected to follow the proportionality logic applied across UAE federal regulation — fines calibrated to violation severity, with separate ceilings for individual vs corporate offenders. Multiple-violation aggregation likely.</td>
          </tr>
          <tr>
            <td data-label="Penalty">
              <span className="penalty-amt">Service blocking / suspension<small>Operational consequence</small></span>
              <span className="penalty-tag penalty-tag--service">CDS Law</span>
            </td>
            <td data-label="Source">Explicitly named in the law as available enforcement.</td>
            <td data-label="Practical scope">For foreign platforms in particular, the threat of service blocking is the most material enforcement consequence — given the absence of UAE establishment, financial penalty collection is harder, but blocking access at the network level is enforceable through ISPs. Similar to existing UAE blocking authority for prohibited content.</td>
          </tr>
          <tr>
            <td data-label="Penalty">
              <span className="penalty-amt">Up to AED 5 million<small>Plus imprisonment</small></span>
              <span className="penalty-tag penalty-tag--cyber">Cybercrime Law overlay</span>
            </td>
            <td data-label="Source">Federal Decree-Law No. 34 of 2021 (Cybercrime Law).</td>
            <td data-label="Practical scope">Applies in parallel where child-data misuse meets cybercrime triggers — unauthorised access, intentional disclosure, identity-related crimes targeting minors. Imprisonment available for material offences. Operates independently of CDS Law administrative penalties; one incident can trigger both.</td>
          </tr>
          <tr>
            <td data-label="Penalty">
              <span className="penalty-amt">PDPL administrative<small>Pending Federal PDPL Executive Regs</small></span>
              <span className="penalty-tag penalty-tag--pdpl">Federal PDPL</span>
            </td>
            <td data-label="Source">Federal Decree-Law No. 45 of 2021 — Personal Data Protection Law.</td>
            <td data-label="Practical scope">Federal PDPL sanctions operate concurrently for personal-data violations involving children. PDPL Executive Regulations are themselves pending — meaning headline figures still to be set. Where both regimes apply (typical for child personal-data processing), the stricter penalty applies.</td>
          </tr>
        </tbody>
      </table>

      <p style={{ marginTop: 24, fontSize: "13.5px", lineHeight: 1.6, color: "var(--ink-soft)", maxWidth: "80ch" }}>
        <strong style={{ fontFamily: "var(--font-display)", fontWeight: 500, color: "var(--ink)" }}>For foreign platforms, the headline risk is service blocking — not financial penalty.</strong> The combination of extra-territorial reach, mandatory regulator cooperation, and explicit blocking authority means non-compliance can be enforced at the network level even where financial enforcement is impractical. UAE authorities have a track record of using content-blocking authority against non-compliant foreign services.
      </p>
    </div>
  </div>
</section>


<section className="section section--alt" style={{ background: "rgba(239,230,248,0.4)" }}>
  <div className="container">
    <div className="sec-head reveal">
      <div>
        <span className="eyebrow">07 — What the work looks like</span>
        <h2 className="display h2 sec-head__title mt-m">Eleven workstreams the CDS Law <em>actually triggers</em>.</h2>
      </div>
      <div className="sec-head__intro">
        <p>The work splits cleanly along the two-track structure. Platform operators carry workstreams W-01 to W-08; ISPs carry workstreams W-09 to W-11; vertically integrated groups carry both. Most workstreams must be largely complete by 1 January 2027 — meaning detailed scoping should already be underway in early 2026 to leave realistic build time.</p>
      </div>
    </div>

    <div className="services-grid reveal">

      <div className="service">
        <span className="service__no">W-01</span>
        <h3 className="service__title">Track determination &amp; classification</h3>
        <p className="service__desc">First-pass determination: are we on the platform track, the ISP track, or both. For platform-track entities, alignment to the forthcoming Cabinet platform classification — risk-tier mapping for proportionality of obligations.</p>
      </div>

      <div className="service">
        <span className="service__no">W-02</span>
        <h3 className="service__title">Age verification design</h3>
        <p className="service__desc">Age verification mechanism design proportionate to risk classification. For high-risk platforms (live-streaming, gaming with chat), robust verification with low circumvention risk. For lower-risk platforms, lighter mechanisms acceptable. Cross-jurisdiction integration where the platform also operates under EU GDPR / UK Children's Code obligations.</p>
      </div>

      <div className="service">
        <span className="service__no">W-03</span>
        <h3 className="service__title">Verifiable parental consent</h3>
        <p className="service__desc">Verifiable parental consent mechanism for under-13 data processing. Identity-verification workflow for parent / guardian. Audit trail of consent capture. Refresh / re-verification protocol where consent context changes. Operational hard requirement for any under-13 processing.</p>
      </div>

      <div className="service">
        <span className="service__no">W-04</span>
        <h3 className="service__title">Privacy-by-default architecture</h3>
        <p className="service__desc">Default privacy settings calibrated for child users — minimum data exposure as the starting state. UI flows redesigned where child accounts are auto-detected. Cross-product consistency where multiple services interact.</p>
      </div>

      <div className="service">
        <span className="service__no">W-05</span>
        <h3 className="service__title">Content classification &amp; filtering</h3>
        <p className="service__desc">Content classification system for age-appropriateness. Blocking, filtering and age-rating mechanisms. Reporting tools for harmful content visible to child users. Engagement with TDRA standards on content categorisation.</p>
      </div>

      <div className="service">
        <span className="service__no">W-06</span>
        <h3 className="service__title">Advertising regime overhaul</h3>
        <p className="service__desc">Restrictions on targeted electronic advertising to children. Profiling and behavioural advertising disabled for child users. Contextual / non-personalised advertising as alternative. Ad-tech vendor stack reviewed against the under-13 prohibition on data commercialisation.</p>
      </div>

      <div className="service">
        <span className="service__no">W-07</span>
        <h3 className="service__title">Commercial gaming &amp; gambling cut-off</h3>
        <p className="service__desc">Hard cut-off for child access to online commercial gaming and gambling. Account-creation restriction; ad-promotion restriction; data-based exploitation restriction. For platforms with adjacent gaming features (e.g. social platforms with gaming integrations), boundary management against the prohibition.</p>
      </div>

      <div className="service">
        <span className="service__no">W-08</span>
        <h3 className="service__title">Parental controls &amp; reporting</h3>
        <p className="service__desc">Functional parental control mechanisms accessible to parents/guardians. Reporting tools accessible to child users. Cross-platform consistency where the parental-control system operates across multiple services. Documentation and demonstrability of effectiveness.</p>
      </div>

      <div className="service">
        <span className="service__no">W-09</span>
        <h3 className="service__title">ISP network filtering</h3>
        <p className="service__desc">Network-level content filtering activation. Calibration to TDRA standards. Filter-list management; appeal / unblocking mechanism for false-positive blocks. Compliance with TDRA inspection requirements.</p>
      </div>

      <div className="service">
        <span className="service__no">W-10</span>
        <h3 className="service__title">ISP supervised-access support</h3>
        <p className="service__desc">Network-level provisioning of safe-access measures. Parental control infrastructure compatibility. Customer-facing tooling enabling supervised access for child accounts. TDRA-aligned standards adoption.</p>
      </div>

      <div className="service">
        <span className="service__no">W-11</span>
        <h3 className="service__title">Multi-regulator engagement</h3>
        <p className="service__desc">Engagement with TDRA, competent authorities (media, child affairs, cybersecurity), and the Child Digital Safety Council. Notification protocols, standards-update tracking, regulatory liaison cadence. For multi-track groups, coordinated regulator engagement avoiding duplicate or conflicting positions.</p>
      </div>

    </div>
  </div>
</section>


<section className="section">
  <div className="container">
    <div className="sec-head reveal">
      <div>
        <span className="eyebrow">08 — How this is delivered</span>
        <h2 className="display h2 sec-head__title mt-m">Three engagement <em>shapes</em>.</h2>
      </div>
      <div className="sec-head__intro">
        <p>CDS Law work is delivered through one of three engagement shapes. Given the operational depth of the obligations and the 1 January 2027 deadline, most platform-track entities will need a substantive project engagement; ongoing operation post-build typically benefits from a DPOaaS or advisory retainer arrangement.</p>
      </div>
    </div>

    <div className="routing reveal">

      <Link href="/project-engagement" className="route">
        <span className="route__shape">Engagement shape · 01</span>
        <h3 className="route__title">As a project — full build</h3>
        <p className="route__desc">For platform-track entities (and dual-track groups) needing to build CDS Law compliance from scratch or close material gaps. Track determination, age verification design, parental consent build, privacy-by-default architecture, content filtering, advertising overhaul, commercial gaming cut-off, parental controls. Substantial scope due to the operational depth of obligations.</p>
        <div className="route__details">
          <div className="route__detail"><span>Typical duration</span><strong>14 — 18 weeks</strong></div>
          <div className="route__detail"><span>Fee band</span><strong>SAR 320k — 700k</strong></div>
          <div className="route__detail"><span>Output</span><strong>Working compliance program</strong></div>
        </div>
        <div className="route__link">See Project Engagement <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg></div>
      </Link>

      <Link href="/dpo-as-a-service" className="route">
        <span className="route__shape">Engagement shape · 02</span>
        <h3 className="route__title">DPOaaS — for triggered DPO</h3>
        <p className="route__desc">For platforms triggered into DPO appointment under Federal PDPL Article 10 — typically activated by large-scale processing of children's data which qualifies as both sensitive-data processing and high-risk technology use. Named DPO carrying both PDPL and CDS Law facing responsibilities.</p>
        <div className="route__details">
          <div className="route__detail"><span>Commitment</span><strong>12-month retainer</strong></div>
          <div className="route__detail"><span>Fee model</span><strong>Monthly tier-based</strong></div>
          <div className="route__detail"><span>Coverage</span><strong>PDPL + CDS Law facing</strong></div>
        </div>
        <div className="route__link">See DPOaaS <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg></div>
      </Link>

      <Link href="/advisory-retainer" className="route">
        <span className="route__shape">Engagement shape · 03</span>
        <h3 className="route__title">On call — CDS specialist</h3>
        <p className="route__desc">For platforms with in-house privacy and trust &amp; safety capability needing senior backup on harder CDS Law questions — platform classification interpretation, age-verification mechanism defensibility, parental consent edge cases, multi-regulator engagement, multi-jurisdiction overlay with EU / UK / India children's data regimes.</p>
        <div className="route__details">
          <div className="route__detail"><span>Commitment</span><strong>12-month, hour-banked</strong></div>
          <div className="route__detail"><span>Fee model</span><strong>SAR 65k — 220k / yr</strong></div>
          <div className="route__detail"><span>Coverage</span><strong>CDS specialist</strong></div>
        </div>
        <div className="route__link">See Advisory Retainer <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg></div>
      </Link>

    </div>
  </div>
</section>


<section className="section section--alt" style={{ background: "rgba(239,230,248,0.4)" }}>
  <div className="container">
    <div className="sec-head reveal">
      <div>
        <span className="eyebrow">09 — Common questions</span>
        <h2 className="display h2 sec-head__title mt-m">Things people <em>ask</em> on first call.</h2>
      </div>
      <div className="sec-head__intro">
        <p>Common questions on the CDS Law during the 2026 grace period — from platforms scoping their compliance build, ISPs aligning to TDRA standards, and group operators figuring out which entities sit on which track.</p>
      </div>
    </div>

    <div className="faq-list reveal">
      <div className="faq">
        <div className="faq__q">We're a foreign platform with UAE users — do we have to comply?<span className="faq__sign">＋</span></div>
        <div className="faq__a">Yes, if your platform is targeting UAE users or has a material UAE user base. The CDS Law has explicit extra-territorial reach. Practical enforcement of financial penalties on foreign entities without UAE presence is harder, but the UAE has explicit blocking authority — non-compliant foreign platforms can be blocked at the network level by UAE ISPs. The combination of mandatory regulator cooperation, immediate reporting obligations, and blocking authority creates significant compliance exposure even without UAE establishment. Most multinationals with UAE user bases should treat the law as fully applicable.</div>
      </div>
      <div className="faq">
        <div className="faq__q">Do we need separate compliance for under-13 vs 13-17?<span className="faq__sign">＋</span></div>
        <div className="faq__a">Yes — the regimes diverge meaningfully at age 13. For under-13 users: verifiable parental consent is required; data sale and commercialisation prohibited absolutely; targeted advertising prohibited; profiling-based personalisation prohibited. For 13-17 users: protective controls, age-appropriate design, and platform-side restrictions apply, but the absolute prohibitions on data commercialisation are not as strict. Operationally this means age 13 is a hard product-flow boundary requiring distinct compliance treatment, not just a graduated set of controls.</div>
      </div>
      <div className="faq">
        <div className="faq__q">How does this overlay with the UAE Federal PDPL?<span className="faq__sign">＋</span></div>
        <div className="faq__a">The CDS Law explicitly aligns with Federal Decree-Law No. 45 of 2021 (Federal PDPL). Where children's personal data is processed, both laws apply concurrently. The CDS Law's under-13 protections are stricter than anything in Federal PDPL — when both apply, the stricter standard prevails. Operationally, organisations with UAE operations face: the broader Federal PDPL framework for all personal-data processing, plus the CDS Law overlay for child-data specifics, plus DIFC or ADGM regimes if those apply, plus the Cybercrime Law where relevant. Multi-regime governance is the working reality.</div>
      </div>
      <div className="faq">
        <div className="faq__q">What's the platform classification system?<span className="faq__sign">＋</span></div>
        <div className="faq__a">Article 6 of the CDS Law contemplates a Cabinet decision establishing a classification system for digital platforms based on risk profile. The classification will determine the proportionality of obligations — particularly age verification mechanism robustness. Higher-risk platforms (live-streaming with chat, gaming with social features, content sharing with stranger interactions) will carry stronger obligations than lower-risk platforms (static content delivery, basic e-commerce). The Cabinet decision is pending; once published, in-scope platforms will need to determine their classification and align their compliance accordingly. Practitioners should design with conservative classification assumptions and adjust on Cabinet publication.</div>
      </div>
      <div className="faq">
        <div className="faq__q">What does "verifiable parental consent" mean operationally?<span className="faq__sign">＋</span></div>
        <div className="faq__a">The law requires the consent verification mechanism to be effective — not just nominal. Standard click-through cannot satisfy this. International precedent (US COPPA, EU GDPR Article 8 implementations) provides the working models: payment-card verification (with token charge that's refunded), government-ID verification (where lawful), parental email verification with knowledge-based authentication, video / live verification call, or dedicated parental verification services. The UAE Implementing Regulations may specify approved mechanisms; until then, conservative practice is to use stronger mechanisms aligned with international best practice rather than weaker click-through equivalents.</div>
      </div>
      <div className="faq">
        <div className="faq__q">How is this different from EU / UK / India children's data regimes?<span className="faq__sign">＋</span></div>
        <div className="faq__a">The frameworks share common ground (under-18 protection, parental consent for younger children, age-aware design) but differ on specifics. EU GDPR Article 8 sets the parental consent age at 16, with member-state derogation down to 13 — UAE uses 13 directly. UK ICO Children's Code is design-focused with 15 design standards. India DPDP Act 2023 sets the age at 18 with verifiable parental consent for all under-18 processing — stricter on age but broader in approach. UAE CDS Law is the most regulatory of the four — explicit two-track structure, multi-regulator architecture, hard prohibitions on commercial gaming and data commercialisation. For multinationals, the working approach is a single children's-data program built to the strictest applicable regime, with jurisdiction-specific overlays.</div>
      </div>
      <div className="faq">
        <div className="faq__q">When will the Implementing Regulations be issued?<span className="faq__sign">＋</span></div>
        <div className="faq__a">The Implementing Regulations — including the Administrative Penalties Regulation, Cabinet platform classification decision, and TDRA technical standards — are expected during 2026, the grace period before the 1 January 2027 compliance deadline. The expected sequence is platform classification first (allowing entities to determine their tier), penalties next (allowing risk-based prioritisation), and detailed technical standards last. Practitioners should not wait for full publication to begin scoping — the foundational obligations are clear from the law itself and warrant immediate work.</div>
      </div>
      <div className="faq">
        <div className="faq__q">We're a vertically integrated telco — what does dual-track look like?<span className="faq__sign">＋</span></div>
        <div className="faq__a">Common scenario for major Gulf groups. The ISP entity carries the network-level filtering and supervised-access track (Workstreams W-09 to W-11). The content / streaming / gaming entities carry the platform-track obligations (Workstreams W-01 to W-08). The two tracks must be designed independently — the ISP filtering doesn't satisfy platform obligations; the platform's age verification doesn't reduce ISP filtering obligations. At group level, you need: separate compliance owners for each track, coordinated regulator engagement (TDRA for ISP, competent authorities for platforms), and a unified group-level compliance summary for board / audit committee oversight.</div>
      </div>
    </div>
  </div>
</section>


<section className="cta-band">
  <div className="container">
    <div className="cta-band__inner reveal">
      <h2 className="cta-band__title">A year is not <em>headroom</em>.</h2>
      <div>
        <p className="cta-band__intro">The 1 January 2027 deadline is closer than the build cycle for the obligations the CDS Law actually requires. Age verification, verifiable parental consent, content classification, advertising overhaul, parental controls — each is multi-month work in itself. A 30-minute scoping call costs nothing — we will tell you honestly which track applies, where the hardest exposures sit (typically under-13), and what the right shape of work looks like before the grace period closes.</p>
        <Link href="/contact" className="btn btn--primary">Schedule a call <span className="btn__arrow"></span></Link>
      </div>
    </div>
  </div>
</section>


    </>
  );
}
