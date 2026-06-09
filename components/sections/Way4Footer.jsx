export const meta = {
  name: "Way4 Footer (full)",
  slug: "w4-footer",
  category: "Way4Tech",
  sequence: 999,
  description: "Full site footer matching way4tech.com: 5-column main grid (brand + Services/Modules/Solutions/Countries), 5-category sub-row (Products/Integrations/Case Studies/Company/Resources), copyright bottom.",
};

export default function Way4Footer({
  brand_name = "Way4Tech",
  brand_tagline = "Odoo Gold Partner with 9+ years of delivery, 500+ deployments, 1000+ custom modules across 18 countries.",
  email = "info@way4tech.com",
  phone = "+92 315 411 4748",
  whatsapp = "https://wa.me/923154114748",
  linkedin = "https://linkedin.com/in/waqasriasatjutt",
  copyright_text = "Odoo Gold Partner. All rights reserved.",
  built_with = "Built with Next.js · Hosted on Cloudflare · Secured by SSL.",
  copyright_year = "2026",
  services_top_json = JSON.stringify([
    { slug: "odoo-implementation",   title: "Odoo Implementation" },
    { slug: "odoo-customization",    title: "Odoo Customization" },
    { slug: "odoo-support",          title: "Odoo Support" },
    { slug: "odoo-integration",      title: "Odoo Integration" },
    { slug: "odoo-migration",        title: "Odoo Migration" },
    { slug: "hire-odoo-developer",   title: "Hire Odoo Developer" },
    { slug: "saas-hosting",          title: "Odoo SaaS Hosting" },
    { slug: "zatca-einvoicing",      title: "ZATCA / e-Invoicing" },
  ]),
  modules_top_json = JSON.stringify([
    { slug: "sales",          title: "Sales" },
    { slug: "crm",            title: "CRM" },
    { slug: "accounting",     title: "Accounting" },
    { slug: "inventory",      title: "Inventory" },
    { slug: "manufacturing",  title: "Manufacturing" },
    { slug: "pos",            title: "Point of Sale" },
    { slug: "hr",             title: "HR" },
    { slug: "payroll",        title: "Payroll" },
  ]),
  solutions_top_json = JSON.stringify([
    { slug: "hospital-management", title: "Hospital Management" },
    { slug: "clinic-management",   title: "Clinic Management" },
    { slug: "pharmacy",             title: "Pharmacy" },
    { slug: "restaurant-fnb",      title: "Restaurants & F&B" },
    { slug: "hotel-hospitality",   title: "Hotel & Hospitality" },
    { slug: "construction",         title: "Construction" },
    { slug: "retail-stores",       title: "Retail Stores" },
    { slug: "school-management",   title: "School Management" },
  ]),
  countries_top_json = JSON.stringify([
    { slug: "saudi-arabia",   flag: "🇸🇦", title: "Saudi Arabia" },
    { slug: "uae",             flag: "🇦🇪", title: "UAE" },
    { slug: "qatar",           flag: "🇶🇦", title: "Qatar" },
    { slug: "pakistan",        flag: "🇵🇰", title: "Pakistan" },
    { slug: "india",            flag: "🇮🇳", title: "India" },
    { slug: "united-kingdom", flag: "🇬🇧", title: "United Kingdom" },
    { slug: "united-states",  flag: "🇺🇸", title: "United States" },
    { slug: "germany",         flag: "🇩🇪", title: "Germany" },
  ]),
  sub_categories_json = JSON.stringify([
    { title: "Products", items: [{ label: "WT Odoo modules →", href: "/products" }] },
    { title: "Integrations", items: [{ label: "20+ integrations →", href: "/integrations" }] },
    { title: "Case Studies", items: [{ label: "Client stories →", href: "/case-studies" }] },
    { title: "Company", items: [
      { label: "About us →", href: "/about" },
      { label: "Careers →", href: "/careers" },
    ]},
    { title: "Resources", items: [
      { label: "Guides & FAQ →", href: "/resources" },
      { label: "Blog →", href: "/blog" },
    ]},
  ]),
} = {}) {
  let services = [], modules = [], solutions = [], countries = [], subs = [];
  try { services = JSON.parse(services_top_json); } catch (_) {}
  try { modules = JSON.parse(modules_top_json); } catch (_) {}
  try { solutions = JSON.parse(solutions_top_json); } catch (_) {}
  try { countries = JSON.parse(countries_top_json); } catch (_) {}
  try { subs = JSON.parse(sub_categories_json); } catch (_) {}

  return (
    <footer className="w4-footer">
      <div className="container-site w4-footer-inner">
        <div className="w4-footer-main">
          <div className="w4-footer-brand-col">
            <div className="w4-footer-brand-row">
              <span className="w4-brand-mark">W4</span>
              <span className="w4-footer-brand-name">{brand_name}</span>
            </div>
            <p className="w4-footer-tagline">{brand_tagline}</p>
            <div className="w4-footer-contact-list">
              {email ? <a href={"mailto:" + email}>✉ {email}</a> : null}
              {whatsapp ? <a href={whatsapp} target="_blank" rel="noopener">💬 WhatsApp {phone}</a> : null}
              {linkedin ? <a href={linkedin} target="_blank" rel="noopener">in LinkedIn</a> : null}
            </div>
          </div>

          <div className="w4-footer-col">
            <div className="w4-footer-col-title">Services</div>
            <ul className="w4-footer-col-list">
              {services.map((s, i) => <li key={i}><a href={"/services/" + s.slug}>{s.title}</a></li>)}
              <li><a href="/services" className="w4-footer-col-all">All services →</a></li>
            </ul>
          </div>

          <div className="w4-footer-col">
            <div className="w4-footer-col-title">Modules</div>
            <ul className="w4-footer-col-list">
              {modules.map((m, i) => <li key={i}><a href={"/modules/" + m.slug}>{m.title}</a></li>)}
              <li><a href="/modules" className="w4-footer-col-all">All 25 modules →</a></li>
            </ul>
          </div>

          <div className="w4-footer-col">
            <div className="w4-footer-col-title">Solutions</div>
            <ul className="w4-footer-col-list">
              {solutions.map((s, i) => <li key={i}><a href={"/solutions/" + s.slug}>{s.title}</a></li>)}
              <li><a href="/solutions" className="w4-footer-col-all">All solutions →</a></li>
            </ul>
          </div>

          <div className="w4-footer-col">
            <div className="w4-footer-col-title">Countries</div>
            <ul className="w4-footer-col-list">
              {countries.map((c, i) => (
                <li key={i}><a href={"/countries/" + c.slug}>{c.flag} {c.title}</a></li>
              ))}
              <li><a href="/countries" className="w4-footer-col-all">All 18 countries →</a></li>
            </ul>
          </div>
        </div>

        <div className="w4-footer-sub">
          {subs.map((col, i) => (
            <div key={i}>
              <div className="w4-footer-col-title">{col.title}</div>
              {col.items.map((it, j) => (
                <a key={j} href={it.href} className="w4-footer-sub-link">{it.label}</a>
              ))}
            </div>
          ))}
        </div>

        <div className="w4-footer-bottom">
          <p>© {copyright_year} {brand_name}. {copyright_text}</p>
          <p>{built_with}</p>
        </div>
      </div>
    </footer>
  );
}
