export const meta = {
  name: "Way4 Modules Grid",
  slug: "w4-modules",
  category: "Way4Tech",
  sequence: 50,
  description: "Dense Odoo modules grid: 4-column small cards with icon, category chip, title, tagline.",
};

export default function Way4Modules({
  eyebrow = "Odoo Modules",
  heading = "25 Odoo ERP modules. One dedicated page each.",
  lede = "Sales, CRM, Inventory, MRP, Accounting, Payroll — we've deployed every core Odoo module at production scale.",
  cta_label = "Browse all modules →",
  cta_href = "/modules",
  bg = "white",
  items_json = JSON.stringify([
    { icon: "💼", category: "Sales", title: "Sales", tagline: "Quotations, sales orders, contracts, electronic signature.", slug: "sales" },
    { icon: "📧", category: "Sales", title: "CRM",   tagline: "Pipeline, leads, scoring, automation, AI lead matching.", slug: "crm" },
    { icon: "📦", category: "Operations", title: "Inventory", tagline: "Multi-warehouse, routes, transfers, putaway, barcoding.", slug: "inventory" },
    { icon: "🏭", category: "Operations", title: "Manufacturing", tagline: "MRP, BoM, work centers, MES, quality, maintenance.", slug: "manufacturing" },
    { icon: "💰", category: "Finance", title: "Accounting", tagline: "Multi-company, multi-currency, e-invoicing, ZATCA, tax engine.", slug: "accounting" },
    { icon: "🧾", category: "Finance", title: "Invoicing", tagline: "Customer invoices, vendor bills, automation, payment matching.", slug: "invoicing" },
    { icon: "🛒", category: "Commerce", title: "Point of Sale", tagline: "POS for retail, restaurants, salons — works offline.", slug: "pos" },
    { icon: "🌐", category: "Commerce", title: "eCommerce", tagline: "Website builder + product catalog + checkout + payment integrations.", slug: "ecommerce" },
    { icon: "👥", category: "HR", title: "HR", tagline: "Employees, contracts, time-off, recruitment, appraisals.", slug: "hr" },
    { icon: "💸", category: "HR", title: "Payroll", tagline: "Multi-country payroll, salary structures, allowances, deductions.", slug: "payroll" },
    { icon: "⏱️", category: "HR", title: "Attendance", tagline: "Biometric, geo-fence, mobile clock-in, overtime, missed-punch handling.", slug: "attendance" },
    { icon: "🚚", category: "Operations", title: "Purchase", tagline: "Vendor RFQs, purchase orders, blanket orders, vendor scoring.", slug: "purchase" },
  ]),
} = {}) {
  let items = [];
  try { items = JSON.parse(items_json); } catch (_) { items = []; }
  return (
    <section className={"section w4-modules " + (bg === "alt" ? "alt" : "")}>
      <div className="container-site">
        <div className="w4-section-head">
          <div className="w4-section-head-text">
            <div className="eyebrow">{eyebrow}</div>
            <h2 className="h2 w4-section-h2">{heading}</h2>
            <p className="lede w4-section-lede">{lede}</p>
          </div>
          {cta_label ? <a href={cta_href} className="btn btn-secondary w4-section-cta">{cta_label}</a> : null}
        </div>
        <div className="grid-4 w4-modules-grid">
          {items.map((m, i) => (
            <a key={i} href={"/modules/" + m.slug} className="card w4-module-card">
              <div className="w4-module-head">
                <span className="w4-module-icon">{m.icon}</span>
                <span className="chip w4-module-chip">{m.category}</span>
              </div>
              <h3 className="w4-module-title">{m.title}</h3>
              <p className="w4-module-tagline">{m.tagline}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
