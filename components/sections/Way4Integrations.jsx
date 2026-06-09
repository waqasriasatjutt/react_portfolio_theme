export const meta = {
  name: "Way4 Integrations",
  slug: "w4-integrations",
  category: "Way4Tech",
  sequence: 90,
  description: "Pre-built integrations: 4-column grid of small horizontal cards with logo placeholder + name + category.",
};

export default function Way4Integrations({
  eyebrow = "Integrations",
  heading = "Connected to the tools you already use.",
  lede = "Payment gateways, shipping carriers, eCommerce, CRM, BI, biometrics — 20+ pre-built Odoo integrations.",
  cta_label = "See all 20 integrations →",
  cta_href = "/integrations",
  bg = "white",
  items_json = JSON.stringify([
    { title: "Stripe",     category: "Payments" },
    { title: "Shopify",    category: "eCommerce" },
    { title: "WooCommerce", category: "eCommerce" },
    { title: "Magento",    category: "eCommerce" },
    { title: "PayPal",     category: "Payments" },
    { title: "Razorpay",   category: "Payments" },
    { title: "DHL",        category: "Shipping" },
    { title: "FedEx",      category: "Shipping" },
    { title: "Aramex",     category: "Shipping" },
    { title: "ZK Teco",    category: "Biometrics" },
    { title: "WhatsApp",   category: "Messaging" },
    { title: "Power BI",   category: "Analytics" },
  ]),
} = {}) {
  let items = [];
  try { items = JSON.parse(items_json); } catch (_) { items = []; }
  return (
    <section className={"section w4-integrations " + (bg === "alt" ? "alt" : "")}>
      <div className="container-site">
        <div className="w4-section-head-narrow">
          <div className="w4-section-head-text">
            <div className="eyebrow">{eyebrow}</div>
            <h2 className="h2 w4-section-h2">{heading}</h2>
            <p className="lede w4-section-lede">{lede}</p>
          </div>
        </div>
        <div className="grid-4 w4-int-grid">
          {items.map((it, i) => (
            <a key={i} href={cta_href} className="card w4-int-card">
              <span className="w4-int-logo">{it.title.substring(0, 2).toUpperCase()}</span>
              <span>
                <span className="w4-int-name">{it.title}</span>
                <span className="w4-int-cat">{it.category}</span>
              </span>
            </a>
          ))}
        </div>
        {cta_label ? (
          <div className="w4-int-footer">
            <a href={cta_href} className="btn btn-secondary">{cta_label}</a>
          </div>
        ) : null}
      </div>
    </section>
  );
}
