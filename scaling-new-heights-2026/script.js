/* Levvy — Financial Cents Alternative
   Page interactions. No framework. */

(function () {
  "use strict";

  // ----- Smooth-scroll for in-page anchors (with sticky-nav offset) -----
  const NAV_OFFSET = 96;

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const id = link.getAttribute("href").slice(1);
      if (!id) return;
      const target = document.getElementById(id);
      if (!target) return;

      event.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - NAV_OFFSET;
      window.scrollTo({ top, behavior: "smooth" });
      history.replaceState(null, "", `#${id}`);
    });
  });

  // ----- FAQ: enforce single-open accordion behavior -----
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    item.addEventListener("toggle", () => {
      if (!item.open) return;
      faqItems.forEach((other) => {
        if (other !== item) other.open = false;
      });
    });
  });

  // ----- Track conversion clicks (lightweight, swap in real analytics later) -----
  document.querySelectorAll('a[href*="meetings.hubspot.com"]').forEach((cta) => {
    cta.addEventListener("click", () => {
      if (typeof window.dataLayer !== "undefined") {
        window.dataLayer.push({
          event: "demo_cta_click",
          page: "financial-cents-alternative",
          cta_label: cta.textContent.trim(),
        });
      }
    });
  });
})();
