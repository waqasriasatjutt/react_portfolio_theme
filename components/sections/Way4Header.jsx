export const meta = {
  name: "Way4 Header (mega menu)",
  slug: "w4-header",
  category: "Way4Tech",
  sequence: 10,
  description: "Sticky navigation header with 4 mega-menu dropdowns (Services, Modules, Solutions, Countries), flat links (Products/Pricing/Case Studies/Blog), WhatsApp + Get a Quote CTAs, and mobile hamburger.",
};

export default function Way4Header({
  brand_name = "Way4Tech",
  brand_tagline = "Odoo Gold Partner",
  cta_label = "Get a Quote",
  cta_href = "/contact",
  whatsapp_href = "https://wa.me/923154114748",
  // Mega-menu data (all editable JSON arrays in the builder)
  services_json = JSON.stringify({
    core: [
      { slug: "odoo-implementation", title: "Odoo Implementation", tagline: "End-to-end Odoo deployment", icon: "🚀" },
      { slug: "odoo-customization",  title: "Odoo Customization",  tagline: "Custom modules to match your workflow", icon: "⚙️" },
      { slug: "odoo-support",         title: "Odoo Support & Maintenance", tagline: "24/7 monitoring, bug fixes, tuning", icon: "🛟" },
      { slug: "odoo-integration",     title: "Odoo Integration",   tagline: "Connect Odoo with your stack", icon: "🔗" },
      { slug: "odoo-migration",       title: "Odoo Migration & Upgrade", tagline: "Safe Odoo version upgrades", icon: "🔄" },
      { slug: "odoo-consultancy",     title: "Odoo Consultancy",   tagline: "Architecture, licensing, strategy", icon: "💡" },
    ],
    specialized: [
      { slug: "hire-odoo-developer",  title: "Hire Odoo Developer", tagline: "Dedicated developers by week/month", icon: "👨‍💻" },
      { slug: "odoo-training",        title: "Odoo Training",       tagline: "User, admin, developer bootcamps", icon: "🎓" },
      { slug: "zatca-einvoicing",     title: "ZATCA / e-Invoicing", tagline: "Phase 1 & 2 compliance", icon: "📑" },
      { slug: "saas-hosting",         title: "Odoo SaaS Hosting",   tagline: "Multi-tenant Docker hosting", icon: "🌐" },
      { slug: "discovery-blueprint",  title: "Discovery & Blueprint", tagline: "Pre-implementation gap analysis", icon: "🏗️" },
      { slug: "dashboards-reports",   title: "Dashboards & Reports", tagline: "Real-time KPI dashboards", icon: "📊" },
    ],
  }),
  modules_json = JSON.stringify({
    Sales: [
      { slug: "sales", title: "Sales", icon: "💼" },
      { slug: "crm",   title: "CRM",   icon: "📧" },
    ],
    Finance: [
      { slug: "accounting", title: "Accounting", icon: "💰" },
      { slug: "invoicing",  title: "Invoicing",  icon: "🧾" },
    ],
    Operations: [
      { slug: "inventory",     title: "Inventory",     icon: "📦" },
      { slug: "manufacturing", title: "Manufacturing", icon: "🏭" },
      { slug: "purchase",      title: "Purchase",      icon: "🚚" },
    ],
    Commerce: [
      { slug: "pos",        title: "Point of Sale", icon: "🛒" },
      { slug: "ecommerce",   title: "eCommerce",    icon: "🌐" },
    ],
    HR: [
      { slug: "hr",         title: "HR",         icon: "👥" },
      { slug: "payroll",    title: "Payroll",    icon: "💸" },
      { slug: "attendance", title: "Attendance", icon: "⏱️" },
    ],
  }),
  solutions_json = JSON.stringify([
    { slug: "hospital-management", title: "Hospital Management", tagline: "EMR, OPD/IPD, pharmacy, lab", icon: "🏥" },
    { slug: "clinic-management",   title: "Clinic Management",   tagline: "Multi-specialty clinics", icon: "🩺" },
    { slug: "pharmacy",             title: "Pharmacy",            tagline: "Drug master, batch + expiry", icon: "💊" },
    { slug: "restaurant-fnb",      title: "Restaurants & F&B",   tagline: "POS, KDS, reservations", icon: "🍽️" },
    { slug: "hotel-hospitality",   title: "Hotel & Hospitality", tagline: "PMS, F&B, payroll", icon: "🏨" },
    { slug: "construction",         title: "Construction",        tagline: "BOQ, multi-site materials", icon: "🏗️" },
    { slug: "retail-stores",       title: "Retail Stores",       tagline: "Multi-store, loyalty, ZATCA POS", icon: "🛍️" },
    { slug: "school-management",   title: "School Management",   tagline: "Admissions, exams, fees", icon: "🏫" },
    { slug: "manufacturing-industry", title: "Manufacturing",    tagline: "MRP, MES, quality", icon: "⚙️" },
    { slug: "logistics-transport", title: "Logistics & Transport", tagline: "Fleet, routes, fuel", icon: "🚛" },
    { slug: "salon-spa",           title: "Salon & Spa",         tagline: "Bookings, services, packages", icon: "💇" },
    { slug: "dental-clinic",       title: "Dental Clinic",       tagline: "Patient records, treatments", icon: "🦷" },
  ]),
  countries_json = JSON.stringify([
    { label: "Gulf & Middle East", items: [
      { slug: "saudi-arabia", flag: "🇸🇦", title: "Saudi Arabia" },
      { slug: "uae",          flag: "🇦🇪", title: "UAE" },
      { slug: "qatar",        flag: "🇶🇦", title: "Qatar" },
      { slug: "kuwait",       flag: "🇰🇼", title: "Kuwait" },
      { slug: "oman",         flag: "🇴🇲", title: "Oman" },
      { slug: "bahrain",      flag: "🇧🇭", title: "Bahrain" },
    ]},
    { label: "Asia", items: [
      { slug: "pakistan",  flag: "🇵🇰", title: "Pakistan" },
      { slug: "india",      flag: "🇮🇳", title: "India" },
      { slug: "bangladesh", flag: "🇧🇩", title: "Bangladesh" },
    ]},
    { label: "Europe", items: [
      { slug: "united-kingdom", flag: "🇬🇧", title: "United Kingdom" },
      { slug: "germany",         flag: "🇩🇪", title: "Germany" },
      { slug: "france",          flag: "🇫🇷", title: "France" },
    ]},
    { label: "Americas & Oceania", items: [
      { slug: "united-states", flag: "🇺🇸", title: "United States" },
      { slug: "canada",         flag: "🇨🇦", title: "Canada" },
      { slug: "australia",      flag: "🇦🇺", title: "Australia" },
    ]},
  ]),
} = {}) {
  let services = { core: [], specialized: [] };
  let modules = {};
  let solutions = [];
  let countries = [];
  try { services = JSON.parse(services_json); } catch (_) {}
  try { modules = JSON.parse(modules_json); } catch (_) {}
  try { solutions = JSON.parse(solutions_json); } catch (_) {}
  try { countries = JSON.parse(countries_json); } catch (_) {}

  return (
    <header className="w4-header">
      <div className="container-site w4-header-inner">
        <a href="/" className="w4-brand">
          <span className="w4-brand-mark">W4</span>
          <span className="w4-brand-text">
            <span className="w4-brand-name">{brand_name}</span>
            <span className="w4-brand-tagline">{brand_tagline}</span>
          </span>
        </a>
        <nav className="w4-nav" aria-label="Primary">
          {/* SERVICES MEGA */}
          <div className="w4-mega-wrap">
            <button type="button" className="w4-nav-btn">
              Services <span className="w4-caret">▾</span>
            </button>
            <div className="w4-mega w4-mega-w720">
              <div className="w4-mega-grid w4-mega-grid-2">
                <div>
                  <div className="w4-mega-cat">Core Services</div>
                  <ul className="w4-mega-list">
                    {(services.core || []).map((s, i) => (
                      <li key={i}>
                        <a href={"/services/" + s.slug} className="w4-mega-item">
                          <span className="w4-mega-icon">{s.icon}</span>
                          <span>
                            <span className="w4-mega-title">{s.title}</span>
                            <span className="w4-mega-tagline">{s.tagline}</span>
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="w4-mega-cat">Specialized</div>
                  <ul className="w4-mega-list">
                    {(services.specialized || []).map((s, i) => (
                      <li key={i}>
                        <a href={"/services/" + s.slug} className="w4-mega-item">
                          <span className="w4-mega-icon">{s.icon}</span>
                          <span>
                            <span className="w4-mega-title">{s.title}</span>
                            <span className="w4-mega-tagline">{s.tagline}</span>
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="w4-mega-foot">
                <span>15 Odoo services, one team.</span>
                <a href="/services">All services →</a>
              </div>
            </div>
          </div>

          {/* MODULES MEGA */}
          <div className="w4-mega-wrap">
            <button type="button" className="w4-nav-btn">
              Odoo Modules <span className="w4-caret">▾</span>
            </button>
            <div className="w4-mega w4-mega-w860">
              <div className="w4-mega-grid w4-mega-grid-4">
                {Object.entries(modules).map(([cat, list]) => (
                  <div key={cat}>
                    <div className="w4-mega-cat">{cat}</div>
                    <ul className="w4-mega-list-small">
                      {list.map((m, j) => (
                        <li key={j}>
                          <a href={"/modules/" + m.slug} className="w4-mega-item-small">
                            <span>{m.icon}</span><span>{m.title}</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="w4-mega-foot">
                <span>All 25 Odoo ERP modules — one per page.</span>
                <a href="/modules">Browse all modules →</a>
              </div>
            </div>
          </div>

          {/* SOLUTIONS MEGA */}
          <div className="w4-mega-wrap">
            <button type="button" className="w4-nav-btn">
              Solutions <span className="w4-caret">▾</span>
            </button>
            <div className="w4-mega w4-mega-w720">
              <div className="w4-mega-grid w4-mega-grid-3">
                {solutions.map((s, i) => (
                  <a key={i} href={"/solutions/" + s.slug} className="w4-mega-item">
                    <span className="w4-mega-icon">{s.icon}</span>
                    <span>
                      <span className="w4-mega-title">{s.title}</span>
                      <span className="w4-mega-tagline">{s.tagline}</span>
                    </span>
                  </a>
                ))}
              </div>
              <div className="w4-mega-foot">
                <span>20 industry-ready Odoo solutions.</span>
                <a href="/solutions">All solutions →</a>
              </div>
            </div>
          </div>

          {/* COUNTRIES MEGA */}
          <div className="w4-mega-wrap">
            <button type="button" className="w4-nav-btn">
              Countries <span className="w4-caret">▾</span>
            </button>
            <div className="w4-mega w4-mega-w720">
              <div className="w4-mega-grid w4-mega-grid-2">
                {countries.map((g, i) => (
                  <div key={i}>
                    <div className="w4-mega-cat">{g.label}</div>
                    <ul className="w4-mega-list-small">
                      {g.items.map((c, j) => (
                        <li key={j}>
                          <a href={"/countries/" + c.slug} className="w4-mega-item-small">
                            <span>{c.flag}</span><span>{c.title}</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="w4-mega-foot">
                <span>18 countries. Localized Odoo.</span>
                <a href="/countries">All countries →</a>
              </div>
            </div>
          </div>

          <a href="/products" className="w4-nav-link">Products</a>
          <a href="/pricing" className="w4-nav-link">Pricing</a>
          <a href="/case-studies" className="w4-nav-link">Case Studies</a>
          <a href="/blog" className="w4-nav-link">Blog</a>
        </nav>

        <div className="w4-header-cta">
          <a href={whatsapp_href} target="_blank" rel="noopener" className="w4-whatsapp-link">WhatsApp</a>
          <a href={cta_href} className="btn btn-primary w4-cta-btn">{cta_label}</a>
          <button className="w4-burger" type="button" aria-label="Open menu">
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      <nav className="w4-mobile-nav" aria-label="Mobile">
        <div className="container-site w4-mobile-nav-inner">
          <a href="/services">Services</a>
          <a href="/modules">Odoo Modules</a>
          <a href="/solutions">Solutions</a>
          <a href="/countries">Countries</a>
          <a href="/products">Products</a>
          <a href="/pricing">Pricing</a>
          <a href="/case-studies">Case Studies</a>
          <a href="/blog">Blog</a>
          <a href="/contact" className="w4-mobile-cta">Contact</a>
        </div>
      </nav>
    </header>
  );
}
