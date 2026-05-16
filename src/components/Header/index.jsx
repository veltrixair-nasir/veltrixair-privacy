"use client";

import "./Header.scss";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const NAV_GROUPS = {
  home: ["/"],
  whoWeAre: ["/about", "/people"],
  whatWeDo: [
    "/services",
    "/vendor-risk",
    "/readiness-review",
    "/project-engagement",
    "/dpo-as-a-service",
    "/advisory-retainer",
    "/breach-response",
    "/dpdp-act",
    "/ksa-pdpl",
    "/uae-pdpl",
    "/gcc-laws",
    "/gdpr",
    "/child-safety",
  ],
  industries: ["/industries"],
  portfolio: ["/portfolio"],
  resources: ["/resources"],
  contact: ["/contact"],
};

const isGroupActive = (pathname, group) => {
  if (!pathname) return false;
  return NAV_GROUPS[group].some((route) => {
    if (route === "/") return pathname === "/";
    return pathname === route || pathname.startsWith(`${route}/`);
  });
};

export default function Header() {
  const pathname = usePathname();
  const navRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const cx = (...classes) => classes.filter(Boolean).join(" ");

  const scrollAboutToTop = () => {
    if (pathname === "/about") {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  };

  const scrollAdvisoryRetainerToTop = () => {
    if (pathname === "/advisory-retainer") {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  };

  const scrollBreachResponseToTop = () => {
    if (pathname === "/breach-response") {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  };

  const scrollChildSafetyToTop = () => {
    if (pathname === "/child-safety") {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  };

  const scrollContactToTop = () => {
    if (pathname === "/contact") {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  };

  const scrollDpdpActToTop = () => {
    if (pathname === "/dpdp-act") {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  };

  const scrollDpoaasToTop = () => {
    if (pathname === "/dpo-as-a-service") {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  };

  const scrollGccLawsToTop = () => {
    if (pathname === "/gcc-laws") {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  };

  const scrollGdprToTop = () => {
    if (pathname === "/gdpr") {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  };

  const scrollKsaPdplToTop = () => {
    if (pathname === "/ksa-pdpl") {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  };

  const scrollPeopleToTop = () => {
    if (pathname === "/people") {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  };

  const scrollPeopleCareerSection = (e) => {
    if (pathname === "/people") {
      e.preventDefault();
      window.history.replaceState(null, "", "/people#career");
      document.getElementById("career")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const scrollPortfolioToTop = () => {
    if (pathname === "/portfolio") {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  };

  const scrollProjectEngagementToTop = () => {
    if (pathname === "/project-engagement") {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  };

  const scrollReadinessReviewToTop = () => {
    if (pathname === "/readiness-review") {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  };

  const scrollServicesToTop = () => {
    if (pathname === "/services") {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  };

  const scrollUaePdplToTop = () => {
    if (pathname === "/uae-pdpl") {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  };

  const scrollVendorRiskToTop = () => {
    if (pathname === "/vendor-risk") {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  };

  const scrollServicesPillar = (id) => (e) => {
    if (pathname !== "/services") return;
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    window.history.replaceState(null, "", `/services#${id}`);
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const onScroll = () => {
      if (window.scrollY > 8) nav.classList.add("scrolled");
      else nav.classList.remove("scrolled");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const items = document.querySelectorAll(".nav__item--dd, .nav__item--mega");
    const handlers = [];
    const onDocClick = (e) => {
      if (!e.target.closest(".nav__menu")) {
        items.forEach((i) => i.classList.remove("is-open"));
      }
    };
    const onKey = (e) => {
      if (e.key === "Escape") items.forEach((i) => i.classList.remove("is-open"));
    };
    items.forEach((item) => {
      const btn = item.querySelector(".nav__link--dd");
      if (!btn) return;
      const onBtnClick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        const wasOpen = item.classList.contains("is-open");
        items.forEach((i) => i.classList.remove("is-open"));
        if (!wasOpen) item.classList.add("is-open");
      };
      btn.addEventListener("click", onBtnClick);
      handlers.push([btn, onBtnClick]);
    });
    document.addEventListener("click", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onDocClick);
      document.removeEventListener("keydown", onKey);
      handlers.forEach(([btn, fn]) => btn.removeEventListener("click", fn));
    };
  }, []);

  return (
    <header ref={navRef} className="nav">
      <div className="nav__inner">
        <Link href="/" className="brand">
          <svg className="brand__mark" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="15" stroke="#3D1670" strokeWidth="1.2" />
            <circle cx="16" cy="16" r="10" stroke="#6B2FB5" strokeWidth="1" />
            <circle cx="16" cy="16" r="5" fill="#6B2FB5" />
            <path
              d="M16 1 L16 31 M1 16 L31 16"
              stroke="#A77BE8"
              strokeWidth="0.5"
              opacity="0.4"
            />
          </svg>
          <span>
            Veltrixair<span className="brand__sub">Privacy Unit</span>
          </span>
        </Link>

        <nav className={menuOpen ? "nav__menu open" : "nav__menu"} id="menu">
          <Link
            href="/"
            className={cx("nav__link", isGroupActive(pathname, "home") && "active")}
          >
            Home
          </Link>

          <div className="nav__item nav__item--dd">
            <button
              className={cx(
                "nav__link",
                "nav__link--dd",
                isGroupActive(pathname, "whoWeAre") && "active"
              )}
            >
              Who We Are
              <svg className="nav__caret" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path
                  d="M2 4l4 4 4-4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <div className="nav__panel">
              <Link href="/about" onClick={scrollAboutToTop}>
                <strong>About the Firm</strong>
                <small>Mission, focus, who we serve</small>
              </Link>
              <Link href="/about#leadership">
                <strong>Leadership</strong>
                <small>Senior practitioners on every engagement</small>
              </Link>
              <Link href="/people" onClick={scrollPeopleToTop}>
                <strong>People & Culture</strong>
                <small>The bench and how we work</small>
              </Link>
              <Link href="/people#career" onClick={scrollPeopleCareerSection}>
                <strong>Careers</strong>
                <small>Open senior practitioner roles</small>
              </Link>
            </div>
          </div>

          <div className="nav__item nav__item--mega">
            <button
              className={cx(
                "nav__link",
                "nav__link--dd",
                isGroupActive(pathname, "whatWeDo") && "active"
              )}
            >
              What We Do
              <svg className="nav__caret" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path
                  d="M2 4l4 4 4-4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <div className="nav__panel nav__panel--mega">
              <div className="nav__panel-col">
                <h6>Privacy Services</h6>
                <Link href="/services#pillar-1" onClick={scrollServicesPillar("pillar-1")}>
                  Privacy Readiness & Compliance Assessment
                </Link>
                <Link href="/services#pillar-2" onClick={scrollServicesPillar("pillar-2")}>
                  Data Discovery & Privacy Mapping
                </Link>
                <Link href="/services#pillar-3" onClick={scrollServicesPillar("pillar-3")}>
                  DPIA · PIA · TIA
                </Link>
                <Link href="/vendor-risk" onClick={scrollVendorRiskToTop}>
                  Vendor & Third-Party Risk
                </Link>
                <Link href="/services#pillar-4" onClick={scrollServicesPillar("pillar-4")}>
                  Privacy Program Design & Implementation
                </Link>
                <Link href="/services#pillar-5" onClick={scrollServicesPillar("pillar-5")}>
                  Privacy Operations & Controls
                </Link>
                <Link href="/services#pillar-6" onClick={scrollServicesPillar("pillar-6")}>
                  Regulatory Advisory & DPOaaS
                </Link>
              </div>
              <div className="nav__panel-col">
                <h6>Engagement Models</h6>
                <Link href="/readiness-review" onClick={scrollReadinessReviewToTop}>
                  Readiness Review (4-week diagnostic)
                </Link>
                <Link href="/project-engagement" onClick={scrollProjectEngagementToTop}>
                  Project-based engagement
                </Link>
                <Link href="/dpo-as-a-service" onClick={scrollDpoaasToTop}>
                  DPO-as-a-Service (DPOaaS)
                </Link>
                <Link href="/advisory-retainer" onClick={scrollAdvisoryRetainerToTop}>
                  Standing advisory retainer
                </Link>
                <Link href="/about#engagement">Embedded interim DPO</Link>
                <Link href="/breach-response" onClick={scrollBreachResponseToTop}>
                  Breach response retainer
                </Link>
              </div>
              <div className="nav__panel-col">
                <h6>Privacy Regulations</h6>
                <Link href="/dpdp-act" onClick={scrollDpdpActToTop}>
                  India DPDP Act 2023
                </Link>
                <Link href="/ksa-pdpl" onClick={scrollKsaPdplToTop}>
                  KSA PDPL
                </Link>
                <Link href="/uae-pdpl" onClick={scrollUaePdplToTop}>
                  UAE PDPL
                </Link>
                <Link href="/gcc-laws" onClick={scrollGccLawsToTop}>
                  GCC Laws (QA · BH · KW)
                </Link>
                <Link href="/gdpr" onClick={scrollGdprToTop}>
                  GDPR (EU / UK)
                </Link>
                <Link href="/child-safety" onClick={scrollChildSafetyToTop}>
                  UAE Child Digital Safety
                </Link>
              </div>
              <div className="nav__panel-col">
                <h6>Standards & Frameworks</h6>
                <Link href="/services" onClick={scrollServicesToTop}>
                  ISO 27701 — Privacy
                </Link>
                <Link href="/services" onClick={scrollServicesToTop}>
                  ISO 27001 — InfoSec
                </Link>
                <Link href="/services" onClick={scrollServicesToTop}>
                  NIST Privacy Framework
                </Link>
                <Link href="/services" onClick={scrollServicesToTop}>
                  SDAIA AI Governance
                </Link>
                <Link href="/services" onClick={scrollServicesToTop}>
                  CIS Controls v8
                </Link>
                <Link href="/services" onClick={scrollServicesToTop}>
                  ISO 22301 — Continuity
                </Link>
              </div>
            </div>
          </div>

          <div className="nav__item nav__item--dd">
            <button
              className={cx(
                "nav__link",
                "nav__link--dd",
                isGroupActive(pathname, "industries") && "active"
              )}
            >
              Industries
              <svg className="nav__caret" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path
                  d="M2 4l4 4 4-4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <div className="nav__panel">
              <Link href="/industries#healthcare">
                <strong>Healthcare</strong>
                <small>Hospitals · Pharma · Telehealth</small>
              </Link>
              <Link href="/industries#publication">
                <strong>Publication</strong>
                <small>News · Publishing · Media</small>
              </Link>
              <Link href="/industries#education">
                <strong>Education & E-Learning</strong>
                <small>K-12 · Higher Ed · EdTech</small>
              </Link>
              <Link href="/industries#hospitality">
                <strong>Hospitality</strong>
                <small>Hotels · F&B · Tourism</small>
              </Link>
              <Link href="/industries#commercial">
                <strong>Commercial</strong>
                <small>Retail · SaaS · B2B</small>
              </Link>
              <Link href="/industries#transportation">
                <strong>Transportation</strong>
                <small>Logistics · Mobility · Fleet</small>
              </Link>
            </div>
          </div>

          <Link
            href="/portfolio"
            className={cx("nav__link", isGroupActive(pathname, "portfolio") && "active")}
            onClick={scrollPortfolioToTop}
          >
            Portfolio
          </Link>

          <div className="nav__item nav__item--dd">
            <button
              className={cx(
                "nav__link",
                "nav__link--dd",
                isGroupActive(pathname, "resources") && "active"
              )}
            >
              Resources
              <svg className="nav__caret" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path
                  d="M2 4l4 4 4-4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <div className="nav__panel">
              <a href="#">
                <strong>DPDP Self-Assessment</strong>
                <small>India DPDP Act 2023 readiness</small>
              </a>
              <a href="#">
                <strong>KSA PDPL Self-Assessment</strong>
                <small>Saudi Arabia PDPL readiness</small>
              </a>
              <a href="#">
                <strong>UAE PDPL Self-Assessment</strong>
                <small>UAE Federal PDPL readiness</small>
              </a>
              <a href="#">
                <strong>Insights & Blogs</strong>
                <small>Practitioner notes from engagements</small>
              </a>
              <a href="#">
                <strong>Templates</strong>
                <small>RoPA, DPIA, breach playbook</small>
              </a>
              <a href="#">
                <strong>Newsletter</strong>
                <small>Quarterly regulator update</small>
              </a>
            </div>
          </div>

          <Link
            href="/contact"
            className={cx("nav__link", isGroupActive(pathname, "contact") && "active")}
            onClick={scrollContactToTop}
          >
            Contact
          </Link>
        </nav>

        <Link href="/contact" className="nav__cta" onClick={scrollContactToTop}>
          Schedule a call
        </Link>
        <button
          type="button"
          className="nav__burger"
          aria-label="Menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
}
