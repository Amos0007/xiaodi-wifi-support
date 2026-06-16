import Link from "next/link";

const providers = [
  {
    name: "TM Unifi",
    slug: "unifi",
    logo: "unifi",
    desc: "Home fibre, business fibre, Netflix and TV/iPad add-on package.",
    color: "orange",
  },
  {
    name: "TIME Fibre",
    slug: "time",
    logo: "time",
    desc: "High speed home fibre with WiFi 7 and installation benefits.",
    color: "pink",
  },
  {
    name: "Maxis Fibre",
    slug: "maxis",
    logo: "maxis",
    desc: "Home fibre plans with Free 3 months promo and WiFi 6E router.",
    color: "green",
  },
  {
    name: "U Mobile",
    slug: "umobile",
    logo: "U",
    desc: "U Home 5G internet with SIM + 5G router or SIM only option.",
    color: "teal",
  },
  {
    name: "Freshtel",
    slug: "freshtel",
    logo: "Fresh",
    desc: "Affordable home broadband with contract and no-contract options.",
    color: "red",
  },
  {
    name: "CelcomDigi",
    slug: "celcomdigi",
    logo: "CD",
    desc: "Business fibre and business 5G WiFi for office users.",
    color: "blue",
  },
];

export default function HomePage() {
  return (
    <main className="home-clean">
      <header className="clean-nav">
        <div className="clean-container clean-nav-inner">
          <Link href="/" className="clean-brand">
            <div className="clean-brand-logo">XD</div>
            <div>
              <h1>XiaoDi WiFi-Support</h1>
              <p>WiFi Fibre Application Platform</p>
            </div>
          </Link>

          <nav className="clean-menu">
            <Link href="/">Home</Link>
            <Link href="/providers">Providers</Link>
            <a href="https://wa.me/60179476933" target="_blank">
              WhatsApp
            </a>
          </nav>
        </div>
      </header>

      <section className="clean-hero">
        <div className="clean-container clean-hero-grid">
          <div className="clean-hero-text">
            <span className="clean-badge">Malaysia Internet Packages</span>

            <h2>
              Find Your Best
              <br />
              WiFi Fibre Plan
            </h2>

            <p>
              Compare Unifi, TIME, Maxis, U Mobile, Freshtel and CelcomDigi
              packages. View real package photos and apply directly through
              WhatsApp.
            </p>

            <div className="clean-hero-actions">
              <Link href="/providers" className="clean-btn-main">
                View Packages
              </Link>

              <a
                href="https://wa.me/60179476933"
                target="_blank"
                className="clean-btn-light"
              >
                WhatsApp Now
              </a>
            </div>
          </div>

          <div className="clean-check-card">
            <h3>Quick Coverage Check</h3>
            <p>Send your address and we help you check available providers.</p>

            <div className="clean-check-list">
              <div>✅ Home Fibre</div>
              <div>✅ Business Internet</div>
              <div>✅ 5G Home WiFi</div>
              <div>✅ Manual Agent Support</div>
            </div>

            <a
              href="https://wa.me/60179476933?text=Hi, I want to check internet coverage"
              target="_blank"
            >
              Check Coverage
            </a>
          </div>
        </div>
      </section>

      <section className="clean-category-section">
        <div className="clean-container clean-category-grid">
          <Link href="/providers" className="clean-category-card">
            <div>🏠</div>
            <h3>Home Packages</h3>
            <p>For house, condo, family, streaming and gaming.</p>
          </Link>

          <Link href="/providers" className="clean-category-card">
            <div>🏢</div>
            <h3>Business Packages</h3>
            <p>For office, shop, company and work connectivity.</p>
          </Link>

          <Link href="/providers" className="clean-category-card">
            <div>📶</div>
            <h3>5G WiFi</h3>
            <p>For area without fibre or customers who prefer plug-and-play.</p>
          </Link>
        </div>
      </section>

      <section className="clean-provider-section">
        <div className="clean-container">
          <div className="clean-section-title">
            <span>Internet Service Providers</span>
            <h2>选择网络服务商</h2>
            <p>选择你要的服务商，然后进入 Home 或 Business 配套页面。</p>
          </div>

          <div className="clean-provider-grid">
            {providers.map((provider) => (
              <Link
                href={`/providers/${provider.slug}`}
                key={provider.slug}
                className="clean-provider-card"
              >
                <div className={`clean-provider-logo ${provider.color}`}>
                  {provider.logo}
                </div>

                <h3>{provider.name}</h3>
                <p>{provider.desc}</p>

                <span>查看详情 →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="clean-cta">
        <div className="clean-container clean-cta-box">
          <div>
            <h2>Not sure which package to choose?</h2>
            <p>WhatsApp us and we help you recommend the best plan.</p>
          </div>

          <a href="https://wa.me/60179476933" target="_blank">
            WhatsApp 017-947 6933
          </a>
        </div>
      </section>
    </main>
  );
}