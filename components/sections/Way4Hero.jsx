export const meta = {
  name: "Way4 Hero",
  slug: "w4-hero",
  category: "Way4Tech",
  sequence: 20,
  description: "Dark-purple homepage hero with stats grid and trust strip.",
};

export default function Way4Hero({
  eyebrow_dot = "Odoo Gold Partner · Serving 18 countries",
  heading_before = "The ",
  heading_emphasis = "Odoo ERP",
  heading_after = " your business deserves.",
  subheading = "We design, build, and run Odoo for ambitious companies. 9+ years of delivery, 500+ go-lives, 1000+ custom modules — from Riyadh to Berlin.",
  cta1_label = "Get a free consultation",
  cta1_href = "/contact",
  cta2_label = "Explore 25 Odoo modules",
  cta2_href = "/modules",
  stats_json = JSON.stringify([
    { value: "9+",     label: "Years in Odoo" },
    { value: "500+",   label: "Deployments" },
    { value: "1000+",  label: "Custom Modules" },
    { value: "18",     label: "Countries served" },
  ]),
  trust_label = "Trusted in:",
  trust_json = JSON.stringify([
    { flag: "🇸🇦", title: "Saudi Arabia", href: "/countries/saudi-arabia" },
    { flag: "🇦🇪", title: "UAE", href: "/countries/uae" },
    { flag: "🇶🇦", title: "Qatar", href: "/countries/qatar" },
    { flag: "🇵🇰", title: "Pakistan", href: "/countries/pakistan" },
    { flag: "🇮🇳", title: "India", href: "/countries/india" },
    { flag: "🇬🇧", title: "United Kingdom", href: "/countries/united-kingdom" },
    { flag: "🇺🇸", title: "United States", href: "/countries/united-states" },
    { flag: "🇩🇪", title: "Germany", href: "/countries/germany" },
  ]),
} = {}) {
  let stats = [], trust = [];
  try { stats = JSON.parse(stats_json); } catch (_) { stats = []; }
  try { trust = JSON.parse(trust_json); } catch (_) { trust = []; }
  return (
    <section className="w4-hero">
      <div className="w4-hero-bg"></div>
      <div className="w4-hero-pattern"></div>
      <div className="container-site w4-hero-inner">
        <div className="w4-hero-content">
          <div className="w4-eyebrow-pill">
            <span className="w4-eyebrow-dot"></span>
            {eyebrow_dot}
          </div>
          <h1 className="h1 w4-hero-h1">
            {heading_before}
            <span className="w4-hero-emphasis">{heading_emphasis}</span>
            {heading_after}
          </h1>
          <p className="lede w4-hero-sub">{subheading}</p>
          <div className="w4-hero-ctas">
            <a href={cta1_href} className="btn btn-light">{cta1_label}</a>
            <a href={cta2_href} className="btn btn-ghost">{cta2_label}</a>
          </div>
          <div className="w4-hero-stats">
            {stats.map((s, i) => (
              <div key={i} className="w4-stat">
                <div className="w4-stat-value">{s.value}</div>
                <div className="w4-stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="w4-hero-trust">
        <div className="container-site w4-hero-trust-inner">
          <span className="w4-hero-trust-label">{trust_label}</span>
          {trust.map((c, i) => (
            <a key={i} href={c.href} className="w4-hero-trust-link">
              <span>{c.flag}</span><span>{c.title}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
