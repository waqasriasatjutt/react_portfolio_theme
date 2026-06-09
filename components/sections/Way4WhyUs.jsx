export const meta = {
  name: "Way4 Why Us",
  slug: "w4-why-us",
  category: "Way4Tech",
  sequence: 100,
  description: "Dark 'Why us' section: left intro + right 6-card grid of differentiators.",
};

export default function Way4WhyUs({
  eyebrow = "Why Way4Tech",
  heading = "We write code. We ship. We stay.",
  lede = "Odoo partners come and go. We build long-term relationships — some clients for 5+ years. Here's what makes the difference.",
  items_json = JSON.stringify([
    { t: "Senior engineers only", d: "Every project led by engineers with 5+ years of Odoo. No juniors learning on your dime." },
    { t: "Own the outcome", d: "We deploy, monitor, and fix. If something breaks in production, we own it." },
    { t: "Transparent pricing", d: "Fixed-price scopes or honest T&M. No surprise invoices, ever." },
    { t: "Direct access", d: "Slack/WhatsApp with the engineer writing your code. No PM middleman." },
    { t: "Compliance-first", d: "ZATCA, FBR, GST, MTD, WPS — localization baked in, not bolted on." },
    { t: "Stack agnostic", d: "On-prem, Docker, Kubernetes, Odoo.sh — we deploy where you need." },
  ]),
} = {}) {
  let items = [];
  try { items = JSON.parse(items_json); } catch (_) { items = []; }
  return (
    <section className="section w4-whyus">
      <div className="container-site">
        <div className="w4-whyus-grid">
          <div className="w4-whyus-intro">
            <div className="eyebrow w4-whyus-eyebrow">{eyebrow}</div>
            <h2 className="h2 w4-section-h2">{heading}</h2>
            <p className="lede w4-section-lede w4-whyus-lede">{lede}</p>
          </div>
          <div className="grid-2 w4-whyus-cards">
            {items.map((x, i) => (
              <div key={i} className="card-dark w4-whyus-card">
                <h3 className="w4-whyus-card-title">{x.t}</h3>
                <p className="w4-whyus-card-desc">{x.d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
