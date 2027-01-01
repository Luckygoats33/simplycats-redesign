// Home page for Simply Cats: a hallway of doors. Each door opens on the cats who live behind it.
const ROOMS = [
  { no: "12", cats: ["stellas", "jewels"] },
  { no: "4", cats: ["cupid", "cinderella"] },
  { foster: "red", cats: ["ashley", "spinelli"] },
  { no: "11", cats: ["nalah", "garfield"] },
  { no: "3", cats: ["magpie"] },
  { foster: "green", cats: ["nubbs"] },
  { foster: "blue", cats: ["morris"] },
  { foster: "red", cats: ["snickerdoodle"] },
];

const SHORT = {
  stellas: "Bonded with her sister Jewels. They need to go home together.",
  jewels: "Stellas's sister, and the other half of the pair.",
  nalah: "A gentle senior, and mom to Garfield.",
  garfield: "Nalah's affectionate orange son.",
  snickerdoodle: "A sweet, quirky girl who warms up, then shines.",
  nubbs: "Loves curling up under the covers.",
  morris: "Still learning to trust. Wants a patient person and a young cat friend.",
  magpie: "Playful, and keen on freeze-dried raw food.",
  ashley: "Growing up in foster care with her sister Spinelli.",
  spinelli: "Ashley's playful sister.",
  cupid: "Waiting to meet you by appointment.",
  cinderella: "A young tuxedo learning the ropes in Room 4.",
};

const plainCoat = (c) => c.coat.split(" · ")[0].toLowerCase();
const plainSex = (c) => c.sex.split(" ")[0].toLowerCase();

function room(r, i, CATS) {
  const cats = r.cats.map((s) => CATS.find((c) => c.slug === s));
  const names = cats.map((c) => c.name).join(" and ");
  const where = r.no ? `Room ${r.no}` : "Foster home";
  const tags = [...new Set(cats.flatMap((c) => c.tags))].join(" ");
  return `
      <li class="room${cats.length > 1 ? " room--two" : ""}${r.foster ? ` room--foster room--${r.foster}` : ""}" data-tags="${tags}">
        <div class="frame">
          <span class="frame-top"><img class="frame-cat${i % 2 ? " is-flipped" : ""}" src="assets/brand/footer-cat.svg" alt="" width="43" height="129" loading="lazy" /><span class="frame-no">${r.no || "Foster home"}</span></span>
          <div class="panes">
            ${cats.map((c) => `<div class="pane"><img src="assets/cats/${c.slug}.webp" alt="${c.name}, ${c.age} old, ${plainCoat(c)}" width="${c.w}" height="${c.h}" loading="lazy" decoding="async" /><span class="leaf" aria-hidden="true"></span></div>`).join("\n            ")}
            <button type="button" class="door-btn" aria-expanded="false"><span class="door-btn-label">Open the door</span><span class="sr-only"> to ${where}: ${names}</span></button>
          </div>
        </div>
        <div class="floor">
          ${cats.map((c) => `<div class="who"><h3>${c.name}</h3><p>${c.age}, ${plainSex(c)}. ${SHORT[c.slug]}</p><a href="${c.url}" target="_blank" rel="noopener noreferrer">Meet ${c.name}</a></div>`).join("\n          ")}
        </div>
      </li>`;
}

const pauseBtn = `<button type="button" class="vid-toggle" aria-pressed="false" hidden><span class="vid-bars" aria-hidden="true"></span><span class="sr-only">Pause video</span></button>`;

