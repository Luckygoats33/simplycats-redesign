/* Simply Cats Redesign — Interactive Controls, Lazy Hero Video, Hash Jump Correction */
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

  // 3. Adoptable Cats Filter Chips
  const filterChips = document.querySelectorAll("[data-cat-filter]");
  const catCards = document.querySelectorAll(".cat-card[data-cat-tags]");
  const catCountEl = document.getElementById("cat-filter-count");
  if (filterChips.length && catCards.length) {
    filterChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        const filter = chip.getAttribute("data-cat-filter");
        filterChips.forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
        let shown = 0;
        catCards.forEach((card) => {
          const tags = (card.getAttribute("data-cat-tags") || "").split(" ");
          const match = filter === "all" || tags.includes(filter);
          card.classList.toggle("is-hidden", !match);
          if (match) shown++;
        });
        if (catCountEl) {
          catCountEl.textContent = "Showing " + shown + " of " + catCards.length + " featured cats";
        }
      });
    });
  }

  // 4. Lazy-Load Full-Bleed Hero Video (after first paint/idle so mobile LCP stays fast)
  const heroVideo = document.getElementById("hero-video");
  if (heroVideo && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const loadVideo = () => {
      if (heroVideo.dataset.loaded) return;
      heroVideo.dataset.loaded = "1";
      const src = window.innerWidth < 768
        ? heroVideo.getAttribute("data-src-mobile")
        : heroVideo.getAttribute("data-src-desktop");
      if (!src) return;
      heroVideo.src = src;
      heroVideo.load();
      heroVideo.addEventListener("playing", () => {
        heroVideo.classList.add("is-playing");
      }, { once: true });
      const p = heroVideo.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    };

    // Load after brief idle or first scroll/pointer interaction
    const timer = window.setTimeout(loadVideo, 4000);
    ["scroll", "pointerdown", "keydown"].forEach((ev) => {
      window.addEventListener(ev, () => {
        window.clearTimeout(timer);
        loadVideo();
      }, { once: true, passive: true });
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

  // Signature: hero cat window plays the same footage as the hero once it starts
  if (heroVideo) {
    const catVideo = document.querySelector(".sg-hero-cat-video");
    if (catVideo) {
      heroVideo.addEventListener("playing", () => {
        if (!heroVideo.currentSrc) return;
        catVideo.src = heroVideo.currentSrc;
        catVideo.muted = true;
        const q = catVideo.play();
        if (q && typeof q.catch === "function") q.catch(() => {});
        catVideo.classList.add("is-playing");
      }, { once: true });
    }
  }

  // Signature: the tail line draws down the page as you scroll (reduced motion: fully drawn)
  const tailPath = document.querySelector(".sg-tail-flow-path");
  if (tailPath) {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const wide = window.matchMedia("(min-width: 1320px)");
    let ticking = false;
    const draw = () => {
      ticking = false;
      if (reduce.matches || !wide.matches) {
        tailPath.style.strokeDasharray = "";
        tailPath.style.strokeDashoffset = "";
        return;
      }
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0.08, (window.scrollY / max) * 1.15 + 0.12));
      tailPath.style.strokeDasharray = "1";
      tailPath.style.strokeDashoffset = String(1 - progress);
    };
    const onScroll = () => { if (!ticking) { ticking = true; window.requestAnimationFrame(draw); } };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    draw();
  }
})();

window.addEventListener("hashchange", () => {
  const hash = window.location.hash;
  if (!hash || hash.length < 2) return;
  const target = document.getElementById(hash.slice(1));
  if (!target) return;
  const header = document.querySelector(".site-header");
  const offset = (header ? header.getBoundingClientRect().height : 74) + 12;
  const y = target.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top: Math.max(0, y), behavior: "instant" });
});
