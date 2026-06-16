import Link from "next/link";
import Image from "next/image";
import { providers } from "@/lib/provider-data";

export default function ProvidersPage() {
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

          <nav className="ins-menu">
            <Link href="/">Home</Link>
            <Link href="/providers">Providers</Link>
            <a href="https://wa.me/60179476933" target="_blank">
              WhatsApp
            </a>
          </nav>
        </div>
      </header>

      <section className="ins-provider-hero">
        <h1>网络服务商</h1>
        <p>
          选择马来西亚可靠的网络服务供应商，查看 Home 或 Business 宽频配套。
        </p>
      </section>

      <section className="ins-provider-section">
        <div className="ins-container ins-provider-grid">
          {providers.map((provider) => {
            const hasHome = provider.sections.some(
              (section) => section.audience === "home"
            );

            const hasBusiness = provider.sections.some(
              (section) => section.audience === "business"
            );

            return (
              <div className="ins-provider-card" key={provider.slug}>
                <div className="ins-provider-logo-img-box">
                  {provider.logo ? (
                    <Image
                      src={provider.logo}
                      alt={provider.name}
                      width={90}
                      height={90}
                      className="ins-provider-logo-img"
                    />
                  ) : (
                    <span>{provider.name.charAt(0)}</span>
                  )}
                </div>

                <h2>{provider.name}</h2>

                <div className="ins-agent-badge">支持人工代查</div>

                <p>{provider.short}</p>

                <div className="ins-card-tags">
                  {hasHome && <span>Home</span>}
                  {hasBusiness && <span>Business</span>}
                </div>

                <div className="ins-provider-actions">
                  <Link href={`/providers/${provider.slug}`}>查看详情 →</Link>

                  {hasHome && (
                    <Link href={`/providers/${provider.slug}#home`}>
                      Home 配套
                    </Link>
                  )}

                  {hasBusiness && (
                    <Link href={`/providers/${provider.slug}#business`}>
                      Business 配套
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}