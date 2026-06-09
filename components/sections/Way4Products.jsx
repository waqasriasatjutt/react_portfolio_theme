export const meta = {
  name: "Way4 Products",
  slug: "w4-products",
  category: "Way4Tech",
  sequence: 70,
  description: "Production-ready Odoo modules listed as product cards: category, title, tagline, link.",
};

export default function Way4Products({
  eyebrow = "Our Odoo modules",
  heading = "30+ production-ready Odoo add-ons.",
  lede = "Battle-tested modules: HRMS suite, SaaS Kit, dashboards, industry POS — all listed on the Odoo Apps Store.",
  cta_label = "All products →",
  cta_href = "/products",
  bg = "white",
  items_json = JSON.stringify([
    { category: "HR & Payroll",   title: "WT HRMS Core",     tagline: "Full community HR + Payroll suite for Odoo 19. Multi-country, audit-grade, multi-company.", slug: "wt-hrms-core" },
    { category: "SaaS",           title: "WT SaaS Odoo Kit", tagline: "Build your own Odoo SaaS: multi-stack control plane with tenants, backups, deploys.", slug: "wt-saas-odoo-kit" },
    { category: "Sales",          title: "WT Sale Dashboard", tagline: "Live KPI dashboards on sale.order — pipeline, margins, salesperson scorecards.", slug: "wt-sale-dashboard" },
    { category: "Industry POS",   title: "WT Salon Management", tagline: "Bookings, sessions, chairs, dashboard, reports, walk-ins.", slug: "wt-salon-management" },
    { category: "Industry POS",   title: "WT POS Saloon",    tagline: "POS screen tailored for salons: kanban, booking, walk-in, payment tracking.", slug: "wt-pos-saloon" },
    { category: "Logistics",      title: "Way4Tech Logistics", tagline: "Fleet, shipments, drivers, fuel, maintenance, route optimization for transport.", slug: "way4tech-logistics" },
  ]),
} = {}) {
  let items = [];
  try { items = JSON.parse(items_json); } catch (_) { items = []; }
  return (
    <section className={"section w4-products " + (bg === "alt" ? "alt" : "")}>
      <div className="container-site">
        <div className="w4-section-head">
          <div className="w4-section-head-text">
            <div className="eyebrow">{eyebrow}</div>
            <h2 className="h2 w4-section-h2">{heading}</h2>
            <p className="lede w4-section-lede">{lede}</p>
          </div>
          {cta_label ? <a href={cta_href} className="btn btn-secondary w4-section-cta">{cta_label}</a> : null}
        </div>
        <div className="grid-3 w4-products-grid">
          {items.map((p, i) => (
            <a key={i} href={"/products/" + p.slug} className="card w4-product-card">
              <div className="w4-product-cat">{p.category}</div>
              <h3 className="w4-product-title">{p.title}</h3>
              <p className="w4-product-tagline">{p.tagline}</p>
              <span className="w4-product-link">Details →</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
