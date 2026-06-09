export const meta = {
  name: "Way4 Footer",
  slug: "w4-footer",
  category: "Way4Tech",
  sequence: 999,
  description: "Site footer: brand + 4 link columns + contact strip + copyright.",
};

export default function Way4Footer({
  brand_name = "Way4Tech",
  brand_tagline = "Odoo Gold Partner — Implementation, Customization, SaaS, Support across 18 countries.",
  email = "info@way4tech.com",
  phone = "+92 315 411 4748",
  whatsapp = "https://wa.me/923154114748",
  linkedin = "https://linkedin.com/in/waqasriasatjutt",
  github = "https://github.com/waqasriasatjutt",
  copyright_year = "2026",
  columns_json = JSON.stringify([
    { title: "Services", items: [
      { label: "Implementation",  href: "/services/odoo-implementation" },
      { label: "Custom modules",  href: "/services/custom-module-development" },
      { label: "Upgrade",          href: "/services/odoo-version-upgrade" },
      { label: "Support",          href: "/services/support-maintenance" },
      { label: "SaaS hosting",     href: "/services/saas-hosting" },
      { label: "All 15 services →", href: "/services" },
    ] },
    { title: "Modules", items: [
      { label: "Sales",         href: "/modules/sales" },
      { label: "CRM",           href: "/modules/crm" },
      { label: "Inventory",     href: "/modules/inventory" },
      { label: "Manufacturing", href: "/modules/manufacturing" },
      { label: "Accounting",    href: "/modules/accounting" },
      { label: "All 25 modules →", href: "/modules" },
    ] },
    { title: "Industries", items: [
      { label: "Healthcare",  href: "/solutions/healthcare" },
      { label: "Restaurants", href: "/solutions/restaurants" },
      { label: "Construction", href: "/solutions/construction" },
      { label: "Retail",      href: "/solutions/retail" },
      { label: "Logistics",   href: "/solutions/logistics" },
      { label: "All 20 industries →", href: "/solutions" },
    ] },
    { title: "Company", items: [
      { label: "About",         href: "/about" },
      { label: "Case studies",  href: "/case-studies" },
      { label: "Products",      href: "/products" },
      { label: "Pricing",       href: "/pricing" },
      { label: "Careers",       href: "/careers" },
      { label: "Contact",       href: "/contact" },
    ] },
  ]),
} = {}) {
  let columns = [];
  try { columns = JSON.parse(columns_json); } catch (_) { columns = []; }
  return (
    <footer className="w4-footer">
      <div className="container-site w4-footer-inner">
        <div className="w4-footer-top">
          <div className="w4-footer-brand">
            <div className="w4-footer-brand-row">
              <span className="w4-brand-mark">W4</span>
              <span className="w4-footer-brand-name">{brand_name}</span>
            </div>
            <p className="w4-footer-tagline">{brand_tagline}</p>
            <div className="w4-footer-social">
              {linkedin ? <a href={linkedin} target="_blank" rel="noopener" aria-label="LinkedIn">in</a> : null}
              {github ? <a href={github} target="_blank" rel="noopener" aria-label="GitHub">{"</>"}</a> : null}
            </div>
          </div>
          {columns.map((col, i) => (
            <div key={i} className="w4-footer-col">
              <h4 className="w4-footer-col-title">{col.title}</h4>
              <ul className="w4-footer-col-list">
                {(col.items || []).map((it, j) => (
                  <li key={j}><a href={it.href}>{it.label}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="w4-footer-bottom">
          <div className="w4-footer-contact">
            {email ? <a href={"mailto:" + email}>✉ {email}</a> : null}
            {phone ? <a href={"tel:" + phone.replace(/\s/g, "")}>📞 {phone}</a> : null}
            {whatsapp ? <a href={whatsapp} target="_blank" rel="noopener">📱 WhatsApp</a> : null}
          </div>
          <div className="w4-footer-copyright">© {copyright_year} {brand_name}. All rights reserved.</div>
        </div>
      </div>
    </footer>
  );
}
