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
      if (!src) return;
      video.src = src;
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
