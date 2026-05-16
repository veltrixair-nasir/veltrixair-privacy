import fs from "fs";

const raw = fs.readFileSync("src/app/_body_extract.html", "utf8");

let s = raw;

// HTML comments -> JSX comments
s = s.replace(/<!--([\s\S]*?)-->/g, (_, c) => `{/*${c.trim()}*/}`);

// class -> className
s = s.replace(/\bclass=/g, "className=");

// Static .html hrefs -> App Router paths (preserve hash)
const mapHref = (h) => {
  if (!h || h === "#") return h;
  const [path, hash] = h.split("#");
  const base = path.replace(/\.html$/i, "").replace(/^index$/i, "");
  let out = base === "" || base === "index" ? "/" : `/${base}`;
  if (hash) out += `#${hash}`;
  return out;
};
s = s.replace(/href="([^"]+)"/g, (_, href) => `href="${mapHref(href)}"`);

// Decode entities for JSX text (keep numeric if any)
s = s.replace(/&amp;/g, "&");
s = s.replace(/&lt;/g, "<");
s = s.replace(/&gt;/g, ">");

// SVG / camelCase attributes (order matters for overlapping patterns)
const svgReplacements = [
  [/stroke-width=/g, "strokeWidth="],
  [/stroke-linecap=/g, "strokeLinecap="],
  [/stroke-linejoin=/g, "strokeLinejoin="],
  [/stroke-dasharray=/g, "strokeDasharray="],
  [/stroke-miterlimit=/g, "strokeMiterlimit="],
  [/fill-opacity=/g, "fillOpacity="],
  [/stop-color=/g, "stopColor="],
  [/stop-opacity=/g, "stopOpacity="],
  [/fill-rule=/g, "fillRule="],
  [/clip-path=/g, "clipPath="],
  [/font-weight=/g, "fontWeight="],
  [/font-family=/g, "fontFamily="],
  [/font-size=/g, "fontSize="],
  [/text-anchor=/g, "textAnchor="],
  [/dominant-baseline=/g, "dominantBaseline="],
];
for (const [re, rep] of svgReplacements) s = s.replace(re, rep);

// xmlns can stay on svg — React accepts it

const out = `'use client';

import { useEffect, useRef, useState } from "react";

export default function Home() {
  const navRef = useRef(null);
  const menuRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);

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
    const items = document.querySelectorAll(".nav__item--dd, .nav__item--mega");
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
    });
    document.addEventListener("click", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onDocClick);
      document.removeEventListener("keydown", onKey);
      items.forEach((item) => {
        const btn = item.querySelector(".nav__link--dd");
        if (!btn) return;
        // clone not needed if we track handlers — simplified: page unload cleans
      });
    };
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
${s
  .split("\n")
  .map((line) => "      " + line)
  .join("\n")}
    </>
  );
}
`;

fs.writeFileSync("src/app/page.jsx", out);
console.log("Wrote src/app/page.jsx");
