"use client";

import "./Footer.scss";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();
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

  const scrollDpoaasToTop = () => {
    if (pathname === "/dpo-as-a-service") {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  };

  const scrollDpdpActToTop = () => {
    if (pathname === "/dpdp-act") {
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

  const scrollUaePdplToTop = () => {
    if (pathname === "/uae-pdpl") {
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

  const scrollIndustriesToTop = () => {
    if (pathname === "/industries") {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div>
            <div className="footer__brand">Veltrixair Privacy Unit</div>
            <p className="footer__tag">
              Defensible privacy programs for regulated enterprises across KSA, the GCC and India.
            </p>
            <div className="footer__compliance">
              <Link href="/dpdp-act" onClick={scrollDpdpActToTop}>
                DPDPA
              </Link>
              <Link href="/ksa-pdpl" onClick={scrollKsaPdplToTop}>
                KSA PDPL
              </Link>
              <Link href="/uae-pdpl" onClick={scrollUaePdplToTop}>
                UAE PDPL
              </Link>
              <Link href="/gdpr" onClick={scrollGdprToTop}>
                GDPR
              </Link>
              <span>ISO 27701</span>
            </div>
          </div>
          <div className="footer__col">
            <h5>Practice</h5>
            <ul>
              <li>
                <Link href="/readiness-review" onClick={scrollReadinessReviewToTop}>
                  Readiness Review
                </Link>
              </li>
              <li>
                <Link href="/project-engagement" onClick={scrollProjectEngagementToTop}>
                  Project Engagement
                </Link>
              </li>
              <li>
                <Link href="/dpo-as-a-service" onClick={scrollDpoaasToTop}>
                  DPO-as-a-Service
                </Link>
              </li>
              <li>
                <Link href="/advisory-retainer" onClick={scrollAdvisoryRetainerToTop}>
                  Advisory Retainer
                </Link>
              </li>
              <li>
                <Link href="/breach-response" onClick={scrollBreachResponseToTop}>
                  Breach response
                </Link>
              </li>
            </ul>
          </div>
          <div className="footer__col">
            <h5>Firm</h5>
            <ul>
              <li>
                <Link href="/about" onClick={scrollAboutToTop}>
                  About us
                </Link>
              </li>
              <li>
                <Link href="/child-safety" onClick={scrollChildSafetyToTop}>
                  UAE Child Digital Safety
                </Link>
              </li>
              <li>
                <Link href="/industries" onClick={scrollIndustriesToTop}>
                  Industries
                </Link>
              </li>
              <li>
                <Link href="/portfolio" onClick={scrollPortfolioToTop}>
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/people" onClick={scrollPeopleToTop}>
                  People & culture
                </Link>
              </li>
            </ul>
          </div>
          <div className="footer__col">
            <h5>Reach</h5>
            <ul>
              <li>
                <Link href="/contact" onClick={scrollContactToTop}>
                  Contact
                </Link>
              </li>
              <li>
                <a href="mailto:info@veltrixair.com">info@veltrixair.com</a>
              </li>
              <li>
                <Link href="/people#career" onClick={scrollPeopleCareerSection}>
                  Careers
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer__bottom">
          <span className="footer__copy">© 2026 Veltrixair · Privacy Unit · All rights reserved.</span>
          <div className="footer__social">
            <a href="#" aria-label="LinkedIn">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 3H5C3.9 3 3 3.9 3 5v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM8.34 18.34H5.67V9.75h2.67v8.59zM7 8.58c-.86 0-1.55-.7-1.55-1.55 0-.86.7-1.55 1.55-1.55s1.55.7 1.55 1.55c0 .85-.69 1.55-1.55 1.55zm11.34 9.76h-2.67v-4.18c0-1 0-2.28-1.39-2.28s-1.6 1.08-1.6 2.2v4.26h-2.67V9.75h2.56v1.17h.04c.36-.68 1.23-1.39 2.53-1.39 2.7 0 3.2 1.78 3.2 4.09v4.72z" />
              </svg>
            </a>
            <a href="#" aria-label="Email">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="5" width="18" height="14" />
                <path d="M3 7l9 6 9-6" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
