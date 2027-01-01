/* Simply Cats home: doors, hallway and looping footage */
(function () {
  "use strict";
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const rooms = [...document.querySelectorAll(".room")];
  const scroller = document.querySelector(".hall-scroll");

  function setDoor(room, open) {
    room.classList.toggle("is-open", open);
    const btn = room.querySelector(".door-btn");
    btn.setAttribute("aria-expanded", String(open));
  }
  rooms.forEach((room) => {
    room.querySelector(".door-btn").addEventListener("click", () => setDoor(room, !room.classList.contains("is-open")));
  });

  // The front door opens once the page has settled.
  const front = document.querySelector(".lobby-door .frame");
  if (front) window.setTimeout(() => front.classList.add("is-open"), calm ? 0 : 900);

  // On touch screens each door opens as it reaches the middle. Elsewhere the first one shows how it works.
  if ("IntersectionObserver" in window) {
    const touch = window.matchMedia("(hover: none), (max-width: 860px)").matches;
    const seen = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        seen.unobserve(e.target);
        window.setTimeout(() => setDoor(e.target, true), 350);
      });
    }, { threshold: 0.6 });
    (touch ? rooms : rooms.slice(0, 1)).forEach((r) => seen.observe(r));
  }

  // Arrows move a screen of doors at a time.
  document.querySelectorAll("[data-hall]").forEach((b) => b.addEventListener("click", () => {
    scroller.scrollBy({ left: Number(b.dataset.hall) * scroller.clientWidth * 0.7, behavior: calm ? "auto" : "smooth" });
  }));

  // Filters
  const chips = [...document.querySelectorAll("[data-room-filter]")];
  const status = document.getElementById("hall-status");
  chips.forEach((chip) => chip.addEventListener("click", () => {
    const want = chip.dataset.roomFilter;
    chips.forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
    let n = 0;
    rooms.forEach((r) => {
      const hit = want === "all" || r.dataset.tags.split(" ").includes(want);
      r.hidden = !hit;
      if (hit) n++;
    });
    scroller.scrollTo({ left: 0 });
    status.textContent = n + (n === 1 ? " door" : " doors") + " to open";
  }));

  // Footage loads only when it is near the screen, and pauses when it leaves. Every loop has a pause button.
  if (calm || !("IntersectionObserver" in window)) return;
  const small = window.matchMedia("(max-width: 860px)").matches;
  document.querySelectorAll("video.loop").forEach((v) => {
    const btn = v.closest(".frame, .blink-media").querySelector(".vid-toggle");
    let stopped = false;
    const play = () => { const p = v.play(); if (p) p.catch(() => {}); };
    v.addEventListener("playing", () => { v.classList.add("is-on"); btn.hidden = false; }, { once: true });
    btn.addEventListener("click", () => {
      stopped = !stopped;
      btn.setAttribute("aria-pressed", String(stopped));
      btn.querySelector(".sr-only").textContent = stopped ? "Play video" : "Pause video";
      if (stopped) v.pause(); else play();
    });
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) { v.pause(); return; }
      if (!v.src) v.src = (small && v.dataset.srcMobile) || v.dataset.src;
      if (!stopped) play();
    }, { rootMargin: "120px" });
    const start = () => io.observe(v);
    if (document.readyState === "complete") start(); else window.addEventListener("load", start, { once: true });
  });
})();
