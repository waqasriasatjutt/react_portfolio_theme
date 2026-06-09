export const meta = {
  name: "Way4 Services Grid",
  slug: "w4-services",
  category: "Way4Tech",
  sequence: 40,
  description: "Services grid: eyebrow + heading + lede + 6-9 service cards with icon, category chip, tagline.",
};

export default function Way4Services({
  eyebrow = "Services",
  heading = "Every Odoo service you need — under one roof.",
  lede = "From discovery to SaaS hosting, ZATCA e-invoicing to OWL custom modules. 15 productized services, 9+ years of practice.",
  cta_label = "All 15 services →",
  cta_href = "/services",
  bg = "alt",
  items_json = JSON.stringify([
    { icon: "🚀", category: "Delivery",     title: "Odoo Implementation",      tagline: "End-to-end Odoo implementation — discovery, blueprint, data migration, go-live, hypercare.", slug: "odoo-implementation" },
    { icon: "🧩", category: "Development",  title: "Custom Module Development", tagline: "OWL/Python custom modules, exactly tailored to your workflow — built right the first time.", slug: "custom-module-development" },
    { icon: "🔄", category: "Migration",    title: "Odoo Version Upgrade",     tagline: "Migrate Odoo 14/15/16/17 → 19 (or any combo) with data, custom code, and reports preserved.", slug: "odoo-version-upgrade" },
    { icon: "🛡️", category: "Support",     title: "Support & Maintenance",    tagline: "24/7 Odoo support, performance tuning, security patches, version updates.", slug: "support-maintenance" },
    { icon: "🌐", category: "Hosting",      title: "Odoo SaaS Hosting",        tagline: "Multi-tenant SaaS hosting with our own SaaS Kit — Docker, auto SSL, auto backups.", slug: "saas-hosting" },
    { icon: "📊", category: "BI",          title: "Custom Dashboards & Reports", tagline: "Real-time KPI dashboards, custom QWeb reports, BI integrations.", slug: "dashboards-reports" },
    { icon: "🔌", category: "Integrations", title: "Third-Party Integrations",  tagline: "Shopify, Magento, eShop, Stripe, payment gateways, shipping carriers, custom APIs.", slug: "integrations" },
    { icon: "📑", category: "Compliance",   title: "ZATCA / e-Invoicing",      tagline: "Phase 1 & Phase 2 ZATCA, UAE Tax, FBR, GST, MTD-VAT — localization done right.", slug: "zatca-einvoicing" },
    { icon: "🏗️", category: "Strategy",    title: "Odoo Discovery & Blueprint", tagline: "Pre-implementation discovery, gap analysis, blueprint document — set up to succeed.", slug: "discovery-blueprint" },
  ]),
} = {}) {
  let items = [];
  try { items = JSON.parse(items_json); } catch (_) { items = []; }
  return (
    <section className={"section w4-services " + (bg === "alt" ? "alt" : "")}>
      <div className="container-site">
        <div className="w4-section-head">
          <div className="w4-section-head-text">
            <div className="eyebrow">{eyebrow}</div>
            <h2 className="h2 w4-section-h2">{heading}</h2>
            <p className="lede w4-section-lede">{lede}</p>
          </div>
          {cta_label ? <a href={cta_href} className="btn btn-secondary w4-section-cta">{cta_label}</a> : null}
        </div>
        <div className="grid-3 w4-services-grid">
          {items.map((s, i) => (
            <a key={i} href={"/services/" + s.slug} className="card w4-service-card">
              <div className="w4-service-head">
                <span className="w4-service-icon">{s.icon}</span>
                <span className="chip">{s.category}</span>
              </div>
              <h3 className="h3 w4-service-title">{s.title}</h3>
              <p className="w4-service-tagline">{s.tagline}</p>
              <span className="w4-service-link">Learn more →</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
