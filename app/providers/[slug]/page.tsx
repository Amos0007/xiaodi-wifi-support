import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getProvider } from "@/lib/provider-data";

export default async function ProviderDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const provider = getProvider(slug);

  if (!provider) return notFound();

  const homeSections = provider.sections.filter((s) => s.audience === "home");
  const businessSections = provider.sections.filter((s) => s.audience === "business");

  return (
    <main className="ins-page">
      <header className="ins-header">
        <div className="ins-container ins-nav">
          <Link href="/" className="ins-brand">
            <div className="ins-brand-icon">XD</div>
            <div>
              <h1>XiaoDi WiFi-Support</h1>
              <p>WiFi Fibre Application Platform</p>
            </div>
          </Link>

          <div className="ins-menu">
            <Link href="/">Home</Link>
            <Link href="/providers">Providers</Link>
            <a href="https://wa.me/60179476933" target="_blank">
              WhatsApp
            </a>
          </div>
        </div>
      </header>

      <section className={`ins-detail-hero detail-${provider.theme}`}>
  <div className="ins-container ins-detail-hero-grid">
    <div className="ins-detail-copy">
      <div className="provider-hero-logo-wrap">
        {provider.logo && (
          <Image
            src={provider.logo}
            alt={provider.name}
            width={120}
            height={80}
            className="provider-hero-logo"
          />
        )}
      </div>

      <span>{provider.name}</span>
      <h1>{provider.name} Packages</h1>
      <p>{provider.intro}</p>

      <div className="ins-detail-tabs">
        {homeSections.length > 0 && <a href="#home">住家配套</a>}
        {businessSections.length > 0 && <a href="#business">商业配套</a>}
        <a
          href={`https://wa.me/60179476933?text=${encodeURIComponent(
            `Hi, I want to ask about ${provider.name} packages`
          )}`}
          target="_blank"
        >
          WhatsApp 查询
        </a>
      </div>
    </div>

    <div className="wifi-animation-card">
      <div className="wifi-router">
        <div className="wifi-dot"></div>
        <div className="wifi-wave wave-one"></div>
        <div className="wifi-wave wave-two"></div>
        <div className="wifi-wave wave-three"></div>
      </div>

      <h3>Fast Coverage Check</h3>
      <p>Send your address and we help check available packages.</p>
    </div>
  </div>
</section>

      <section className="ins-plan-area">
        <div className="ins-container">
          {homeSections.length > 0 && (
            <div id="home" className="ins-category-block">
              <div className="ins-category-title">
                <h2>住家配套</h2>
                <p>适合家庭、学生、娱乐、Netflix、Gaming 和日常上网使用。</p>
              </div>

              {homeSections.map((section) => (
                <div className="ins-package-box" key={section.id}>
                  <div className="ins-package-head">
                    <div>
                      <span>{section.badge || "Home Package"}</span>
                      <h3>{section.title}</h3>
                      <p>{section.summary}</p>
                    </div>

                    <a
                      href={`https://wa.me/60179476933?text=${encodeURIComponent(
                        `Hi, I want to ask about ${provider.name} - ${section.title}`
                      )}`}
                      target="_blank"
                    >
                      我要这个配套
                    </a>
                  </div>

                  <div className="ins-package-content">
			<div className="ins-package-media">
  			<div className="ins-package-image">
    			<Image
      				src={section.image}
      				alt={section.title}
      				width={1200}
      				height={900}
   		 	/>
  			</div>

  		{section.gallery && section.gallery.length > 1 && (
    		<div className="ins-photo-gallery">
      		{section.gallery.map((photo) => (
       		 <div className="ins-gallery-item" key={photo}>
          <Image
            src={photo}
            alt={section.title}
            width={500}
            height={380}
          />
        </div>
      ))}
    </div>
  )}
</div>

                    <div className="ins-list-plans">
                      {section.plans.map((plan) => (
                        <div className="ins-list-plan" key={plan.name}>
                          <div className="ins-list-plan-top">
                            <div>
                              <h4>{plan.name}</h4>
                              {plan.label && <em>{plan.label}</em>}
                              {plan.highlight && <b>{plan.highlight}</b>}
                            </div>

                            <div className="ins-list-price">
                              <strong>{plan.price}</strong>
                              {plan.subprice && <small>{plan.subprice}</small>}
                            </div>
                          </div>

                          <ul>
                            {plan.features.map((feature) => (
                              <li key={feature}>{feature}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {businessSections.length > 0 && (
            <div id="business" className="ins-category-block">
              <div className="ins-category-title">
                <h2>商业配套</h2>
                <p>适合公司、办公室、店铺、Work From Home 和 Business 用途。</p>
              </div>

              {businessSections.map((section) => (
                <div className="ins-package-box" key={section.id}>
                  <div className="ins-package-head">
                    <div>
                      <span className="business">{section.badge || "Business Package"}</span>
                      <h3>{section.title}</h3>
                      <p>{section.summary}</p>
                    </div>

                    <a
                      href={`https://wa.me/60179476933?text=${encodeURIComponent(
                        `Hi, I want to ask about ${provider.name} - ${section.title}`
                      )}`}
                      target="_blank"
                    >
                      我要这个配套
                    </a>
                  </div>

                  <div className="ins-package-content">
                    <div className="ins-package-image">
                      <Image
                        src={section.image}
                        alt={section.title}
                        width={1200}
                        height={900}
                      />
                    </div>

                    <div className="ins-list-plans">
                      {section.plans.map((plan) => (
                        <div className="ins-list-plan" key={plan.name}>
                          <div className="ins-list-plan-top">
                            <div>
                              <h4>{plan.name}</h4>
                              {plan.label && <em>{plan.label}</em>}
                              {plan.highlight && <b>{plan.highlight}</b>}
                            </div>

                            <div className="ins-list-price">
                              <strong>{plan.price}</strong>
                              {plan.subprice && <small>{plan.subprice}</small>}
                            </div>
                          </div>

                          <ul>
                            {plan.features.map((feature) => (
                              <li key={feature}>{feature}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}