export function homeBody({ CATS, LINKS }) {
  return `
  <section class="lobby">
    <div class="lobby-in">
      <div class="lobby-copy">
        <h1>Thirteen rooms. No&nbsp;cages.</h1>
        <p>Simply Cats is Boise's cageless, no-kill cat adoption center.</p>
        <div class="lobby-actions">
          <a class="btn btn--primary" href="#cats">Meet the cats</a>
          <a class="btn btn--outline-light" href="adopt.html">How to adopt</a>
        </div>
      </div>
      <div class="lobby-door">
        <div class="frame">
          <span class="frame-top" aria-hidden="true"><img class="frame-cat" src="assets/brand/footer-cat.svg" alt="" width="43" height="129" /></span>
          <div class="panes">
            <div class="pane">
              <picture><source media="(max-width: 860px)" srcset="assets/media/door-cat-mobile.webp" width="540" height="720" /><img src="assets/media/door-cat.webp" alt="" width="720" height="960" fetchpriority="high" /></picture>
              <video class="loop" muted loop playsinline preload="none" width="720" height="960" data-src="assets/media/door-cat.mp4" data-src-mobile="assets/media/door-cat-mobile.mp4" aria-hidden="true" tabindex="-1"></video>
              <span class="leaf" aria-hidden="true"></span>
            </div>
          </div>
          ${pauseBtn}
        </div>
      </div>
    </div>
  </section>

  <section class="hall" id="cats" aria-labelledby="hall-title">
    <div class="hall-head">
      <div>
        <h2 id="hall-title">Open a door</h2>
        <p>Twelve cats are behind these eight doors. Some live in our rooms, some in foster homes.</p>
      </div>
      <div class="hall-tools">
        <div class="hall-filter" role="group" aria-label="Show doors with">
          <button type="button" data-room-filter="all" aria-pressed="true">Everyone</button>
          <button type="button" data-room-filter="kitten" aria-pressed="false">Kittens</button>
          <button type="button" data-room-filter="adult" aria-pressed="false">Adults</button>
          <button type="button" data-room-filter="senior" aria-pressed="false">Seniors</button>
          <button type="button" data-room-filter="bonded" aria-pressed="false">Pairs</button>
        </div>
        <div class="hall-nav">
          <button type="button" data-hall="-1" aria-label="Previous doors"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
          <button type="button" data-hall="1" aria-label="Next doors"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>
        </div>
      </div>
      <p class="sr-only" id="hall-status" role="status"></p>
    </div>
    <div class="hall-scroll" tabindex="0" role="region" aria-label="Hallway of doors, scrolls sideways">
      <ul class="hall-track">${ROOMS.map((r, i) => room(r, i, CATS)).join("")}
      </ul>
    </div>
    <div class="hall-foot">
      <a class="btn btn--primary" href="${LINKS.catabase}" target="_blank" rel="noopener noreferrer">See every adoptable cat</a>
      <p>Every cat is spayed or neutered, microchipped, vaccinated for their age, treated for parasites and tested for FIV and FeLV.</p>
    </div>
  </section>

  <section class="real" aria-labelledby="real-title">
    <figure>
      <img src="assets/media/banner-shelter.webp" alt="The adoption hallway at Simply Cats: white glass doors numbered five to eight, with a black cat silhouette above each" width="960" height="442" loading="lazy" decoding="async" />
      <figcaption>Rooms 5 to 8 at our Boise center. Every room opens to an indoor and outdoor catio.</figcaption>
    </figure>
    <div class="real-copy">
      <h2 id="real-title"><span>917</span> cats went home in 2026</h2>
      <p>In 2025 we took in 937 cats and 923 were adopted. More than 350 volunteers and foster families make that possible, with no government funding.</p>
      <a class="text-link" href="about.html">About Simply Cats</a>
    </div>
  </section>

  <section class="how" id="adopt-process" aria-labelledby="how-title">
    <div class="how-steps">
      <h2 id="how-title">Adopting takes four steps</h2>
      <ol>
        <li><h3>Find a cat you like</h3><p>Look behind the doors above, or browse the full Catabase.</p></li>
        <li><h3>Take the Meet Your Match survey</h3><p>At the end, send the Become a Potential Adopter form. You need to be 18 or older.</p></li>
        <li><h3>Watch your email</h3><p>We review forms Tuesday to Saturday and reply in 2 to 3 business days.</p></li>
        <li><h3>Come and meet them</h3><p>Visits are by appointment, so they stay calm. You leave with a starter kit and a handmade blanket.</p></li>
      </ol>
      <a class="btn btn--primary" href="${LINKS.mymSurvey}" target="_blank" rel="noopener noreferrer">Start the survey</a>
    </div>
    <div class="fees">
      <h2>What it costs</h2>
      <dl>
        <div><dt>Kittens, up to 6 months</dt><dd>$90</dd></div>
        <div><dt>Teens and adults, to 9 years</dt><dd>$80</dd></div>
        <div><dt>Pets for Vets</dt><dd>$50</dd></div>
        <div><dt>Seniors, 10 years and up</dt><dd>$35</dd></div>
        <div><dt>Seniors for Seniors</dt><dd>$25</dd></div>
      </dl>
      <p>Purebred fees vary. Vet care and the starter kit are included.</p>
      <a class="text-link" href="adopt.html">Full adoption guide</a>
    </div>
  </section>

  <section class="blink" id="donate-impact" aria-labelledby="blink-title">
    <div class="blink-media"><img src="assets/cats/cupid.webp" alt="Cupid, a black and white kitten in Room 4, with her eyes closed in a pink fleece bed" width="470" height="626" loading="lazy" decoding="async" /></div>
    <div class="blink-copy">
      <h2 id="blink-title">A slow blink means &ldquo;I trust you.&rdquo;</h2>
      <p>Here is what it takes to earn one.</p>
      <ul>
        <li><button type="button" data-open-donate data-amount="10"><b>$10</b> helps feed a cat for a month</button></li>
        <li><button type="button" data-open-donate data-amount="25"><b>$25</b> covers vaccinations and a microchip</button></li>
        <li><button type="button" data-open-donate data-amount="50"><b>$50</b> supports a neuter</button></li>
        <li><button type="button" data-open-donate data-amount="100"><b>$100</b> supports a spay</button></li>
        <li><button type="button" data-open-donate data-amount="200"><b>$200</b> cares for a whole litter</button></li>
      </ul>
      <p class="blink-more"><a href="${LINKS.donateMonthly}" target="_blank" rel="noopener noreferrer">Give monthly</a> <a href="donate.html#wishlists">Shop our wish lists</a></p>
    </div>
  </section>

  <section class="ways" id="help" aria-labelledby="ways-title">
    <h2 id="ways-title">Not ready to adopt?</h2>
    <div class="ways-grid">
      <a href="foster.html"><img src="assets/media/banner-match.webp" alt="" width="960" height="573" loading="lazy" decoding="async" /><h3>Foster</h3><p>You give the quiet room. We supply the food, litter and vet care.</p></a>
      <a href="volunteer.html"><img src="assets/media/banner-adopt.webp" alt="" width="960" height="573" loading="lazy" decoding="async" /><h3>Volunteer</h3><p>Weekly shifts, flexible days, or help from home. Ages 12 and up.</p></a>
      <a href="resources.html"><img src="assets/cats/morris.webp" alt="" width="470" height="704" loading="lazy" decoding="async" /><h3>Get help with a cat</h3><p>Low-cost spay and neuter, rehoming, lost and found, and community cats.</p></a>
    </div>
  </section>

  <section class="visit" id="visit" aria-labelledby="visit-title">
    <div class="visit-in">
      <div>
        <h2 id="visit-title">Come down the hallway</h2>
        <p class="visit-addr"><a href="${LINKS.maps}" target="_blank" rel="noopener noreferrer">2833 S. Victory View Way, Boise, Idaho 83709</a></p>
        <p class="visit-line"><a href="tel:12083437177">(208) 343-7177</a> <a href="mailto:info@simplycats.org">info@simplycats.org</a></p>
      </div>
      <dl class="hours">
        <div><dt>Adoptions, by appointment</dt><dd>Tue to Sat, 12 to 5 PM</dd></div>
        <div><dt>Retail shop, call on arrival</dt><dd>Tue to Sat, 12 to 5 PM</dd></div>
        <div><dt>Adopter vaccines, by appointment</dt><dd>Mon to Fri, 9 AM to 5 PM</dd></div>
        <div><dt>Surrender, by appointment</dt><dd>Mon to Fri, 9 AM to 5 PM</dd></div>
      </dl>
      <form class="news" id="newsletter" name="ccoptin" action="https://visitor.constantcontact.com/d.jsp" method="post" target="_blank">
        <input type="hidden" name="m" value="1103332655200" />
        <input type="hidden" name="p" value="oi" />
        <label for="nl-email">Get shelter news and adoption stories by email</label>
        <div><input id="nl-email" type="email" name="ea" placeholder="you@example.com" required autocomplete="email" />
        <button type="submit" name="go" class="btn btn--teal">Subscribe</button></div>
      </form>
    </div>
    <div class="partners">
      <h2>With thanks to our partners</h2>
      <div>
        <a href="http://www.thejacksongalaxyproject.org/About-Us/Programs/Cat-Pawsitive" target="_blank" rel="noopener noreferrer"><img src="assets/sponsors/cat-pawsitive-pro.png" alt="Cat Pawsitive Pro, The Jackson Galaxy Project" width="135" height="136" loading="lazy" /></a>
        <a href="https://nutrisourcepetfoods.com/homepage" target="_blank" rel="noopener noreferrer"><img src="assets/sponsors/nutri-source.png" alt="NutriSource Pet Foods" width="167" height="135" loading="lazy" /></a>
        <a href="https://www.felinerightathome.com" target="_blank" rel="noopener noreferrer"><img src="assets/sponsors/feline-right-at-home.png" alt="Feline Right At Home" width="640" height="223" loading="lazy" /></a>
        <a href="https://www.bissellpetfoundation.org/" target="_blank" rel="noopener noreferrer"><img src="assets/sponsors/bissell-pet-foundation.jpg" alt="Bissell Pet Foundation" width="250" height="115" loading="lazy" /></a>
        <a href="https://zamzows.com/" target="_blank" rel="noopener noreferrer"><img src="assets/sponsors/zamzows.png" alt="Zamzows" width="300" height="99" loading="lazy" /></a>
      </div>
    </div>
  </section>
`;
}
