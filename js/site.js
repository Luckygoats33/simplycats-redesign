/* Simply Cats Redesign . Interactive Controls, Lazy Hero Video, Hash Jump Correction */
(function () {
  "use strict";

  // 1. Mobile Navigation Drawer
  const menuBtn = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  if (menuBtn && mobileNav) {
    const closeMenu = () => {
      mobileNav.classList.remove("is-open");
      menuBtn.setAttribute("aria-expanded", "false");
    };
    menuBtn.addEventListener("click", () => {
      const open = mobileNav.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    mobileNav.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("click", closeMenu);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMenu();
    });
  }

  // 2. Donate Modal with Preset Impact Selector
  const modal = document.getElementById("donate-modal");
  const closeBtn = document.getElementById("donate-modal-close");
  const impactNote = document.getElementById("donate-impact-note");
  const presetBtns = modal ? modal.querySelectorAll(".preset-btn") : [];
  let lastTrigger = null;

  const IMPACT_COPY = {
    "10": "$10 helps feed a cat at Simply Cats for a full month.",
    "25": "$25 provides essential vaccinations and a microchip.",
    "50": "$50 supports a neuter procedure for a cat in our care.",
    "100": "$100 supports a spay procedure for a cat in our care.",
    "200": "$200 helps care for an entire litter of kittens."
  };

  function selectAmount(amt) {
    presetBtns.forEach((btn) => {
      const active = btn.dataset.amount === String(amt);
      btn.setAttribute("aria-pressed", String(active));
    });
    if (impactNote && IMPACT_COPY[String(amt)]) {
      impactNote.textContent = IMPACT_COPY[String(amt)];
    }
  }

  function openDonateModal(amount) {
    if (!modal) return;
    lastTrigger = document.activeElement;
    if (amount) selectAmount(amount);
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    if (closeBtn) closeBtn.focus();
  }

  function closeDonateModal() {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  }

  document.querySelectorAll("[data-open-donate]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      openDonateModal(btn.getAttribute("data-amount") || "25");
    });
  });

  presetBtns.forEach((btn) => {
    btn.addEventListener("click", () => selectAmount(btn.dataset.amount));
  });

  if (closeBtn) closeBtn.addEventListener("click", closeDonateModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeDonateModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("is-open")) {
        closeDonateModal();
      }
    });
  }

  // 5. Reliable Hash-Jump Positioning Below Sticky Header (with ResizeObserver)
  function scrollToHashTarget(hash, smooth) {
    if (!hash || hash === "#") return;
    const target = document.getElementById(hash.slice(1));
    if (!target) return;
    const header = document.querySelector(".site-header");
    const offset = (header ? header.getBoundingClientRect().height : 74) + 12;

    const align = (behavior) => {
      const y = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: Math.max(0, y), behavior });
    };

    align(smooth ? "smooth" : "instant");

    // Re-correct briefly if images above shift layout
    if ("ResizeObserver" in window) {
      let settled = false;
      const ro = new ResizeObserver(() => {
        if (!settled) align("instant");
      });
      ro.observe(document.body);
      window.setTimeout(() => {
        settled = true;
        ro.disconnect();
      }, 1600);
    }
  }

  if (window.location.hash) {
    const runHash = () => scrollToHashTarget(window.location.hash, false);
    if (document.readyState === "complete") {
      runHash();
    } else {
      window.addEventListener("load", runHash, { once: true });
      window.setTimeout(runHash, 80);
    }
  }
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (href && href.length > 1 && document.getElementById(href.slice(1))) {
        e.preventDefault();
        history.pushState(null, "", href);
        scrollToHashTarget(href, true);
      }
    });
  });

})();

window.addEventListener("hashchange", () => {
  const target = document.getElementById(window.location.hash.slice(1));
  if (!target) return;
  const header = document.querySelector(".site-header");
  const offset = (header ? header.getBoundingClientRect().height : 74) + 12;
  window.scrollTo({ top: Math.max(0, target.getBoundingClientRect().top + window.scrollY - offset), behavior: "instant" });
});


// 6. Inline Short Donate Preset Widgets ($25 / $50 / $100 / Other)
(function () {
  "use strict";
  const NOTES = {
    "25": "$25 helps provide essential vaccinations and a microchip for an incoming cat.",
    "50": "$50 supports a neuter procedure for a cat in Simply Cats’ care.",
    "100": "$100 supports a spay procedure for a cat in Simply Cats’ care.",
    "other": "Choose any custom amount on Simply Cats’ secure DonorPerfect donation page."
  };
  document.querySelectorAll("[data-donate-widget]").forEach((widget) => {
    const btns = Array.from(widget.querySelectorAll("[data-amt]"));
    const note = widget.querySelector("[data-amt-note]");
    const cta = widget.querySelector("[data-amt-cta]");
    btns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const amt = btn.dataset.amt;
        btns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        if (note && NOTES[amt]) note.textContent = NOTES[amt];
        if (cta) {
          cta.textContent = amt === "other"
            ? "Choose Amount on DonorPerfect"
            : `Give $${amt} on DonorPerfect`;
        }
      });
    });
  });
})();
