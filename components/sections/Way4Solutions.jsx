export const meta = {
  name: "Way4 Industry Solutions",
  slug: "w4-solutions",
  category: "Way4Tech",
  sequence: 60,
  description: "Industry solutions on dark purple gradient — 9 cards with icon, title, tagline.",
};

export default function Way4Solutions({
  eyebrow = "Industry Solutions",
  heading = "Tailored for your industry.",
  lede = "20 industry-ready Odoo solutions built from hundreds of real deployments — hospitals, restaurants, construction, schools, and more.",
  cta_label = "All 20 solutions →",
  cta_href = "/solutions",
  items_json = JSON.stringify([
    { icon: "🏥", title: "Healthcare / Hospitals", tagline: "Patient management, OPD/IPD, pharmacy, lab, radiology, insurance billing.", slug: "healthcare" },
    { icon: "🍽️", title: "Restaurants & Cafes", tagline: "Multi-outlet POS, kitchen display, table reservations, recipes, food cost.", slug: "restaurants" },
    { icon: "🏗️", title: "Construction", tagline: "Projects, BOQ, subcontractor management, equipment, multi-site materials.", slug: "construction" },
    { icon: "🏫", title: "Education / Schools", tagline: "Admissions, attendance, exams, fees, transport, parents portal.", slug: "education" },
    { icon: "💇", title: "Salon / Spa", tagline: "Bookings, walk-ins, services, packages, commission, POS.", slug: "salon-spa" },
    { icon: "🚛", title: "Logistics & Transport", tagline: "Fleet, drivers, shipments, fuel, maintenance, route optimization.", slug: "logistics" },
    { icon: "🛍️", title: "Retail Chains", tagline: "Multi-store inventory, transfers, loyalty, omnichannel, ZATCA-compliant POS.", slug: "retail" },
    { icon: "🏭", title: "Manufacturing", tagline: "MRP, BOM, work orders, MES, quality, maintenance, batch tracking.", slug: "manufacturing" },
    { icon: "💊", title: "Pharmacies", tagline: "Drug master, batch + expiry tracking, prescription module, insurance.", slug: "pharmacy" },
  ]),
} = {}) {
  let items = [];
  try { items = JSON.parse(items_json); } catch (_) { items = []; }
  return (
    <section className="section w4-solutions">
      <div className="container-site">
        <div className="w4-section-head">
          <div className="w4-section-head-text">
            <div className="eyebrow w4-solutions-eyebrow">{eyebrow}</div>
            <h2 className="h2 w4-section-h2">{heading}</h2>
            <p className="lede w4-section-lede w4-solutions-lede">{lede}</p>
          </div>
          {cta_label ? <a href={cta_href} className="btn btn-light w4-section-cta">{cta_label}</a> : null}
        </div>
        <div className="grid-3 w4-solutions-grid">
          {items.map((s, i) => (
            <a key={i} href={"/solutions/" + s.slug} className="card-dark w4-solution-card">
              <div className="w4-solution-head">
                <span className="w4-solution-icon">{s.icon}</span>
                <h3 className="h3 w4-solution-title">{s.title}</h3>
              </div>
              <p className="w4-solution-tagline">{s.tagline}</p>
              <span className="w4-solution-link">Details →</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
