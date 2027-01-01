// Home page for Simply Cats Adoption Center — A+ photographic redesign

const SHORT_BIO = {
  stellas: "Bonded with her sister Jewels. Looking for a home where they can stay together.",
  jewels: "Stellas's sweet tortoiseshell sister and the other half of their bonded pair.",
  nalah: "Gentle senior tortoiseshell and devoted mom to Garfield.",
  garfield: "Affectionate orange-and-white tabby sharing Room 11 with his mom Nalah.",
  snickerdoodle: "Sweet, quirky senior tabby who warms up quickly and loves quiet company.",
  nubbs: "World-class snuggler and chatterbox who loves curling up under the covers.",
  morris: "Shy grey tabby learning to trust; thrives with patience and a friendly young cat.",
  magpie: "Playful young tuxedo bicolor who loves interactive wand play.",
  ashley: "Bright-eyed orange kitten growing up in foster care with her sister Spinelli.",
  spinelli: "Playful orange tabby kitten and Ashley's littermate in foster care.",
  cupid: "Sweet tuxedo cat waiting to meet adopters by appointment in Room 4.",
  cinderella: "Young tuxedo cat gaining confidence in Adoption Room 4.",
};

const plainSex = (c) => c.sex.split(" ")[0];
const roomTag = (c) => (c.room.startsWith("Adoption Room") ? c.room.replace("Adoption ", "") : "Foster Home");

function catCard(c) {
  const tags = c.tags.join(" ");
  const isBonded = c.tags.includes("bonded");
  return `
      <article class="cat-card" data-tags="${tags}">
        <div class="cat-card-media">
          <img src="assets/cats/${c.slug}.webp" alt="${c.name}, ${c.age} old ${c.coat.split(" · ")[0]} cat at Simply Cats" width="${c.w}" height="${c.h}" loading="lazy" decoding="async" />
          <span class="cat-pill">${roomTag(c)}</span>
          ${isBonded ? '<span class="cat-pill cat-pill--lime">Bonded Pair</span>' : ""}
        </div>
        <div class="cat-card-body">
          <div class="cat-card-head">
            <h3>${c.name}</h3>
            <span class="cat-meta">${c.age} &middot; ${plainSex(c)}</span>
          </div>
          <p class="cat-bio">${SHORT_BIO[c.slug] || c.bio}</p>
          <a class="btn btn--teal btn--full" href="${c.url}" target="_blank" rel="noopener noreferrer">Meet ${c.name}</a>
        </div>
      </article>`;
}

