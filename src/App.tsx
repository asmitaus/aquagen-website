import { FormEvent, useEffect, useState } from "react";

const regions = [
  ["01", "North America", "Texas, Virginia & US Southwest", "Grid-constrained, water-restricted"],
  ["02", "Middle East", "UAE & GCC", "45°C+ high-ambient AI campuses"],
  ["03", "APAC", "Singapore & regional hubs", "Tropical PUE targets ≤1.3"],
];

const innovatorBenefits = [
  [
    "01",
    "Zero upfront cost",
    "Performance-aligned commercial origination. Preserve capital for engineering, R&D and manufacturing.",
  ],
  [
    "02",
    "Curated corridor alignment",
    "A selective, non-competing partner roster gives every mandate dedicated regional focus.",
  ],
  [
    "03",
    "Direct decision-maker access",
    "Warm introductions to owners, developers and MEP leads actively scoping projects.",
  ],
  [
    "04",
    "Instant multi-region footprint",
    "Commercial coverage across the USA, Middle East and APAC without new sales offices.",
  ],
];

const operatorBenefits = [
  [
    "Zero upfront sourcing cost",
    "Complimentary access to a curated global pipeline of vetted thermal, energy and facility-intelligence innovators.",
  ],
  [
    "Bypass legacy OEM backlogs",
    "Fast-deploying specialist technologies unlock stranded capacity without waiting 50–100+ weeks.",
  ],
  [
    "Pre-vetted for your site",
    "Solutions screened for brownfield compatibility, water caps and bankable PUE, WUE and CapEx returns.",
  ],
];

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path
        d={diagonal ? "M5 19 19 5M8 5h11v11" : "M5 12h14M14 7l5 5-5 5"}
        stroke="currentColor"
        strokeWidth="1.6"
      />
    </svg>
  );
}

function Logo({
  branded = false,
  headerAsset = false,
}: {
  branded?: boolean;
  headerAsset?: boolean;
}) {
  if (branded) {
    return (
      <a className="logo header-logo" href="#top" aria-label="Aquagen home">
        <img
          src={headerAsset ? "/assets/aquagen-header-logo.png" : "/assets/aquagen-logo.png"}
          alt="Aquagen"
        />
      </a>
    );
  }

  return (
    <a className="logo" href="#top" aria-label="Aquagen home">
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M16 2 29 25H3L16 2Z" fill="currentColor" />
        <path d="M16 9.5 21.8 20h-4.1L16 16.6 14.2 20h-4L16 9.5Z" fill="#fff" />
      </svg>
      <span>AQUAGEN</span>
    </a>
  );
}

