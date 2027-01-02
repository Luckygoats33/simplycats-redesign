/* Home page: lazy muted hero video + cat filter pills */
(function () {
  "use strict";

  // 1. Lazy-load muted hero video after first paint (keeps LCP on poster image for 98+ Lighthouse)
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const video = document.querySelector(".hero-loop");
  const vidBtn = document.querySelector(".hero-vid-btn");

  if (video && !reduceMotion) {
    const startVideo = () => {
      const isMobile = window.matchMedia("(max-width: 767px)").matches;
      const src = (isMobile && video.dataset.srcMobile) || video.dataset.src;
      const webm = (isMobile && video.dataset.webmMobile) || video.dataset.webm;
      if (!src) return;
      if (webm && video.canPlayType('video/webm; codecs="vp9"')) {
        const s1 = document.createElement("source");
        s1.src = webm; s1.type = 'video/webm';
        const s2 = document.createElement("source");
        s2.src = src; s2.type = "video/mp4";
        video.append(s1, s2);
      } else {
        video.src = src;
      }
      video.load();
      const p = video.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    };

    video.addEventListener("playing", () => {
      video.classList.add("is-playing");
      if (vidBtn) vidBtn.hidden = false;
    }, { once: true });

    if (vidBtn) {
      let paused = false;
      vidBtn.addEventListener("click", () => {
        paused = !paused;
        vidBtn.setAttribute("aria-pressed", String(paused));
        const sr = vidBtn.querySelector(".sr-only");
        if (sr) sr.textContent = paused ? "Play background video" : "Pause background video";
        if (paused) video.pause();
        else video.play().catch(() => {});
      });
    }

    if (document.readyState === "complete") {
      window.setTimeout(startVideo, 800);
    } else {
      window.addEventListener("load", () => window.setTimeout(startVideo, 800), { once: true });
    }
  }

  // 1b. Scroll reveals (skipped for reduced motion)
  if (!reduceMotion && "IntersectionObserver" in window) {
    const targets = document.querySelectorAll(".rooms-hall-head, .room-doors, .rooms-hall-foot, #cats .section-head-row, #tour .section-head-row, #support .donate-panel, #happy-tails .tails-feature, #help .photo-cards-3, #visit .visit-card");
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    targets.forEach((t) => {
      if (t.getBoundingClientRect().top < window.innerHeight * 0.9) return;
      t.classList.add("reveal");
      io.observe(t);
    });
  }

  // 2. Adoptable cat filters
  const pills = Array.from(document.querySelectorAll("[data-cat-filter]"));
  const cards = Array.from(document.querySelectorAll("#cats-grid .cat-card"));
  const countEl = document.getElementById("cat-filter-count");

  if (pills.length && cards.length) {
    pills.forEach((pill) => {
      pill.addEventListener("click", () => {
        const filter = pill.dataset.catFilter;
        pills.forEach((p) => p.setAttribute("aria-pressed", String(p === pill)));
        let shown = 0;
        cards.forEach((card) => {
          const tags = (card.dataset.tags || "").split(" ");
          const match = filter === "all" || tags.includes(filter);
          card.hidden = !match;
          if (match) shown++;
        });
        if (countEl) {
          countEl.textContent = shown === 1 ? "Showing 1 featured cat" : `Showing ${shown} featured cats`;
        }
      });
    });
  }
})();
