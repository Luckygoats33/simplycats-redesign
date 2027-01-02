import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { homeBody } from "./home.mjs";

const OUT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://luckygoats33.github.io/simplycats-redesign/";

const LINKS = {
  official: "https://simplycats.org/",
  catabase: "https://simplycats.org/catabase/adoptable-cats/filter-by/all-felinalities/all-sexes/all-ages/all-rooms",
  mymSurvey: "https://simplycats.org/adopt/mym-survey",
  meetYourMatch: "https://simplycats.org/adopt/meet-your-match",
  fosterForm: "https://simplycats.org/forms/view.php?id=6",
  volCore: "https://app.betterimpact.com/Application?OrganizationGuid=48310b41-0463-4c43-b744-b39710d2c4a8&ApplicationFormNumber=1",
  volFlex: "https://app.betterimpact.com/Application?OrganizationGuid=48310b41-0463-4c43-b744-b39710d2c4a8&ApplicationFormNumber=2",
  volVirtual: "https://app.betterimpact.com/Application?OrganizationGuid=48310b41-0463-4c43-b744-b39710d2c4a8&ApplicationFormNumber=3",
  donateOneTime: "https://interland3.donorperfect.net/weblink/weblink.aspx?name=E124589&id=6",
  donateMonthly: "https://interland3.donorperfect.net/weblink/weblink.aspx?name=E124589&id=7",
  donatePaypal: "https://www.paypal.com/donate?hosted_button_id=P3RSM8G9GK232",
  silverPaw: "https://simplycats.org/forms/view.php?id=7796",
  goldPaw: "https://simplycats.org/forms/view.php?id=12861",
  angelSponsor: "https://interland3.donorperfect.net/weblink/weblink.aspx?name=E124589&id=26",
  amazonWish: "https://www.amazon.com/hz/wishlist/ls/1MX8GTPGIVLIL?ref_=wl_share",
  chewyWish: "https://www.chewy.com/g/simply-cats_b135726175#wish-list",
  walmartWish: "https://www.walmart.com/registry/RR/9d397760-a7cc-4377-b50f-620291eb69c3",
  maps: "https://maps.app.goo.gl/ko1MebGCCK3ChHvh6",
  rehomeOfficial: "https://simplycats.org/resources/rehome-a-cat",
  spayNeuterOfficial: "https://simplycats.org/resources/spay-neuter-programs",
  tnrOfficial: "https://simplycats.org/resources/community-cats-tnr",
  crisisCareOfficial: "https://simplycats.org/resources/crisis-care",
  lostFoundOfficial: "https://simplycats.org/catabase/lost-found-cats",
  annualReportsOfficial: "https://simplycats.org/about/annual-reports",
  facebook: "https://www.facebook.com/simplycats/",
  instagram: "https://www.instagram.com/simplycatsboise/",
  youtube: "https://www.youtube.com/@simplycatsadoptioncenter9312",
  tiktok: "https://www.tiktok.com/@simplycatsadoptioncenter",
  twitter: "https://twitter.com/simplycats/",
};

const CATS = [
  {
    name: "Stellas",
    slug: "stellas",
    age: "2 years",
    sex: "Female (Spayed)",
    coat: "Black & Orange Torbie · DSH",
    badge: "Sidekick · Bonded Pair",
    room: "Adoption Room 12",
    tags: ["adult", "bonded"],
    bio: "Bonded with her sister Jewels. Looking for a loving Boise home where the two sisters can stay together.",
    url: "https://simplycats.org/catabase/adoptable-cats/stellas/13474",
    w: 285, h: 380,
  },
  {
    name: "Jewels",
    slug: "jewels",
    age: "2 years",
    sex: "Female (Spayed)",
    coat: "Black & Orange Torbie · DSH",
    badge: "Sidekick · Bonded Pair",
    room: "Adoption Room 12",
    tags: ["adult", "bonded"],
    bio: "Bonded sister of Stellas, ready to bring double the warmth and companionship to an indoor home.",
    url: "https://simplycats.org/catabase/adoptable-cats/jewels2026/13473",
    w: 285, h: 380,
  },
  {
    name: "Nalah",
    slug: "nalah",
    age: "10 years",
    sex: "Female (Spayed)",
    coat: "Dilute Calico · DLH",
    badge: "Leader of the Band · Senior",
    room: "Adoption Room 11",
    tags: ["senior", "bonded"],
    bio: "Gentle senior calico and mom to Garfield. Qualifies for Simply Cats' $35 Senior or $25 Seniors for Seniors adoption fee.",
    url: "https://simplycats.org/catabase/adoptable-cats/nalah/13472",
    w: 285, h: 380,
  },
  {
    name: "Garfield",
    slug: "garfield",
    age: "9 years",
    sex: "Male (Neutered)",
    coat: "Orange & White Tabby · DSH",
    badge: "Personal Assistant",
    room: "Adoption Room 11",
    tags: ["adult", "bonded"],
    bio: "Nalah's affectionate orange-and-white son, hanging out alongside his mom in Adoption Room 11.",
    url: "https://simplycats.org/catabase/adoptable-cats/garfield/13471",
    w: 285, h: 380,
  },
  {
    name: "Snickerdoodle",
    slug: "snickerdoodle",
    age: "12 years",
    sex: "Female (Spayed)",
    coat: "Brown & White Tabby · DSH",
    badge: "Senior · Foster Home",
    room: "Adoption Foster",
    tags: ["senior"],
    bio: "“I’m a sweet, quirky little girl with a big personality! I take a little time to warm up, then my personality shines.”",
    url: "https://simplycats.org/catabase/adoptable-cats/snickerdoodle/13011",
    w: 470, h: 626,
  },
  {
    name: "Nubbs",
    slug: "nubbs",
    age: "1 year",
    sex: "Female (Spayed)",
    coat: "Black · DSH",
    badge: "Foster Home",
    room: "Adoption Foster",
    tags: ["adult"],
    bio: "“A world-class snuggler, a great conversationalist, and one of the sweetest cats in the world. Loves curling up under the covers.”",
    url: "https://simplycats.org/catabase/adoptable-cats/nubbs/12089",
    w: 470, h: 587,
  },
  {
    name: "Morris",
    slug: "morris",
    age: "1 year",
    sex: "Male (Neutered)",
    coat: "Grey & White Tabby · DMH",
    badge: "Foster Home",
    room: "Adoption Foster",
    tags: ["adult"],
    bio: "“Just starting my socialization journey. Looking for a patient, cat-savvy human and a welcoming young cat friend.”",
    url: "https://simplycats.org/catabase/adoptable-cats/morris2026/11899",
    w: 470, h: 704,
  },
  {
    name: "Magpie",
    slug: "magpie",
    age: "7 months",
    sex: "Female (Spayed)",
    coat: "Black & White Bicolor · DMH",
    badge: "Teen · Room 3",
    room: "Adoption Room 3",
    tags: ["adult"],
    bio: "Playful young bicolor cat in Adoption Room 3 who enjoys a freeze-dried raw diet.",
    url: "https://simplycats.org/catabase/adoptable-cats/magpie/12919",
    w: 470, h: 704,
  },
  {
    name: "Ashley",
    slug: "ashley",
    age: "3 months",
    sex: "Female (Spayed)",
    coat: "Dilute Orange · DSH",
    badge: "Kitten · Sister Pair",
    room: "Adoption Foster",
    tags: ["kitten", "bonded"],
    bio: "Sweet dilute-orange kitten currently thriving in foster care with her sister Spinelli.",
    url: "https://simplycats.org/catabase/adoptable-cats/ashley2026/13452",
    w: 470, h: 626,
  },
  {
    name: "Spinelli",
    slug: "spinelli",
    age: "3 months",
    sex: "Female (Spayed)",
    coat: "Dilute Orange · DSH",
    badge: "Kitten · Sister Pair",
    room: "Adoption Foster",
    tags: ["kitten", "bonded"],
    bio: "Ashley's playful dilute-orange sister, ready to grow up alongside a kitten companion.",
    url: "https://simplycats.org/catabase/adoptable-cats/spinelli/13453",
    w: 470, h: 626,
  },
  {
    name: "Cupid",
    slug: "cupid",
    age: "6 months",
    sex: "Female (Spayed)",
    coat: "White & Black Bicolor · DSH",
    badge: "Kitten · Room 4",
    room: "Adoption Room 4",
    tags: ["kitten"],
    bio: "Charming 6-month-old bicolor kitten waiting to meet adopters by appointment in Adoption Room 4.",
    url: "https://simplycats.org/catabase/adoptable-cats/cupid2026/13450",
    w: 470, h: 626,
  },
  {
    name: "Cinderella",
    slug: "cinderella",
    age: "5 months",
    sex: "Female (Spayed)",
    coat: "Grey & White Tuxedo · DSH",
    badge: "Kitten · Room 4",
    room: "Adoption Room 4",
    tags: ["kitten"],
    bio: "5-month-old grey-and-white tuxedo kitten socializing in cageless Adoption Room 4.",
    url: "https://simplycats.org/catabase/adoptable-cats/cinderella2026/13411",
    w: 470, h: 626,
  },
];