export default function App() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setSearchOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const submitInquiry = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(
      `Aquagen inquiry — ${data.get("company") || data.get("name")}`,
    );
    const body = encodeURIComponent(
      `Name: ${data.get("name")}\nCompany: ${data.get("company")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`,
    );
    window.location.href = `mailto:aquagen.ventures@gmail.com?subject=${subject}&body=${body}`;
  };

  const navigateSearch = (event: FormEvent) => {
    event.preventDefault();
    const value = search.toLowerCase();
    const target = value.includes("operator")
      ? "operators"
      : value.includes("innovator") || value.includes("technology")
        ? "innovators"
        : value.includes("contact")
          ? "contact"
          : "about";
    document.getElementById(target)?.scrollIntoView({ behavior: "smooth" });
    setSearchOpen(false);
    setSearch("");
  };

  return (
    <div id="top">
      <header className="nav-shell">
        <nav className="nav">
          <Logo branded headerAsset />
          <div className={`nav-links ${menuOpen ? "open" : ""}`}>
            <a href="#about" onClick={() => setMenuOpen(false)}>
              About us
            </a>
            <a href="#innovators" onClick={() => setMenuOpen(false)}>
              For innovators
            </a>
            <a href="#operators" onClick={() => setMenuOpen(false)}>
              For operators
            </a>
          </div>
          <div className="nav-actions">
            <button className="icon-button" onClick={() => setSearchOpen(true)} aria-label="Search">
              <svg viewBox="0 0 24 24" fill="none">
                <circle cx="10.8" cy="10.8" r="6.8" />
                <path d="m16 16 4.2 4.2" />
              </svg>
            </button>
            <a className="button button-dark nav-contact" href="#contact">
              Contact us <Arrow diagonal />
            </a>
            <button
              className="menu-button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              <span />
              <span />
            </button>
          </div>
        </nav>
      </header>

      {searchOpen && (
        <div className="search-overlay" role="dialog" aria-modal="true" aria-label="Site search">
          <button
            className="search-close"
            onClick={() => setSearchOpen(false)}
            aria-label="Close search"
          >
            ×
          </button>
          <form onSubmit={navigateSearch}>
            <span>Search Aquagen</span>
            <div className="search-field">
              <input
                autoFocus
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Try “operators” or “regions”"
              />
              <button aria-label="Submit search">
                <Arrow />
              </button>
            </div>
            <small>About us · Innovators · Operators · Contact</small>
          </form>
        </div>
      )}

      <main>
        <section className="hero">
          <div className="hero-media">
            <img
              src="/assets/aquagen-data-center.png"
              alt="Sustainable next-generation data center campus at dusk"
            />
            <div className="media-tint" />
            <div className="hero-banner-content wrap">
              <div className="eyebrow">
                <i /> Global infrastructure advisory <span>NA · ME · APAC</span>
              </div>
              <div className="hero-copy">
                <h1>
                  Accelerating Sustainable
                  <br />
                  <em>Data Center</em> Deployment.
                </h1>
                <div className="hero-intro">
                  <p>
                    Bridging breakthrough infrastructure technologies with the operators building
                    the next generation of AI capacity.
                  </p>
                  <a href="#about">
                    Explore our mandate <Arrow />
                  </a>
                </div>
              </div>
              <div className="media-caption">
                <span>01 / Global mandate</span>
                <span>Thermal · Power · Intelligence</span>
              </div>
            </div>
          </div>
        </section>

        <section className="about section wrap" id="about">
          <div className="section-label">
            <span>01</span> About Aquagen
          </div>
          <div className="about-grid">
            <h2>
              Engineering meets
              <br />
              <em>market access.</em>
            </h2>
            <div className="about-copy">
              <p className="lead">
                High-density AI compute has outpaced legacy cooling and power architecture. The
                engineering exists. The commercial connection does not.
              </p>
              <p>
                Aquagen is a specialized global commercial origination and infrastructure advisory
                firm. We connect breakthrough thermal management, behind-the-meter power and
                predictive facility AI innovators with active data center operators and builders
                across the world’s highest-growth corridors.
              </p>
            </div>
          </div>
          <div className="pillars">
            <div>
              <span>01</span>
              <svg viewBox="0 0 30 30">
                <path d="M6 22c2-9 5-13 9-13s7 4 9 13M8 18h14" />
              </svg>
              <h3>
                Thermal
                <br />
                Management
              </h3>
              <p>Waterless, closed-loop and ultra-dense liquid cooling.</p>
            </div>
            <div>
              <span>02</span>
              <svg viewBox="0 0 30 30">
                <path d="m17 3-9 14h7l-2 10 9-14h-7l2-10Z" />
              </svg>
              <h3>
                Behind-the-meter
                <br />
                Power
              </h3>
              <p>Fast-deploying generation for grid-constrained sites.</p>
            </div>
            <div>
              <span>03</span>
              <svg viewBox="0 0 30 30">
                <path d="M5 21V10m7 11V5m7 16v-7m6 7V8M3 25h24" />
              </svg>
              <h3>
                Predictive
                <br />
                Facility AI
              </h3>
              <p>Intelligence that optimizes PUE, WUE and reliability.</p>
            </div>
          </div>
        </section>

        <section className="divide section" id="divide">
          <div className="wrap">
            <div className="section-label light">
              <span>02</span> The commercial divide
            </div>
            <div className="divide-heading">
              <h2>
                Real constraints.
                <br />
                <em>Disconnected solutions.</em>
              </h2>
              <p>
                We close the distance between facilities under pressure and engineering teams ready
                to deploy.
              </p>
            </div>
            <div className="constraint-grid">
              <article className="constraint-card operator-card">
                <div className="card-top">
                  <span>Operator constraints</span>
                  <b>Demand side</b>
                </div>
                <div className="constraint-number">
                  40<sup>kW</sup>
                </div>
                <p>Legacy air-cooling ceiling while next-generation AI racks demand 80–130+ kW.</p>
                <ul>
                  <li>Stranded substation power</li>
                  <li>Water moratoriums</li>
                  <li>Multi-year grid queues</li>
                  <li>50–100+ week OEM backlogs</li>
                </ul>
              </article>
              <article className="constraint-card innovator-card">
                <div className="card-top">
                  <span>Innovator constraints</span>
                  <b>Supply side</b>
                </div>
                <div className="constraint-number">
                  18<sup>mo</sup>
                </div>
                <p>
                  Typical enterprise sales cycle before a breakthrough solution reaches a live
                  facility.
                </p>
                <ul>
                  <li>Cold procurement walls</li>
                  <li>No decision-maker access</li>
                  <li>Costly overseas expansion</li>
                  <li>Complex technical qualification</li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section className="innovators section wrap" id="innovators">
          <div className="section-label">
            <span>03</span> For technology innovators
          </div>
          <div className="innovator-head">
            <h2>
              Enter markets.
              <br />
              <em>Not overheads.</em>
            </h2>
            <div>
              <p>
                A performance-aligned commercial partner built for engineering teams that are ready
                to scale.
              </p>
              <a className="text-link" href="#contact">
                Discuss your technology <Arrow />
              </a>
            </div>
          </div>
          <div className="benefit-list">
            {innovatorBenefits.map(([number, title, copy]) => (
              <article key={number}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
                <Arrow diagonal />
              </article>
            ))}
          </div>
          <div className="qualification">
            <div>
              <span>Technical + financial pre-qualification</span>
              <h3>We translate engineering into investment language.</h3>
            </div>
            <p>
              Site-level PUE, WUE and CapEx/OpEx payback narratives—built before the first technical
              call takes place.
            </p>
          </div>
        </section>

        <section className="operators section" id="operators">
          <div className="operator-split">
            <div className="operator-image">
              <img
                src="/assets/aquagen-data-center.png"
                alt="Sustainable next-generation data center campus"
              />
              <div className="image-note">
                <b>Built for real sites</b>
                <span>Brownfield · Greenfield · High ambient</span>
              </div>
            </div>
            <div className="operator-content">
              <div className="section-label light">
                <span>04</span> For data center operators
              </div>
              <h2>
                Source smarter.
                <br />
                <em>Deploy sooner.</em>
              </h2>
              <p className="operator-lead">
                Access deployment-ready infrastructure solutions matched to your specific site
                constraints—with no sourcing retainer.
              </p>
              <div className="operator-benefits">
                {operatorBenefits.map(([title, copy], index) => (
                  <article key={title}>
                    <span>0{index + 1}</span>
                    <div>
                      <h3>{title}</h3>
                      <p>{copy}</p>
                    </div>
                  </article>
                ))}
              </div>
              <a className="button button-lime" href="#contact">
                Brief us on your site <Arrow diagonal />
              </a>
            </div>
          </div>
        </section>

        <section className="regions section wrap">
          <div className="section-label">
            <span>05</span> Global corridors
          </div>
          <div className="regions-head">
            <h2>
              One mandate.
              <br />
              <em>Three markets.</em>
            </h2>
            <p>
              Local commercial coverage in the regions where infrastructure constraints—and
              opportunity—are most acute.
            </p>
          </div>
          <div className="region-list">
            {regions.map(([number, name, places, context]) => (
              <article key={number}>
                <span>{number}</span>
                <h3>{name}</h3>
                <div>
                  <b>{places}</b>
                  <p>{context}</p>
                </div>
                <Arrow diagonal />
              </article>
            ))}
          </div>
        </section>

        <section className="contact section" id="contact">
          <div className="contact-card wrap">
            <div className="contact-intro">
              <div className="section-label light">
                <span>06</span> Strategic briefing
              </div>
              <h2>
                Let’s unlock
                <br />
                <em>what’s next.</em>
              </h2>
              <p>
                Whether you are engineering the solution or operating the site, start with a focused
                conversation.
              </p>
              <div className="contact-details">
                <a href="mailto:aquagen.ventures@gmail.com">
                  <small>Email</small>aquagen.ventures@gmail.com
                </a>
                <a
                  href="https://linkedin.com/company/aquagenventures"
                  target="_blank"
                  rel="noreferrer"
                >
                  <small>LinkedIn</small>linkedin.com/company/aquagenventures
                </a>
                <a href="tel:+919321666170">
                  <small>Contact</small>+91 93216 66170
                </a>
                <div>
                  <small>Office headquarters</small>Shimpoli, Borivali (West)
                  <br />
                  Mumbai–92, Maharashtra, India
                </div>
              </div>
            </div>
            <form className="inquiry-form" onSubmit={submitInquiry}>
              <div className="form-head">
                <span>Start an inquiry</span>
                <b>Typically replies in 1–2 business days</b>
              </div>
              <label>
                Your name
                <input name="name" required placeholder="Full name" />
              </label>
              <label>
                Work email
                <input name="email" type="email" required placeholder="you@company.com" />
              </label>
              <label>
                Company
                <input name="company" required placeholder="Organization" />
              </label>
              <label>
                How can we help?
                <textarea
                  name="message"
                  required
                  placeholder="Tell us about your technology, site or mandate…"
                  rows={4}
                />
              </label>
              <button className="button button-lime" type="submit">
                Send inquiry <Arrow />
              </button>
              <small>
                Submitting opens your email client with the inquiry addressed directly to Aquagen.
              </small>
            </form>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap footer-grid">
          <Logo branded />
          <p>
            Accelerating sustainable
            <br />
            data center deployment.
          </p>
          <div>
            <a href="#about">About</a>
            <a href="#innovators">Innovators</a>
            <a href="#operators">Operators</a>
          </div>
          <div>
            <a href="mailto:aquagen.ventures@gmail.com">Email</a>
            <a href="https://linkedin.com/company/aquagenventures" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href="#top">Back to top ↑</a>
          </div>
        </div>
        <div className="wrap copyright">
          <span>© 2025 Aquagen Ventures</span>
          <span>Global commercial origination & infrastructure advisory</span>
        </div>
      </footer>
    </div>
  );
}
