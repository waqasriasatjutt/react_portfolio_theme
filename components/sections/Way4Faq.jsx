export const meta = {
  name: "Way4 FAQ",
  slug: "w4-faq",
  category: "Way4Tech",
  sequence: 110,
  description: "FAQ accordion: left intro column + right list of details/summary expandable items.",
};

export default function Way4Faq({
  eyebrow = "Questions",
  heading = "You ask. We answer.",
  lede_html = "Can't find an answer? <a href='/contact' class='w4-faq-link'>Ask directly</a>.",
  items_json = JSON.stringify([
    { q: "What does an Odoo implementation cost?", a: "Depends on scope: a single-module deployment from $3,000, a multi-module ERP rollout from $25,000-150,000+. We give fixed-price quotes after a 30-min discovery call." },
    { q: "How long does a typical Odoo implementation take?", a: "Small (1-2 modules): 4-6 weeks. Mid-size (5-8 modules, multi-company): 3-5 months. Enterprise rollout (full suite + integrations + multi-country): 6-12 months." },
    { q: "Do you do upgrades from older Odoo versions?", a: "Yes. We migrate 14 → 19 (or any combination), keeping all data, custom modules, and reports intact. Includes refactoring of OWL JS, replacing deprecated APIs, retesting." },
    { q: "Do you offer SaaS / hosted Odoo?", a: "Yes. We run our own multi-tenant SaaS Kit. We can host your Odoo instance on AWS / Azure / GCP / Hetzner / our own infrastructure with auto SSL, auto backups, and 99.95% SLA." },
    { q: "What about ZATCA / e-invoicing?", a: "ZATCA Phase 1 (B2C) and Phase 2 (B2B with cryptographic stamping + integration with Fatoorah) — both supported. We're an actively engaged Saudi-market partner." },
    { q: "What countries do you serve?", a: "MENA (Saudi Arabia, UAE, Qatar, Kuwait, Oman, Bahrain), South Asia (Pakistan, India), Europe (UK, Germany), North America (US, Canada) and Australia." },
  ]),
} = {}) {
  let items = [];
  try { items = JSON.parse(items_json); } catch (_) { items = []; }
  return (
    <section className="section w4-faq">
      <div className="container-site">
        <div className="w4-faq-grid">
          <div>
            <div className="eyebrow">{eyebrow}</div>
            <h2 className="h2 w4-section-h2">{heading}</h2>
            <p className="lede w4-section-lede" dangerouslySetInnerHTML={{ __html: lede_html }} />
          </div>
          <div className="w4-faq-list">
            {items.map((f, i) => (
              <details key={i} className="w4-faq-item">
                <summary className="w4-faq-summary">
                  <span>{f.q}</span>
                  <span className="w4-faq-plus">+</span>
                </summary>
                <p className="w4-faq-answer">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