const NAV_ITEMS = [
  { href: "adopt.html", label: "Adopt" },
  { href: "foster.html", label: "Foster" },
  { href: "volunteer.html", label: "Volunteer" },
  { href: "donate.html", label: "Donate" },
  { href: "resources.html", label: "Resources" },
  { href: "about.html", label: "About" },
];

const PHONE_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>';
const MENU_SVG = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>';

const ORG_LD = {
  "@context": "https://schema.org",
  "@type": "AnimalShelter",
  name: "Simply Cats Adoption Center",
  url: "https://simplycats.org/",
  telephone: "+1-208-343-7177",
  email: "info@simplycats.org",
  address: { "@type": "PostalAddress", streetAddress: "2833 S. Victory View Way", addressLocality: "Boise", addressRegion: "ID", postalCode: "83709", addressCountry: "US" },
  openingHoursSpecification: { "@type": "OpeningHoursSpecification", dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "12:00", closes: "17:00" },
  sameAs: [LINKS.facebook, LINKS.instagram, LINKS.youtube, LINKS.tiktok],
};

function layout({ file, title, description, bodyHtml, extraHead = "" }) {
  const navDesktop = NAV_ITEMS.map(item =>
    `<a href="${item.href}"${item.href === file ? ' aria-current="page"' : ''}>${item.label}</a>`
  ).join("");

  const navMobile = [
    `<a href="index.html"${file === "index.html" ? ' aria-current="page"' : ''}>Home</a>`,
    ...NAV_ITEMS.map(item =>
      `<a href="${item.href}"${item.href === file ? ' aria-current="page"' : ''}>${item.label}</a>`
    ),
  ].join("");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="theme-color" content="#005B9A" />
  <meta name="robots" content="noindex, nofollow" />
  <title>${title}</title>
  <meta name="description" content="${description}" />
  <link rel="canonical" href="${SITE}${file === "index.html" ? "" : file}" />
  <meta name="geo.region" content="US-ID" />
  <meta name="geo.placename" content="Boise" />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="en_US" />
  <meta property="og:url" content="${SITE}${file === "index.html" ? "" : file}" />
  <meta property="og:site_name" content="Simply Cats Adoption Center" />
  <meta property="og:title" content="${title}" />
  <meta property="og:description" content="${description}" />
  <meta property="og:image" content="https://luckygoats33.github.io/simplycats-redesign/assets/brand/og-image.png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="Simply Cats logo cat with its curled tail" />
  <meta name="twitter:card" content="summary_large_image" />
  <link rel="icon" type="image/png" sizes="32x32" href="assets/brand/favicon-32.png" />
  <link rel="icon" type="image/svg+xml" href="assets/brand/favicon.svg" />
  <link rel="apple-touch-icon" href="assets/brand/apple-touch-icon.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="preload" as="style" href="https://fonts.googleapis.com/css2?family=Fira+Sans:wght@500;700&family=Noto+Sans:wght@400;600;700&display=swap" onload="this.onload=null;this.rel='stylesheet'" />
  <noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fira+Sans:wght@500;700&family=Noto+Sans:wght@400;600;700&display=swap" /></noscript>
  <script>document.documentElement.classList.add("js")</script>
  <link rel="stylesheet" href="css/styles.css?v=20270101c" />
  <link rel="stylesheet" href="css/unique.css?v=u7" />
  ${extraHead}
  <script type="application/ld+json">${JSON.stringify(ORG_LD)}</script>
</head>
<body>
  <a class="skip-link" href="#main-content">Skip to main content</a>

  <header class="site-header">
    <div class="header-inner">
      <a class="brand" href="index.html">
        <img src="assets/simply-cats-logo.png" alt="Simply Cats home" width="60" height="46" />
        <span class="brand-text">
          <span class="brand-name">Simply Cats</span>
          <span class="brand-sub">Cageless and no-kill in Boise</span>
        </span>
      </a>

      <nav class="nav-desktop" aria-label="Primary Navigation">
        ${navDesktop}
      </nav>

      <div class="header-actions">
        <a class="header-phone" href="tel:12083437177" aria-label="Call Simply Cats at 208-343-7177">
          ${PHONE_SVG}
          <span class="header-phone-num">(208) 343-7177</span>
        </a>
        <button type="button" class="btn btn--primary btn--sm header-donate-desktop" data-open-donate data-amount="25">Donate</button>
        <button type="button" id="menu-toggle" class="menu-toggle" aria-expanded="false" aria-controls="mobile-nav" aria-label="Open menu">
          ${MENU_SVG}
        </button>
      </div>
    </div>
  </header>

  <nav id="mobile-nav" class="mobile-nav" aria-label="Mobile Navigation">
    ${navMobile}
    <div class="mobile-nav-meta">
      <a class="btn btn--teal" href="tel:12083437177">${PHONE_SVG} Call (208) 343-7177</a>
      <button type="button" class="btn btn--primary" data-open-donate data-amount="25">Donate to Simply Cats</button>
      <p style="font-size:0.88rem;color:var(--muted);text-align:center;">2833 S. Victory View Way, Boise, ID 83709<br />Tue–Sat, 12:00 PM – 5:00 PM (by appointment)</p>
    </div>
  </nav>

  <main id="main-content">
    ${bodyHtml}
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <a class="brand" href="index.html" style="margin-bottom:14px;">
            <img src="assets/simply-cats-logo.png" alt="Simply Cats Adoption Center" width="60" height="46" style="background:#FFFFFF;padding:4px 6px;border-radius:8px;" />
            <span class="brand-text">
              <span class="brand-name" style="color:#FFFFFF;">Simply Cats</span>
              <span class="brand-sub" style="color:#D3E3EF;">Cageless, No-Kill Adoption Center</span>
            </span>
          </a>
          <p style="font-size:0.93rem;color:#E6F0F7;max-width:22rem;margin-top:8px;">
            We save cats from suffering or euthanasia by practicing and promoting high standards of care and creating successful adoptions.
          </p>
          <p style="font-size:0.88rem;color:#D3E3EF;margin-top:12px;">
            501(c)(3) Nonprofit · EIN: 82-0445263<br />
            No government funding. Supported by donations, grants, and community support.
          </p>
          <div class="footer-social" aria-label="Social Media">
            <a href="${LINKS.facebook}" target="_blank" rel="noopener noreferrer">Facebook</a>
            <a href="${LINKS.instagram}" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="${LINKS.youtube}" target="_blank" rel="noopener noreferrer">YouTube</a>
            <a href="${LINKS.tiktok}" target="_blank" rel="noopener noreferrer">TikTok</a>
          </div>
        </div>

        <div class="footer-col">
          <h2>Adopt &amp; Care</h2>
          <ul class="footer-links">
            <li><a href="index.html#cats">Adoptable Cats</a></li>
            <li><a href="adopt.html">How to Adopt &amp; Fees</a></li>
            <li><a href="${LINKS.mymSurvey}" target="_blank" rel="noopener noreferrer">Meet Your Match™ Survey</a></li>
            <li><a href="resources.html">Community Resources &amp; TNR</a></li>
            <li><a href="resources.html#spay-neuter">Low-Cost Spay &amp; Neuter</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h2>Get Involved</h2>
          <ul class="footer-links">
            <li><a href="donate.html">Donate &amp; Sponsor a Cat</a></li>
            <li><a href="donate.html#wishlists">Amazon, Chewy &amp; Walmart Wish Lists</a></li>
            <li><a href="foster.html">Become a Foster Parent</a></li>
            <li><a href="volunteer.html">Volunteer Opportunities</a></li>
            <li><a href="about.html">About &amp; Hours</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h2>Visit &amp; Contact</h2>
          <ul class="footer-links">
            <li><a href="${LINKS.maps}" target="_blank" rel="noopener noreferrer">2833 S. Victory View Way<br />Boise, Idaho 83709</a></li>
            <li><a href="tel:12083437177">Phone: (208) 343-7177</a></li>
            <li><a href="mailto:info@simplycats.org">Email: info@simplycats.org</a></li>
            <li style="color:#D3E3EF;font-size:0.88rem;padding-top:6px;">Fax: (208) 376-3021</li>
            <li style="color:#D3E3EF;font-size:0.88rem;padding-top:4px;">Adoptions (by appt):<br />Tue–Sat, 12:00 PM – 5:00 PM</li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <span>&copy; 2027 Simply Cats Adoption Center, Boise, Idaho</span>
        <span>Video: <a href="https://www.pexels.com/video/a-cat-hopping-on-a-chair-6853902/" target="_blank" rel="noopener noreferrer">cottonbro studio</a>, Pexels. Not a cat in our care.</span>
        <span>Concept redesign by Support Wellness Global, not the official site (<a href="${LINKS.official}" target="_blank" rel="noopener noreferrer">visit simplycats.org</a>).</span>
      </div>
    </div>
  </footer>

  <!-- Sticky Mobile Action Bar -->
  <div class="mobile-sticky-bar" role="region" aria-label="Quick actions">
    <a href="adopt.html">Adopt</a>
    <a href="tel:12083437177" aria-label="Call Simply Cats">${PHONE_SVG} Call</a>
    <button type="button" class="sticky-donate" data-open-donate data-amount="25">Donate</button>
  </div>

  <!-- Donate Modal -->
  <div id="donate-modal" class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="donate-modal-title" aria-hidden="true">
    <div class="modal-dialog">
      <div class="modal-header">
        <div>
          <span class="kicker kicker--warm" style="margin-bottom:8px;">Supported by Donations, Grants &amp; Community</span>
          <h2 id="donate-modal-title" style="font-size:1.55rem;">Support Simply Cats</h2>
        </div>
        <button type="button" id="donate-modal-close" class="modal-close" aria-label="Close donation modal">&times;</button>
      </div>
      <p style="color:var(--muted);font-size:0.94rem;">
        Simply Cats receives no government funding. Choose a gift level to see your direct impact, then complete your gift securely on Simply Cats' official processor.
      </p>

      <div class="donate-presets" role="group" aria-label="Suggested donation amounts">
        <button type="button" class="preset-btn" data-amount="10" aria-pressed="false">$10</button>
        <button type="button" class="preset-btn" data-amount="25" aria-pressed="true">$25</button>
        <button type="button" class="preset-btn" data-amount="50" aria-pressed="false">$50</button>
        <button type="button" class="preset-btn" data-amount="100" aria-pressed="false">$100</button>
        <button type="button" class="preset-btn" data-amount="200" aria-pressed="false">$200</button>
      </div>

      <p id="donate-impact-note" class="donate-impact-note" aria-live="polite">
        $25 provides essential vaccinations and a microchip.
      </p>

      <div class="modal-actions">
        <a class="btn btn--primary" href="${LINKS.donateOneTime}" target="_blank" rel="noopener noreferrer">Make a One-Time Donation (DonorPerfect)</a>
        <a class="btn btn--teal" href="${LINKS.donateMonthly}" target="_blank" rel="noopener noreferrer">Become a Monthly Rescue Partner</a>
        <a class="btn btn--outline" href="${LINKS.donatePaypal}" target="_blank" rel="noopener noreferrer">Give One-Time via PayPal</a>
      </div>

      <p class="modal-footnote">501(c)(3) Nonprofit · EIN: 82-0445263 · Boise, Idaho</p>
    </div>
  </div>

  <script src="js/site.js?v=20270101c" defer></script>${file === "index.html" ? '\n  <script src="js/home.js?v=20270101c" defer></script>' : ""}
</body>
</html>`;
}

// ============================================================
// 1. HOME PAGE (index.html)
// ============================================================
const indexBody = homeBody({ CATS, LINKS });

// ============================================================
// 2. ADOPT PAGE (adopt.html)
// ============================================================
const adoptBody = `
  <section class="page-hero page-hero--photo">
    <img class="page-hero-bg" src="assets/media/banner-shelter.webp" alt="Simply Cats Boise cageless adoption rooms hallway" width="1400" height="800" fetchpriority="high" decoding="async" />
    <div class="container">
      <span class="kicker kicker--dark">By Appointment · Tue–Sat, 12–5 PM</span>
      <h1>Adopt a Cat from Simply Cats</h1>
      <p>By adopting from Simply Cats, you give a homeless cat a safe, loving indoor home and open space for us to rescue another cat in Boise.</p>
      <div class="hero-actions">
        <a class="btn btn--primary" href="${LINKS.mymSurvey}" target="_blank" rel="noopener noreferrer">Start Meet Your Match™ Survey</a>
        <a class="btn btn--outline-light" href="${LINKS.catabase}" target="_blank" rel="noopener noreferrer">View Full Adoptable Cats Database</a>
      </div>
      <a class="page-hero-phone" href="tel:12083437177">${PHONE_SVG} (208) 343-7177 &middot; 2833 S. Victory View Way, Boise</a>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="grid-2">
        <div class="card">
          <span class="kicker">Every Adoption Includes</span>
          <h2>Medical Care &amp; Starter Kit</h2>
          <p style="color:var(--muted);margin-top:8px;">Every cat adopted from Simply Cats has been thoroughly vetted before going home:</p>
          <ul class="bullet-list">
            <li>Spayed or neutered</li>
            <li>Treated for internal and external parasites</li>
            <li>Microchipped</li>
            <li>Tested for FIV and FeLV</li>
            <li>Current on age-appropriate vaccinations</li>
            <li>Small starter kit with a food sample, new toys, and a handmade blanket</li>
          </ul>
        </div>

        <div class="card card--tint">
          <span class="kicker" style="background:#FFFFFF;">What to Know Before Applying</span>
          <h2>Eligibility &amp; Adoption Policies</h2>
          <ul class="bullet-list">
            <li>You must be <strong>18 or older</strong> to adopt.</li>
            <li>Applications are valid for <strong>30 days</strong>.</li>
            <li>All adopted cats must remain <strong>indoors</strong> for their ongoing safety.</li>
            <li>Please allow <strong>2–3 business days</strong> for email review (Tue–Sat, 12–5 PM) and check spam/junk folders.</li>
            <li>Simply Cats reserves the right to recommend a different match or decline an adoption in the best interest of the animal.</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="section section--alt">
    <div class="container">
      <div class="section-head">
        <span class="kicker kicker--warm">5 Simple Steps</span>
        <h2>The Adoption Process &amp; Fees</h2>
      </div>
      <div class="grid-2">
        <ol class="step-list">
          <li class="step-item"><span class="step-num">1</span><div><h3>Browse Adoptable Cats</h3><p style="color:var(--muted);font-size:0.94rem;">View current cats on our <a href="${LINKS.catabase}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;font-weight:700;color:var(--primary-dark);">Catabase</a> or watch our Feline Friday Cat Tour.</p></div></li>
          <li class="step-item"><span class="step-num">2</span><div><h3>Complete the Meet Your Match™ Survey</h3><p style="color:var(--muted);font-size:0.94rem;">Complete the ASPCA Meet Your Match™ survey to identify compatible Feline-alities™, then scroll to the bottom of your results to submit the Become a Potential Adopter form.</p></div></li>
          <li class="step-item"><span class="step-num">3</span><div><h3>Application Review (2–3 Days)</h3><p style="color:var(--muted);font-size:0.94rem;">Our Adoption Team reviews forms Tuesday–Saturday (12–5 PM) and contacts you by email with next steps.</p></div></li>
          <li class="step-item"><span class="step-num">4</span><div><h3>Schedule Your Meet &amp; Greet</h3><p style="color:var(--muted);font-size:0.94rem;">Reply to our email to book your focused, one-on-one in-person appointment.</p></div></li>
          <li class="step-item"><span class="step-num">5</span><div><h3>Meet Your Match &amp; Go Home</h3><p style="color:var(--muted);font-size:0.94rem;">Meet cats, review history, finalize paperwork, and bring your new cat home with a starter kit.</p></div></li>
        </ol>

        <div style="display:grid;gap:20px;align-content:start;">
          <div class="card">
            <h3>Adoption Fee Schedule</h3>
            <ul class="clean-list">
              <li><span>Kittens (up to 6 months)</span><span class="price-tag">$90</span></li>
              <li><span>Teens &amp; Adults (over 6 mos – 9 yrs)</span><span class="price-tag">$80</span></li>
              <li><span>Seniors (10 years &amp; older)</span><span class="price-tag">$35</span></li>
              <li><span>Seniors for Seniors</span><span class="price-tag">$25</span></li>
              <li><span>Pets for Vets</span><span class="price-tag">$50</span></li>
              <li><span>Purebred Cats (any age; exempt from promos)</span><span class="price-tag">Fee varies</span></li>
            </ul>
          </div>

          <div class="card card--warm">
            <h3>Why We Advocate Adopting Kittens in Pairs</h3>
            <p style="color:var(--muted);font-size:0.93rem;margin-top:8px;">
              Simply Cats encourages kittens to be adopted in pairs or into homes with a compatible, playful young cat. Adopting in pairs supports healthy socialization, reduces play-aggression, eases transition stress, and provides companionship when you are away.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="card">
        <span class="kicker">Post-Adoption Support &amp; Returns</span>
        <h2>If Challenges Come Up After Adoption</h2>
        <p style="color:var(--muted);margin-top:10px;">
          We want every match to last a lifetime. If you experience challenges, contact our Adoption Team first at <a href="mailto:info@simplycats.org" style="text-decoration:underline;font-weight:700;color:var(--primary-dark);">info@simplycats.org</a> for behavior guidance and resources. If a situation cannot be resolved, we ask adopters to return cats to Simply Cats (rather than another shelter) by completing an intake application. Adoption fees are non-refundable and surrenders are subject to a surrender fee at the time of appointment.
        </p>
      </div>
    </div>
  </section>
`;

// ============================================================
// 3. FOSTER PAGE (foster.html)
// ============================================================
const fosterBody = `
  <section class="page-hero page-hero--photo">
    <img class="page-hero-bg" src="assets/media/hero-foster.webp" alt="Two bright-eyed kittens resting in a cozy basket" width="1400" height="800" fetchpriority="high" decoding="async" />
    <div class="container">
      <span class="kicker kicker--dark">150 Active Foster Families</span>
      <h1>Become a Foster Parent</h1>
      <p>Our foster families are the lifeline of Simply Cats—giving orphaned bottle-fed kittens, shy cats, and recovering cats the safe, loving environment they need to thrive.</p>
      <div class="hero-actions">
        <a class="btn btn--primary" href="${LINKS.fosterForm}" target="_blank" rel="noopener noreferrer">Complete Foster Registration</a>
        <a class="btn btn--outline-light" href="#foster-faqs">Read Foster FAQs</a>
      </div>
      <a class="page-hero-phone" href="tel:12083437177">${PHONE_SVG} (208) 343-7177 &middot; 2833 S. Victory View Way, Boise</a>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="notice-box" style="margin-bottom:32px;">
        <strong>Seasonal Note:</strong> Our busiest foster season is <strong>spring through late summer</strong>, so foster cats and kittens may not be available immediately. You are welcome to apply and onboard now for peak season, or wait until spring if you are unsure of your availability.
      </div>

      <div class="grid-2">
        <div class="card">
          <span class="kicker">We Provide Everything</span>
          <h2>Simply Cats Supplies All Care</h2>
          <p style="color:var(--muted);margin-top:10px;">
            Simply Cats provides all <strong>food, litter, supplies, toys, medical care, training, and guidance</strong>. You provide a quiet, safe room, patience, and heart.
          </p>
          <p style="color:var(--muted);margin-top:12px;">
            Fostering is flexible. Assignments range from a weekend or a few weeks up to 10–14 weeks until kittens reach 2–3 lbs for spay/neuter and adoption.
          </p>
          <div style="margin-top:20px;">
            <a class="btn btn--teal" href="${LINKS.fosterForm}" target="_blank" rel="noopener noreferrer">Apply to Foster on Simply Cats &rarr;</a>
          </div>
        </div>

        <div class="card card--tint">
          <span class="kicker" style="background:#FFFFFF;">Requirements</span>
          <h2>What You Need to Foster</h2>
          <ul class="bullet-list">
            <li><strong>Age:</strong> Primary foster must be at least 18 years old (whole families are encouraged to participate).</li>
            <li><strong>Home Environment:</strong> Free of strong scents, cigarette smoke, and vape smoke; all household members agree; existing pets spayed/neutered and vaccinated; safe enclosed area to separate foster cats; renters confirm lease allows pets.</li>
            <li><strong>Transportation:</strong> Reliable transportation to bring cats/kittens to Simply Cats for vaccines, exams, or emergencies.</li>
            <li><strong>Health &amp; Safety:</strong> Monitor for signs of illness, stay in regular contact with the Foster Coordinator, and practice routine cleaning and handwashing.</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section id="foster-faqs" class="section section--alt">
    <div class="container">
      <div class="section-head">
        <span class="kicker kicker--warm">Foster FAQs</span>
        <h2>Common Fostering Questions</h2>
      </div>
      <div class="faq-list">
        <details class="faq-item" open>
          <summary>How old do I have to be to foster?</summary>
          <div class="faq-answer">The primary foster parent must be 18 or older. We encourage the entire family, including children, to be involved in caring for foster cats.</div>
        </details>
        <details class="faq-item">
          <summary>How long will I have my foster kittens?</summary>
          <div class="faq-answer">Length depends on age, health, and growth. Kittens often return to Simply Cats for spay/neuter and adoption when they reach 2–3 lbs (usually 10–14 weeks old), while medical or socialization needs may extend a stay.</div>
        </details>
        <details class="faq-item">
          <summary>Do I have to buy food or supplies?</summary>
          <div class="faq-answer">No. Simply Cats provides all necessary items, including food, litter, toys, and medical care.</div>
        </details>
        <details class="faq-item">
          <summary>Can foster kittens interact with my own pets?</summary>
          <div class="faq-answer">Fosters must have a safe, enclosed space to house foster cats/kittens separately from household pets, and resident pets must be spayed/neutered and current on vaccinations.</div>
        </details>
      </div>
    </div>
  </section>
`;

// ============================================================
// 4. VOLUNTEER PAGE (volunteer.html)
// ============================================================
const volunteerBody = `
  <section class="page-hero page-hero--photo">
    <img class="page-hero-bg" src="assets/media/hero-volunteer.webp" alt="Volunteer holding a healthy ginger cat indoors" width="1400" height="800" fetchpriority="high" decoding="async" />
    <div class="container">
      <span class="kicker kicker--dark">200+ Active In-Shelter Volunteers</span>
      <h1>Volunteer at Simply Cats</h1>
      <p>Our volunteers are the backbone of Simply Cats—giving their time 365 days a year so we can care for over 1,000 cats and kittens annually.</p>
      <div class="hero-actions">
        <a class="btn btn--primary" href="${LINKS.volCore}" target="_blank" rel="noopener noreferrer">Core Volunteer Registration</a>
        <a class="btn btn--outline-light" href="${LINKS.volFlex}" target="_blank" rel="noopener noreferrer">Flex Volunteer Registration</a>
        <a class="btn btn--outline-light" href="${LINKS.volVirtual}" target="_blank" rel="noopener noreferrer">Virtual Volunteer Registration</a>
      </div>
      <a class="page-hero-phone" href="tel:12083437177">${PHONE_SVG} (208) 343-7177 &middot; 2833 S. Victory View Way, Boise</a>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <h2 style="margin-bottom:24px;">Three ways to volunteer</h2>
      <div class="grid-3">
        <article class="card">
          <span class="kicker">Weekly Commitment</span>
          <h3>Core Volunteers</h3>
          <p style="color:var(--muted);margin:10px 0 18px;">
            Hands-on daily care including 2-hour room cleaning shifts (available 7 days a week) and specialized cat care. Requires ~2 hours/week and a 48-hour minimum commitment.
          </p>
          <a class="btn btn--teal btn--sm" href="${LINKS.volCore}" target="_blank" rel="noopener noreferrer">Register for Core &rarr;</a>
        </article>

        <article class="card">
          <span class="kicker kicker--warm">No Minimum Hours</span>
          <h3>Flex Volunteers</h3>
          <p style="color:var(--muted);margin:10px 0 18px;">
            Support events, shelter projects, and seasonal needs with no minimum weekly hour requirement. Great for busy schedules.
          </p>
          <a class="btn btn--outline btn--sm" href="${LINKS.volFlex}" target="_blank" rel="noopener noreferrer">Register for Flex &rarr;</a>
        </article>

        <article class="card">
          <span class="kicker">Remote Support</span>
          <h3>Virtual Volunteers</h3>
          <p style="color:var(--muted);margin:10px 0 18px;">
            Contribute administrative, outreach, or special project support from home with no minimum time commitment.
          </p>
          <a class="btn btn--outline btn--sm" href="${LINKS.volVirtual}" target="_blank" rel="noopener noreferrer">Register for Virtual &rarr;</a>
        </article>
      </div>
    </div>
  </section>

  <section class="section section--alt">
    <div class="container">
      <div class="grid-2">
        <div class="card">
          <span class="kicker">Before You Register</span>
          <h2>Volunteer Requirements</h2>
          <ul class="bullet-list">
            <li><strong>Age:</strong> Must be at least 12 years old. Ages 12–13 must volunteer with a parent/guardian (18+). Ages 14+ may volunteer independently. Under 18 requires signed electronic parental consent.</li>
            <li><strong>Independence:</strong> Able to work independently or bring a registered, trained assisting individual.</li>
            <li><strong>Attention to Detail:</strong> Follow written checklists, accurately log tasks, report animal health/behavior concerns, and follow hygiene protocols.</li>
            <li><strong>Communication:</strong> Personal email address, internet access, and ideally a smartphone for the My Impact volunteer portal.</li>
          </ul>
        </div>

        <div class="card">
          <span class="kicker kicker--warm">Volunteer FAQs</span>
          <h2>Quick Answers</h2>
          <div class="faq-list" style="margin-top:14px;">
            <details class="faq-item" open>
              <summary>How will I hear back after applying?</summary>
              <div class="faq-answer">The Volunteer Coordinator reviews your registration and contacts you via email. Please check your spam or junk folder if you do not see a response.</div>
            </details>
            <details class="faq-item">
              <summary>I'm younger than 12. How can I help?</summary>
              <div class="faq-answer">Kids under 12 can make toys or blankets for shelter cats, collect wish list donations, organize a fundraiser, or share adoptable cats on social media.</div>
            </details>
          </div>
        </div>
      </div>
    </div>
  </section>
`;

// ============================================================
// 5. DONATE PAGE (donate.html)
// ============================================================
const donateBody = `
  <section class="page-hero page-hero--photo">
    <img class="page-hero-bg" src="assets/media/hero-calico.webp" alt="Healthy calico cat relaxing indoors" width="1400" height="800" fetchpriority="high" decoding="async" />
    <div class="container">
      <span class="kicker kicker--dark">501(c)(3) Nonprofit · EIN 82-0445263</span>
      <h1>Support Simply Cats</h1>
      <p>Simply Cats receives no government funding. Every meal, vaccination, microchip, and spay/neuter surgery is funded by generous community donors.</p>
      <div class="hero-actions">
        <a class="btn btn--primary" href="${LINKS.donateOneTime}" target="_blank" rel="noopener noreferrer">Make a One-Time Donation</a>
        <a class="btn btn--teal" href="${LINKS.donateMonthly}" target="_blank" rel="noopener noreferrer">Become a Monthly Rescue Partner</a>
        <a class="btn btn--outline-light" href="${LINKS.donatePaypal}" target="_blank" rel="noopener noreferrer">Donate with PayPal</a>
      </div>
      <a class="page-hero-phone" href="tel:12083437177">${PHONE_SVG} (208) 343-7177 &middot; 2833 S. Victory View Way, Boise</a>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section-head">
        <span class="kicker">Direct Impact</span>
        <div class="donate-inline-card" data-donate-widget>
        <p style="font-weight:700;color:#001E35;margin:0 0 6px;">Quick Gift to Simply Cats</p>
        <p style="color:var(--muted);font-size:0.94rem;margin:0 0 12px;">Pick an amount to continue securely on Simply Cats’ official DonorPerfect page.</p>
        <div class="quick-amounts" role="group" aria-label="Choose donation amount">
          <button type="button" class="amt-btn" data-amt="25" aria-pressed="true">$25</button>
          <button type="button" class="amt-btn" data-amt="50" aria-pressed="false">$50</button>
          <button type="button" class="amt-btn" data-amt="100" aria-pressed="false">$100</button>
          <button type="button" class="amt-btn" data-amt="other" aria-pressed="false">Other</button>
        </div>
        <p data-amt-note aria-live="polite" style="font-size:0.94rem;color:#364756;margin:0 0 16px;">$25 provides vaccinations and a microchip.</p>
        <a class="btn btn--primary" style="width:100%;justify-content:center;" data-amt-cta href="${LINKS.donateOneTime}" target="_blank" rel="noopener noreferrer">Give $25 on DonorPerfect</a>
      </div>
      <h2>How Your Donation Helps</h2>
      </div>
      <div class="grid-3">
        <div class="card"><h3>$10 – $25</h3><p style="color:var(--muted);margin-top:8px;"><strong>$10</strong> helps feed a cat for a month.<br /><strong>$25</strong> provides vaccinations and a microchip.</p></div>
        <div class="card"><h3>$50 – $100</h3><p style="color:var(--muted);margin-top:8px;"><strong>$50</strong> supports a neuter procedure.<br /><strong>$100</strong> supports a spay procedure.</p></div>
        <div class="card"><h3>$200+</h3><p style="color:var(--muted);margin-top:8px;"><strong>$200</strong> helps care for an entire litter of kittens from intake to adoption.</p></div>
      </div>
    </div>
  </section>

  <section class="section section--alt">
    <div class="container">
      <div class="section-head">
        <span class="kicker kicker--warm">Sponsor a Cat or Medical Care</span>
        <h2>Sponsorship &amp; Monthly Rescue Partners</h2>
      </div>
      <div class="grid-2">
        <div class="card">
          <h3>Sponsor a Specific Cat</h3>
          <p style="color:var(--muted);font-size:0.94rem;margin:8px 0 14px;">Choose a cat to support directly. If they are adopted during your sponsorship, your gift automatically supports another cat in need. Includes a photo and short bio.</p>
          <ul class="clean-list">
            <li><span><strong>Silver Paw</strong> (6-month sponsorship)</span><span class="price-tag">$75</span></li>
            <li><span><strong>Gold Paw</strong> (1-year sponsorship)</span><span class="price-tag">$150</span></li>
          </ul>
          <div style="margin-top:18px;display:flex;flex-wrap:wrap;gap:10px;">
            <a class="btn btn--teal btn--sm" href="${LINKS.silverPaw}" target="_blank" rel="noopener noreferrer">Silver Paw ($75)</a>
            <a class="btn btn--outline btn--sm" href="${LINKS.goldPaw}" target="_blank" rel="noopener noreferrer">Gold Paw ($150)</a>
          </div>
        </div>

        <div class="card">
          <h3>Sponsor Medical &amp; Dental Care</h3>
          <p style="color:var(--muted);font-size:0.94rem;margin:8px 0 14px;">Angel gifts fund surgeries, dental procedures, medications, and recovery for cats with extra medical needs.</p>
          <ul class="clean-list">
            <li><span><strong>Guardian Angel</strong> (Quarterly medical care)</span><span class="price-tag">$75 / qtr</span></li>
            <li><span><strong>Archangel</strong> (Advanced medical &amp; dental)</span><span class="price-tag">$150 / qtr</span></li>
            <li><span><strong>Rescue Partner</strong> (Monthly ongoing care)</span><span class="price-tag">Your choice</span></li>
          </ul>
          <div style="margin-top:18px;display:flex;flex-wrap:wrap;gap:10px;">
            <a class="btn btn--primary btn--sm" href="${LINKS.angelSponsor}" target="_blank" rel="noopener noreferrer">Become an Angel</a>
            <a class="btn btn--outline btn--sm" href="${LINKS.donateMonthly}" target="_blank" rel="noopener noreferrer">Monthly Rescue Partner</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section id="wishlists" class="section">
    <div class="container">
      <div class="section-head">
        <span class="kicker">Shop &amp; Drop Off Supplies</span>
        <h2>Wish Lists &amp; In-Kind Donations</h2>
        <p>Ship most-needed supplies directly to Simply Cats or drop off clean, new/like-new items in the donation bin at the front of our Boise shelter (bring Tue–Sat 12–5 PM and call upon arrival for a tax receipt).</p>
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:12px;margin-bottom:28px;">
        <a class="btn btn--primary" href="${LINKS.amazonWish}" target="_blank" rel="noopener noreferrer">Shop Amazon Wish List</a>
        <a class="btn btn--teal" href="${LINKS.chewyWish}" target="_blank" rel="noopener noreferrer">Shop Chewy Wish List</a>
        <a class="btn btn--outline" href="${LINKS.walmartWish}" target="_blank" rel="noopener noreferrer">Shop Walmart Wish List</a>
      </div>

      <div class="grid-2">
        <div class="card card--tint">
          <h3>Items We Can Accept (New or Like-New &amp; Clean)</h3>
          <ul class="bullet-list">
            <li>Dry or wet cat food (open bags accepted) &amp; cat treats</li>
            <li>Cat litter, cat beds, small blankets, cat trees &amp; scratching posts</li>
            <li>Cat toys &amp; nonporous cat food dishes</li>
            <li>Kennels, crates, carriers &amp; humane cat traps</li>
            <li>Ziploc bags (all sizes), puppy pads, unexpired feline medications &amp; medical supplies</li>
          </ul>
        </div>
        <div class="card card--warm">
          <h3>Items We Are Unable to Accept</h3>
          <ul class="bullet-list">
            <li>Used litter boxes &amp; litter box liners</li>
            <li>Plastic cat food dishes</li>
            <li>Large blankets, beds, or pillows</li>
            <li>Expired feline medications</li>
          </ul>
          <p style="font-size:0.9rem;color:var(--muted);margin-top:16px;">
            <strong>Legacy Giving:</strong> You can also support Simply Cats for generations to come by naming Simply Cats Adoption Center (EIN 82-0445263) in your will, trust, or beneficiary designations.
          </p>
        </div>
      </div>
    </div>
  </section>
`;

// ============================================================
// 6. RESOURCES PAGE (resources.html)
// ============================================================
const resourcesBody = `
  <section class="page-hero page-hero--photo">
    <img class="page-hero-bg" src="assets/media/tour-sunroom.webp" alt="Tabby cat lounging in a warm indoor sunbeam" width="1400" height="800" fetchpriority="high" decoding="async" />
    <div class="container">
      <span class="kicker kicker--dark">Boise Community Cat Support</span>
      <h1>Resources for Cat Owners &amp; Community Cats</h1>
      <p>Low-cost spay/neuter vouchers, humane Trap-Neuter-Return (TNR) guidance, rehoming support, and lost-and-found help for Boise-area residents.</p>
      <a class="page-hero-phone" href="tel:12083437177">${PHONE_SVG} (208) 343-7177 &middot; 2833 S. Victory View Way, Boise</a>
    </div>
  </section>

  <section id="spay-neuter" class="section">
    <div class="container">
      <div class="grid-2">
        <div class="card card--tint">
          <span class="kicker" style="background:#FFFFFF;">In Partnership with Knight Veterinary Clinic</span>
          <h2>Low-Cost Spay &amp; Neuter Vouchers</h2>
          <p style="color:var(--muted);margin-top:10px;">
            Simply Cats offers low-cost spay and neuter vouchers for owned cats in partnership with Knight Veterinary Clinic.
          </p>
          <ul class="clean-list">
            <li><span>Feline Spay Voucher</span><span class="price-tag">$65</span></li>
            <li><span>Feline Neuter Voucher</span><span class="price-tag">$40</span></li>
          </ul>
          <p style="color:var(--muted);font-size:0.92rem;margin-top:14px;">
            Vouchers purchased online are mailed the next business day (2–3 days delivery), or purchase in person Tuesday–Saturday, 12:00 PM – 5:00 PM.
          </p>
          <div style="margin-top:18px;">
            <a class="btn btn--teal btn--sm" href="${LINKS.spayNeuterOfficial}" target="_blank" rel="noopener noreferrer">Purchase Voucher on Simply Cats &rarr;</a>
          </div>
        </div>

        <div id="rehome" class="card">
          <span class="kicker kicker--warm">By Appointment Only</span>
          <h2>Surrender or Rehome a Cat</h2>
          <p style="color:var(--muted);margin-top:10px;">
            Surrenders are scheduled by appointment only (Monday–Friday, 9 AM–5 PM) after an intake application is submitted and approved.
          </p>
          <ul class="bullet-list">
            <li>If the cat isn't yours, check for an owner first to reunite lost pets.</li>
            <li>Cats adopted from Simply Cats follow our Return process.</li>
            <li>Due to capacity, our Foster Program intake is temporarily limited to pregnant cats or kittens 6 weeks or younger (with or without a nursing mom).</li>
          </ul>
          <div style="margin-top:18px;">
            <a class="btn btn--outline btn--sm" href="${LINKS.rehomeOfficial}" target="_blank" rel="noopener noreferrer">View Surrender Requirements &rarr;</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section section--alt">
    <div class="container">
      <div class="grid-3">
        <div class="card">
          <h3>Community Cats &amp; TNR</h3>
          <p style="color:var(--muted);font-size:0.93rem;margin:10px 0 18px;">
            Learn the difference between socialized stray cats and outdoor feral cats, plus humane Trap-Neuter-Return resources and trap loans.
          </p>
          <a class="btn btn--outline btn--sm" href="${LINKS.tnrOfficial}" target="_blank" rel="noopener noreferrer">TNR Resources &rarr;</a>
        </div>

        <div class="card">
          <h3>Crisis Care Program</h3>
          <p style="color:var(--muted);font-size:0.93rem;margin:10px 0 12px;">
            Short-term foster care for owned cats while families navigate a temporary crisis, keeping families together.
          </p>
          <p style="font-size:0.86rem;font-weight:700;color:var(--accent-ink);margin-bottom:14px;">
            Status: Applications temporarily closed at capacity. Check back as space opens.
          </p>
          <a class="btn btn--outline btn--sm" href="${LINKS.crisisCareOfficial}" target="_blank" rel="noopener noreferrer">Check Crisis Care Status &rarr;</a>
        </div>

        <div class="card">
          <h3>Lost &amp; Found Cats</h3>
          <p style="color:var(--muted);font-size:0.93rem;margin:10px 0 18px;">
            Browse Simply Cats' Lost &amp; Found cat database listings and steps to reunite lost pets quickly in the Treasure Valley.
          </p>
          <a class="btn btn--outline btn--sm" href="${LINKS.lostFoundOfficial}" target="_blank" rel="noopener noreferrer">Lost &amp; Found Cats &rarr;</a>
        </div>
      </div>
    </div>
  </section>
`;

// ============================================================
// 7. ABOUT PAGE (about.html)
// ============================================================
const aboutBody = `
  <section class="page-hero page-hero--photo">
    <img class="page-hero-bg" src="assets/media/tour-lounge.webp" alt="Healthy tabby cat relaxing in a bright indoor room" width="1400" height="800" fetchpriority="high" decoding="async" />
    <div class="container">
      <span class="kicker kicker--dark">Boise, Idaho · 501(c)(3) Nonprofit</span>
      <h1>About Simply Cats Adoption Center</h1>
      <p>A cat-only, cageless, no-kill nonprofit dedicated to giving every cat the time, medical care, and thoughtful matchmaking they deserve.</p>
      <a class="page-hero-phone" href="tel:12083437177">${PHONE_SVG} (208) 343-7177 &middot; 2833 S. Victory View Way, Boise</a>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="grid-2">
        <div>
          <span class="kicker">Who We Are</span>
          <h2>13 Cageless Rooms, 365 Days a Year</h2>
          <p style="color:var(--muted);margin-top:14px;">
            Simply Cats houses more than 100 cats and kittens at a time in <strong>13 cageless adoption rooms with contained indoor–outdoor catio access</strong>, with hundreds more in foster care. Behind the scenes, dedicated quarantine, isolation, holding, and exam areas provide focused medical care for sick, vulnerable, or newly arrived cats.
          </p>
          <p style="color:var(--muted);margin-top:12px;">
            We receive <strong>no government funding</strong> and rely entirely on donations, grants, and community support. Through a small committed staff, more than 200 active in-shelter volunteers, and 150 foster families, we help more than 1,000 cats each year move from uncertainty to loving homes.
          </p>
          <div style="margin-top:22px;display:flex;flex-wrap:wrap;gap:10px;">
            <a class="btn btn--teal btn--sm" href="${LINKS.annualReportsOfficial}" target="_blank" rel="noopener noreferrer">View Annual Reports</a>
            <button type="button" class="btn btn--primary btn--sm" data-open-donate data-amount="50">Support Our Mission</button>
          </div>
        </div>
        <div>
          <img src="assets/media/banner-shelter.webp" alt="Inside Simply Cats' cageless adoption facility in Boise" width="960" height="442" style="border-radius:var(--radius);box-shadow:var(--shadow-md);width:100%;height:auto;" />
        </div>
      </div>
    </div>
  </section>

  <section class="section section--alt">
    <div class="container">
      <div class="grid-3">
        <div class="card">
          <span class="kicker">Our Mission</span>
          <h3>Saving Lives Through High-Standard Care</h3>
          <p style="color:var(--muted);margin-top:10px;">We save cats from suffering or euthanasia by practicing and promoting high standards of care and creating successful adoptions.</p>
        </div>
        <div class="card">
          <span class="kicker kicker--warm">Our Vision</span>
          <h3>A Leader in No-Kill Cat Rescue</h3>
          <p style="color:var(--muted);margin-top:10px;">We strive to continue our commitment as a recognized and respected leader of no-kill cat rescue and adoption.</p>
        </div>
        <div class="card">
          <span class="kicker">Our Values</span>
          <h3>Care, Innovation &amp; Bond</h3>
          <p style="color:var(--muted);margin-top:10px;">High-Quality Care, continuous Innovation in animal welfare, celebrating the Human–Animal Bond, and treating all People with respect.</p>
        </div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="grid-2">
        <div class="card">
          <h2>Location &amp; Contact</h2>
          <ul class="clean-list">
            <li><span>Address</span><span><a href="${LINKS.maps}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;font-weight:700;color:var(--primary-dark);">2833 S. Victory View Way, Boise, ID 83709</a></span></li>
            <li><span>Phone</span><span><a href="tel:12083437177" style="font-weight:800;color:var(--primary-dark);">(208) 343-7177</a></span></li>
            <li><span>Fax</span><span>(208) 376-3021</span></li>
            <li><span>Email</span><span><a href="mailto:info@simplycats.org" style="text-decoration:underline;font-weight:700;color:var(--primary-dark);">info@simplycats.org</a></span></li>
            <li><span>Tax ID (EIN)</span><span>82-0445263</span></li>
          </ul>
        </div>
        <div class="card card--tint">
          <h2>Facility Hours</h2>
          <ul class="clean-list">
            <li><span>Adoptions (by appointment)</span><span class="price-tag">Tue–Sat, 12–5 PM</span></li>
            <li><span>Retail Shop (no appt; call on arrival)</span><span class="price-tag">Tue–Sat, 12–5 PM</span></li>
            <li><span>Post-Adoption Vaccines (by appt)</span><span class="price-tag">Mon–Fri, 9 AM–5 PM</span></li>
            <li><span>Surrender / Intake (by appt)</span><span class="price-tag">Mon–Fri, 9 AM–5 PM</span></li>
          </ul>
        </div>
      </div>
    </div>
  </section>
`;

// ============================================================
// 8. 404 PAGE (404.html)
// ============================================================
const notFoundBody = `
  <section class="section" style="text-align:center;padding:96px 0;">
    <div class="container" style="max-width:36rem;">
      <div class="sc-404-art" aria-hidden="true"><img src="assets/brand/cat-full-navy.svg" alt="" width="71" height="210" /></div>
      <span class="kicker kicker--warm">Page Not Found</span>
      <h1>This Cat Wandered Off</h1>
      <p style="color:var(--muted);margin:14px 0 28px;">We couldn't find the page you were looking for. Head back home or browse Simply Cats' adoptable cats in Boise.</p>
      <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:12px;">
        <a class="btn btn--teal" href="index.html">Back to Home</a>
        <a class="btn btn--primary" href="adopt.html">How to Adopt</a>
      </div>
    </div>
  </section>
`;

const PAGES = [
  {
    file: "index.html",
    title: "Simply Cats | Cageless, No-Kill Cat Adoption in Boise",
    description: "Simply Cats Adoption Center is Boise's cageless, no-kill feline adoption center. Meet adoptable cats, learn how to adopt, foster, volunteer, or donate.",
    bodyHtml: indexBody,
    extraHead: '<link rel="preload" as="image" fetchpriority="high" href="assets/media/rooms-poster.webp" media="(min-width: 768px)" />\n  <link rel="preload" as="image" fetchpriority="high" href="assets/media/rooms-poster-mobile.webp" media="(max-width: 767px)" />\n  <link rel="preload" as="font" type="font/woff2" href="assets/fonts/fraunces-latin.woff2" crossorigin />\n  <link rel="stylesheet" href="css/home.css?v=20270101c" />',
  },
  {
    file: "adopt.html",
    title: "How to Adopt & Fees | Simply Cats Boise",
    description: "Learn how to adopt a cat from Simply Cats in Boise, Idaho: Meet Your Match survey, appointment process, adoption fees, and what is included.",
    bodyHtml: adoptBody,
  },
  {
    file: "foster.html",
    title: "Become a Foster Parent | Simply Cats Boise",
    description: "Join 150 foster families at Simply Cats in Boise. All food, supplies, and medical care are provided for foster cats and kittens.",
    bodyHtml: fosterBody,
  },
  {
    file: "volunteer.html",
    title: "Volunteer Opportunities | Simply Cats Boise",
    description: "Volunteer with Simply Cats in Boise, Idaho. Core weekly shifts, flexible Flex roles, and Virtual volunteer opportunities for ages 12+.",
    bodyHtml: volunteerBody,
  },
  {
    file: "donate.html",
    title: "Donate, Sponsor & Wish Lists | Simply Cats Boise",
    description: "Support Simply Cats Adoption Center (EIN 82-0445263) with a one-time or monthly gift, a cat sponsorship, or a wish list purchase.",
    bodyHtml: donateBody,
  },
  {
    file: "resources.html",
    title: "Low-Cost Spay/Neuter & Cat Help | Simply Cats Boise",
    description: "Low-cost spay and neuter vouchers, Trap-Neuter-Return (TNR), rehoming and surrender guidance, Crisis Care status, and lost-and-found cat resources in Boise.",
    bodyHtml: resourcesBody,
  },
  {
    file: "about.html",
    title: "About Simply Cats, Hours & Contact | Boise, Idaho",
    description: "Learn about Simply Cats Adoption Center's 13 cageless rooms with catios, mission, values, hours, and Boise contact details.",
    bodyHtml: aboutBody,
  },
  {
    file: "404.html",
    title: "Page Not Found | Simply Cats",
    description: "Page not found on the Simply Cats concept redesign preview.",
    bodyHtml: notFoundBody,
  },
];

const brandSprite = fs.readFileSync(path.join(OUT_DIR, "scripts/brand-sprite.html"), "utf8");
const brandArt = (kind, cls) => {
  const sizes = { cat: [44, 129], tail: [150, 32], icon: [28, 32] };
  const [w, h] = sizes[kind];
  return '<svg class="sc-art ' + cls + '" width="' + w + '" height="' + h + '" aria-hidden="true" focusable="false"><use href="#sc-' + kind + '"></use></svg>';
};

const SIG_SPOTS = ['adopt', 'foster', 'volunteer', 'give'];
const sigDivider = () =>
  '<div class="sg-divider" aria-hidden="true"><span class="sg-divider-line"></span>' +
  brandArt('tail', 'sg-divider-curl') + '<span class="sg-divider-line"></span></div>';

function signatureDecorate(html, file) {
  if (file === 'index.html') {
    html = html.replace('Adoption Center in Boise</h1>', 'Adoption Center in <span class="hero-key">Boise</span></h1>');
  }
  html = html.replace('<section class="page-hero">\n    <div class="container">',
    '<section class="page-hero sg-page-hero"><span class="sg-page-hero-cat" aria-hidden="true"></span>\n    <div class="container">');
  if (file === '404.html') {
    html = html.replace('<section class="section" style="text-align:center;padding:96px 0;">',
      '<section class="section sg-404" style="text-align:center;padding:96px 0;"><span class="sg-page-hero-cat sg-404-cat" aria-hidden="true"></span>');
  }
  if (file === 'index.html') {
    let n = 0;
    html = html.replace(/<span class="sc-card-icon" aria-hidden="true"><svg class="sc-art " width="28" height="32" aria-hidden="true" focusable="false"><use href="#sc-icon"><\/use><\/svg><\/span>/g,
      (m) => {
        if (n >= 4) return m;
        const spot = SIG_SPOTS[n++];
        return '<img class="sg-spot" src="assets/brand/spot-' + spot + '.svg" alt="" width="130" height="150" loading="lazy" decoding="async" aria-hidden="true" />';
      });
    let k = 0;
    html = html.replace(/<div class="path-card-img">/g, () => {
      k++;
      return '<div class="path-card-img">';
    });
  }
  let c = 0;
  html = html.replace(/<div class="cat-photo-wrap">/g, () => (++c % 3 === 1)
    ? '<div class="cat-photo-wrap sg-frame sg-frame-curl">'
    : '<div class="cat-photo-wrap">');
  html = html.replace(/(<section class="stats-band[\s\S]*?<\/section>)/, (m) => m + '\n  ' + sigDivider());
  html = html.replace('<section id="visit" class="section">', sigDivider() + '\n  <section id="visit" class="section">');
  if (file !== 'index.html' && file !== '404.html') {
    html = html.replace(/(<\/section>\s*)(<section (?:id="[^"]*" )?(?:sc-has-watermark )?class="section section--alt[^"]*")/, (m, a, b) => a + sigDivider() + '\n  ' + b);
  }
  html = html.replace(/(<footer class="site-footer[^"]*">)/, '$1<span class="sg-footer-cat" aria-hidden="true"></span>');
  return html;
}

// Labels that carry a fact become a plain line under their heading. The rest were decoration and go.
const KEEP_NOTES = ["Weekly Commitment", "No Minimum Hours", "Remote Support", "In Partnership with Knight Veterinary Clinic", "By Appointment Only", "By Appointment · Tue–Sat, 12–5 PM"];
function plain(html) {
  html = html.replace(/\s*<span class="kicker[^"]*"[^>]*>([^<]*)<\/span>(\s*)((?:<div class="sc-card-heading">[\s\S]*?<\/div>)|(?:<h([1-3])[^>]*>[\s\S]*?<\/h\4>))?/g,
    (m, text, gap, head = "") => gap + head + (KEEP_NOTES.includes(text) ? `<p class="fact">${text.charAt(0) + text.slice(1).toLowerCase().replace("knight veterinary clinic", "Knight Veterinary Clinic").replace("tue–sat", "Tue–Sat").replace("pm", "PM")}</p>` : ""));
  // Copy rules: no arrows glued to links, no dots joining facts, no long dashes.
  return html
    .replace(/ (?:&rarr;|→)/g, "")
    .replace(/ · /g, ", ")
    .replace(/(indoor|Human)–/g, "$1-")
    .replace(/\s*–\s*/g, " to ")
    .replace(/\s*—\s*/g, ", ")
    .replace(/font-size:0\.9\d*rem/g, "font-size:1rem")
    .replace(/font-size:0\.8\d*rem/g, "font-size:0.95rem");
}

function decorate(html, file) {
  // Work only on main content so the header and original logo remain unchanged.
  html = html.replace(/(<main id="main-content">)([\s\S]*?)(<\/main>)/, (_, start, main, end) => {
    main = main.replace(/(<div class="section-head"[^>]*>[\s\S]*?<h2[^>]*>[\s\S]*?<\/h2>)/g,
      m => m + brandArt("tail", "sc-heading-tail"));

    // Subpage headings also receive the same tail swash.
    main = main.replace(/(<section class="page-hero">[\s\S]*?<h1[^>]*>[\s\S]*?<\/h1>)/g,
      m => m + brandArt("tail", "sc-heading-tail sc-heading-tail--light"));

    // Give remaining content headings on subpages the same divider.
    if (file !== "index.html") {
      main = main.replace(/<h2[^>]*>[\s\S]*?<\/h2>/g, (m, offset, whole) => {
        const next = whole.slice(offset + m.length, offset + m.length + 100);
        if (next.startsWith('<svg class="sc-art sc-heading-tail')) return m;
        return m + brandArt("tail", "sc-heading-tail");
      });
    }

    main = main.replace(/<article class="path-card">([\s\S]*?<div class="path-card-body">\s*)<h3>([\s\S]*?)<\/h3>/g,
      (_, before, title) => '<article class="path-card">' + before +
        '<div class="sc-card-heading"><span class="sc-card-icon" aria-hidden="true">' +
        brandArt("icon", "") + '</span><h3>' + title + '</h3></div>');

    // Mark the first card heading on subpages consistently as action-card icons.
    if (file !== "index.html") {
      main = main.replace(/(<article class="card">\s*(?:<span[^>]*>[\s\S]*?<\/span>\s*)?)<h3>([\s\S]*?)<\/h3>/g,
        (_, before, title) => before + '<div class="sc-card-heading"><span class="sc-card-icon" aria-hidden="true">' +
          brandArt("icon", "") + '</span><h3>' + title + '</h3></div>');
      // Volunteer and other subpage cards without an article wrapper.
      main = main.replace(/(<div class="grid-3">)([\s\S]*?)(<\/section>)/,
        (all, open, content, close) => {
          if (!all.includes('<div class="card">')) return all;
          return open + content.replace(/(<div class="card">\s*(?:<span class="kicker[^"]*"[^>]*>[\s\S]*?<\/span>\s*)?)<h3>([\s\S]*?)<\/h3>/g,
            (__, before, title) => before + '<div class="sc-card-heading"><span class="sc-card-icon" aria-hidden="true">' +
              brandArt("icon", "") + '</span><h3>' + title + '</h3></div>') + close;
        });
    }

    main = main.replace(/<div class="cat-photo-wrap">([\s\S]*?)<\/div>/g,
      m => m.replace(/<\/div>$/, '<span class="sc-photo-mark" aria-hidden="true">' + brandArt("icon", "") + '</span></div>'));

    let count = 0;
    main = main.replace(/<section\b([^>]*)>/g, (tag, attrs) => {
      const cls = (attrs.match(/class="([^"]*)"/) || [])[1] || "";
      if (!/^section(?:\s|$)/.test(cls) || cls.includes("section--dark")) return tag;
      if (file === "404.html") return tag;
      const wanted = file === "index.html"
        ? /id="(?:help|adopt-process)"/.test(attrs)
        : count < 2;
      count++;
      if (!wanted) return tag;
      const side = count % 2 === 0 ? " sc-watermark--left" : "";
      return tag.replace(cls, cls + " sc-has-watermark") +
        brandArt("cat", "sc-watermark" + side);
    });
    return start + main + end;
  });

  html = html.replace("<body>", "<body>\n  " + brandSprite);
  html = html.replace('<footer class="site-footer">',
    '<footer class="site-footer sc-has-watermark">' + brandArt("cat", "sc-watermark sc-watermark--footer"));

  html = html.replace('<a href="adopt.html">Adopt</a>\n    <button type="button" class="sticky-donate"',
    '<a href="adopt.html">' + brandArt("icon", "sc-sticky-icon") + 'Adopt</a>\n    <button type="button" class="sticky-donate"');
  html = html.replace('<button type="button" class="sticky-donate" data-open-donate data-amount="25">Donate</button>',
    '<button type="button" class="sticky-donate" data-open-donate data-amount="25">' +
    brandArt("icon", "sc-sticky-icon") + 'Donate</button>');

  html = html.replace('<button type="button" id="donate-modal-close"',
    brandArt("cat", "sc-modal-cat") + '<button type="button" id="donate-modal-close"');
  html = signatureDecorate(html, file);
  return plain(html);
}

for (const p of PAGES) {
  const html = layout(p);
  fs.writeFileSync(path.join(OUT_DIR, p.file), html, "utf8");
  console.log("Generated", p.file, html.length, "bytes");
}

// Write robots.txt (keep Crawl allowed so Lighthouse SEO doesn't fail robots-txt; noindex meta controls indexing)
fs.writeFileSync(path.join(OUT_DIR, "robots.txt"), "User-agent: *\nAllow: /\n", "utf8");
console.log("Generated robots.txt");