export function homeBody({ CATS, LINKS }) {
  return `
  <!-- 1. FULL-BLEED MUTED HERO VIDEO -->
  <section class="hero-video-band" aria-label="Simply Cats Adoption Center">
    <div class="hero-bg">
      <picture>
        <source media="(max-width: 767px)" srcset="assets/media/hero-poster-mobile.webp" width="780" height="504" />
        <img class="hero-poster-img" src="assets/media/hero-poster.webp" alt="Bright-eyed tabby cat looking calmly toward the camera" width="1600" height="900" fetchpriority="high" decoding="async" />
      </picture>
      <video
        class="hero-loop"
        data-src="assets/media/hero-desktop.mp4"
        data-src-mobile="assets/media/hero-mobile.mp4"
        muted
        loop
        playsinline
        preload="none"
        poster="assets/media/hero-poster.webp"
        aria-hidden="true"
      ></video>
      <div class="hero-scrim" aria-hidden="true"></div>
      <button type="button" class="hero-vid-btn" aria-pressed="false" hidden>
        <span class="vid-icon" aria-hidden="true"></span>
        <span class="sr-only">Pause background video</span>
      </button>
    </div>

    <div class="container hero-content">
      <div class="hero-copy">
        <p class="hero-eyebrow">Boise, Idaho &middot; Cageless &amp; No-Kill Shelter</p>
        <h1>Thirteen sunlit rooms.<br />Zero metal cages.</h1>
        <p class="hero-lead">
          Simply Cats is Boise’s cageless, no-kill feline adoption center—where more than 100 cats climb, lounge, and show their real personality before you meet.
        </p>

        <div class="hero-cta-row">
          <a class="btn btn--primary btn--lg" href="#cats">Meet Adoptable Cats</a>
          <a class="btn btn--outline-light btn--lg" href="#support">Donate</a>
          <a class="hero-text-link" href="adopt.html">How to Adopt <span aria-hidden="true">&rarr;</span></a>
        </div>

        <div class="hero-nap">
          <a class="hero-phone-link" href="tel:12083437177">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            (208) 343-7177
          </a>
          <span class="hero-nap-sep" aria-hidden="true">&middot;</span>
          <span>2833 S. Victory View Way, Boise</span>
          <span class="hero-nap-sep" aria-hidden="true">&middot;</span>
          <span>Tue&ndash;Sat, 12&ndash;5 PM (by appointment)</span>
        </div>
      </div>
    </div>

    <div class="hero-trust-strip" role="region" aria-label="Simply Cats at a glance">
      <div class="container hero-trust-grid">
        <div class="trust-stat"><strong>13</strong><span>Cageless Rooms &amp; Catios</span></div>
        <div class="trust-stat"><strong>100+</strong><span>Cats in Shelter Care</span></div>
        <div class="trust-stat"><strong>No-Kill</strong><span>Personalized Matchmaking</span></div>
        <div class="trust-stat"><strong>100%</strong><span>Community Funded 501(c)(3)</span></div>
      </div>
    </div>
  </section>

  <!-- 2. ADOPTABLE CATS (SHORT ADOPT FLOW) -->
  <section id="cats" class="section section--white">
    <div class="container">
      <div class="section-head-row">
        <div>
          <p class="eyebrow">Updated from Simply Cats’ Database</p>
          <h2>Meet our adoptable cats</h2>
          <p class="section-sub">Every cat is spayed or neutered, vaccinated, microchipped, and waiting to meet you by appointment.</p>
        </div>
        <a class="text-action" href="${LINKS.catabase}" target="_blank" rel="noopener noreferrer">View full database on simplycats.org &rarr;</a>
      </div>

      <div class="cat-filters" role="group" aria-label="Filter adoptable cats">
        <button type="button" class="filter-pill" data-cat-filter="all" aria-pressed="true">All Cats (${CATS.length})</button>
        <button type="button" class="filter-pill" data-cat-filter="adult" aria-pressed="false">Adults</button>
        <button type="button" class="filter-pill" data-cat-filter="kitten" aria-pressed="false">Kittens</button>
        <button type="button" class="filter-pill" data-cat-filter="senior" aria-pressed="false">Seniors</button>
        <button type="button" class="filter-pill" data-cat-filter="bonded" aria-pressed="false">Bonded Pairs</button>
        <span id="cat-filter-count" class="filter-count" aria-live="polite">Showing ${CATS.length} featured cats</span>
      </div>

      <div class="cats-grid" id="cats-grid">
        ${CATS.map(catCard).join("")}
      </div>

      <div class="cats-footer-cta">
        <p>Looking for a specific personality or room? Browse every cat currently available at Simply Cats.</p>
        <div class="cta-pair">
          <a class="btn btn--primary" href="${LINKS.catabase}" target="_blank" rel="noopener noreferrer">Browse All Adoptable Cats</a>
          <a class="btn btn--outline" href="${LINKS.mymSurvey}" target="_blank" rel="noopener noreferrer">Take Meet Your Match&trade; Survey</a>
        </div>
      </div>
    </div>
  </section>

  <!-- 3. CAGELESS ROOMS & CATIOS TOUR -->
  <section id="tour" class="section section--navy">
    <div class="container">
      <div class="section-head-row section-head-row--dark">
        <div>
          <p class="eyebrow eyebrow--lime">Inside the Boise Adoption Center</p>
          <h2>13 cageless rooms &amp; enclosed catios</h2>
          <p class="section-sub section-sub--dark">
            Instead of rows of stainless-steel cages, Simply Cats houses more than 100 cats across 13 sunlit communal rooms—each with safe indoor-outdoor catio access.
          </p>
        </div>
        <a class="btn btn--outline-light" href="about.html">Tour the Facility</a>
      </div>

      <div class="tour-grid">
        <figure class="tour-card tour-card--wide">
          <div class="tour-media">
            <img src="assets/media/banner-shelter.webp" alt="Simply Cats Boise adoption hallway showing glass-fronted cageless rooms 5 through 8 with climbing towers" width="960" height="440" loading="lazy" decoding="async" />
            <span class="tour-tag tour-tag--real">Boise Shelter Photo</span>
          </div>
          <figcaption class="tour-caption">
            <h3>13 Glass-Fronted Adoption Rooms</h3>
            <p>Cats roam, climb, and socialize in calm communal rooms so adopters meet each cat’s genuine personality—never stressed behind cage bars.</p>
          </figcaption>
        </figure>

        <figure class="tour-card">
          <div class="tour-media">
            <img src="assets/media/tour-sunroom.webp" alt="Tabby cat resting peacefully in a warm indoor sunbeam" width="1200" height="750" loading="lazy" decoding="async" />
            <span class="tour-tag">Indoor-Outdoor Catios</span>
          </div>
          <figcaption class="tour-caption">
            <h3>Enclosed Catio Access</h3>
            <p>Every room opens to a secure, screened catio where cats enjoy fresh Boise air, warm sunlight, and safe bird-watching.</p>
          </figcaption>
        </figure>

        <figure class="tour-card">
          <div class="tour-media">
            <img src="assets/media/tour-tree.webp" alt="Two cats relaxing on a multi-level cat tree by a sunlit window" width="900" height="900" loading="lazy" decoding="async" />
            <span class="tour-tag">Daily Enrichment</span>
          </div>
          <figcaption class="tour-caption">
            <h3>Vertical Space &amp; Cozy Hideaways</h3>
            <p>Multi-level cat trees, window perches, and quiet cubbies give shy cats safe places to decompress and playful cats room to climb.</p>
          </figcaption>
        </figure>

        <figure class="tour-card tour-card--wide">
          <div class="tour-media">
            <img src="assets/media/banner-match.webp" alt="Simply Cats resident tabby yawning comfortably on a soft cat mat" width="960" height="768" loading="lazy" decoding="async" />
            <span class="tour-tag tour-tag--real">Simply Cats Resident</span>
          </div>
          <figcaption class="tour-caption">
            <h3>Meet Your Match&trade; Feline-ality Pairing</h3>
            <p>Behind the scenes, quarantine, exam, and isolation suites support medical care while staff match each cat’s temperament to your household.</p>
          </figcaption>
        </figure>
      </div>

      <div class="tour-cta-bar">
        <p><strong>Adoptions are by appointment</strong> Tuesday through Saturday, 12:00 PM to 5:00 PM.</p>
        <div class="cta-pair">
          <a class="btn btn--primary" href="adopt.html">See How Adoption Works</a>
          <a class="btn btn--outline-light" href="tel:12083437177">Call (208) 343-7177</a>
        </div>
      </div>
    </div>
  </section>

  <!-- 4. SHORT DONATE FLOW -->
  <section id="support" class="section section--tint">
    <div class="container">
      <div class="donate-panel" data-donate-widget>
        <div class="donate-panel-copy">
          <p class="eyebrow">100% Community Funded &middot; EIN 82-0445263</p>
          <h2>Keep every room open and cageless</h2>
          <p>
            Simply Cats receives no government funding. Donations cover food, vaccinations, spay and neuter surgeries, enrichment, and lifesaving care for Boise cats.
          </p>
          <ul class="donate-trust-list">
            <li>501(c)(3) nonprofit based in Boise, Idaho</li>
            <li>Gifts processed securely on Simply Cats’ official DonorPerfect page</li>
            <li>Monthly Rescue Partners and PayPal options available</li>
          </ul>
        </div>

        <div class="donate-panel-box">
          <p class="donate-box-label">Select a gift amount</p>
          <div class="quick-amounts" role="group" aria-label="Choose donation amount">
            <button type="button" class="amt-btn" data-amt="25" aria-pressed="true">$25</button>
            <button type="button" class="amt-btn" data-amt="50" aria-pressed="false">$50</button>
            <button type="button" class="amt-btn" data-amt="100" aria-pressed="false">$100</button>
            <button type="button" class="amt-btn" data-amt="other" aria-pressed="false">Other</button>
          </div>
          <p class="donate-box-impact" data-amt-note aria-live="polite">
            $25 helps provide essential vaccinations and a microchip for an incoming cat.
          </p>
          <a class="btn btn--primary btn--lg btn--full" data-amt-cta href="${LINKS.donateOneTime}" target="_blank" rel="noopener noreferrer">
            Give $25 on DonorPerfect
          </a>
          <div class="donate-alt-links">
            <a href="${LINKS.donateMonthly}" target="_blank" rel="noopener noreferrer">Give Monthly &rarr;</a>
            <a href="${LINKS.donatePaypal}" target="_blank" rel="noopener noreferrer">Give via PayPal &rarr;</a>
            <a href="donate.html">Wish Lists &amp; Sponsorships &rarr;</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 5. HAPPY TAILS (VERIFIED COMMUNITY LINKS, ZERO INVENTED QUOTES) -->
  <section id="happy-tails" class="section section--white">
    <div class="container">
      <div class="tails-feature">
        <div class="tails-media">
          <img src="assets/media/tour-lounge.webp" alt="Healthy tabby cat relaxing on a bright living room sofa in a forever home" width="1200" height="750" loading="lazy" decoding="async" />
        </div>
        <div class="tails-copy">
          <p class="eyebrow">Happy Tails &middot; Adopted in Boise</p>
          <h2>Real Boise adoption stories</h2>
          <p>
            Every week, cats from Simply Cats’ 13 rooms and foster homes head home with Treasure Valley families. Follow Simply Cats’ official pages to see real adoption-day photos and Happy Tails updates from adopters.
          </p>
          <div class="cta-pair">
            <a class="btn btn--teal" href="${LINKS.instagram}" target="_blank" rel="noopener noreferrer">Follow @simplycatsboise</a>
            <a class="btn btn--outline" href="${LINKS.facebook}" target="_blank" rel="noopener noreferrer">Simply Cats on Facebook</a>
          </div>
          <p class="tails-note">
            Ready to write your own Happy Tail? <a href="${LINKS.mymSurvey}" target="_blank" rel="noopener noreferrer">Start the Meet Your Match&trade; survey</a> or <a href="adopt.html">read our adoption steps</a>.
          </p>
        </div>
      </div>
    </div>
  </section>

  <!-- 6. WAYS TO HELP (PHOTOGRAPHIC CARDS, NO CLIP-ART) -->
  <section id="help" class="section section--alt">
    <div class="container">
      <div class="section-head">
        <p class="eyebrow">Get Involved in the Treasure Valley</p>
        <h2>More ways to help Boise cats</h2>
      </div>

      <div class="photo-cards-3">
        <article class="photo-card">
          <div class="photo-card-media">
            <img src="assets/media/hero-foster.webp" alt="Two bright-eyed kittens resting together in a cozy basket" width="1400" height="780" loading="lazy" decoding="async" />
          </div>
          <div class="photo-card-body">
            <h3>Foster a Cat or Litter</h3>
            <p>Open a spare room for kittens, shy adults, or recovering cats. Simply Cats provides food, litter, and all veterinary care.</p>
            <a class="text-action" href="foster.html">Learn about fostering &rarr;</a>
          </div>
        </article>

        <article class="photo-card">
          <div class="photo-card-media">
            <img src="assets/media/hero-volunteer.webp" alt="Volunteer gently holding a healthy ginger cat indoors" width="1200" height="800" loading="lazy" decoding="async" />
          </div>
          <div class="photo-card-body">
            <h3>Volunteer Your Time</h3>
            <p>Help with morning care, cat socialization, adoption matchmaking, or events through Core, Flex, or Virtual roles.</p>
            <a class="text-action" href="volunteer.html">Explore volunteer roles &rarr;</a>
          </div>
        </article>

        <article class="photo-card">
          <div class="photo-card-media">
            <img src="assets/media/hero-calico.webp" alt="Healthy calico cat relaxing comfortably indoors" width="1400" height="820" loading="lazy" decoding="async" />
          </div>
          <div class="photo-card-body">
            <h3>Community Resources</h3>
            <p>Low-cost spay/neuter vouchers, TNR trap loans, crisis care, and guidance for rehoming or finding a lost cat.</p>
            <a class="text-action" href="resources.html">View Boise cat resources &rarr;</a>
          </div>
        </article>
      </div>
    </div>
  </section>

  <!-- 7. VISIT & HOURS -->
  <section id="visit" class="section section--white">
    <div class="container">
      <div class="visit-card">
        <div>
          <p class="eyebrow">Plan Your Visit</p>
          <h2>Visit Simply Cats in Boise</h2>
          <p class="visit-address">
            <strong>2833 S. Victory View Way, Boise, ID 83709</strong><br />
            Adoptions and surrenders are by appointment only.
          </p>
          <div class="cta-pair" style="margin-top:20px;">
            <a class="btn btn--primary" href="tel:12083437177">Call (208) 343-7177</a>
            <a class="btn btn--outline" href="${LINKS.maps}" target="_blank" rel="noopener noreferrer">Get Directions</a>
          </div>
        </div>
        <div class="visit-hours">
          <h3>Adoption Center Hours</h3>
          <dl class="hours-list">
            <div><dt>Tuesday &ndash; Saturday</dt><dd>12:00 PM &ndash; 5:00 PM (by appointment)</dd></div>
            <div><dt>Sunday &amp; Monday</dt><dd>Closed to the public</dd></div>
            <div><dt>Phone</dt><dd><a href="tel:12083437177">(208) 343-7177</a></dd></div>
            <div><dt>Email</dt><dd><a href="mailto:info@simplycats.org">info@simplycats.org</a></dd></div>
          </dl>
        </div>
      </div>
    </div>
  </section>
`;
}
