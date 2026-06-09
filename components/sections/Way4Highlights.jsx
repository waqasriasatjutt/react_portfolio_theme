export const meta = {
  name: "Way4 Highlights",
  slug: "w4-highlights",
  category: "Way4Tech",
  sequence: 30,
  description: "Three icon-cards row highlighting key differentiators.",
};

export default function Way4Highlights({
  items_json = JSON.stringify([
    { icon: "🏆", title: "Odoo Gold Partner", desc: "Top-tier certified partner with the highest service & quality standards." },
    { icon: "🌍", title: "Serving 18 countries", desc: "Cross-border deployments across MENA, Europe, North America, and South Asia." },
    { icon: "⚙️", title: "1000+ custom modules", desc: "Battle-tested Odoo modules built across hundreds of real production deployments." },
  ]),
} = {}) {
  let items = [];
  try { items = JSON.parse(items_json); } catch (_) { items = []; }
  return (
    <section className="section w4-highlights">
      <div className="container-site">
        <div className="grid-3">
          {items.map((h, i) => (
            <div key={i} className="card w4-highlight-card">
              <div className="w4-highlight-icon">{h.icon}</div>
              <h3 className="h3 w4-highlight-title">{h.title}</h3>
              <p className="w4-highlight-desc">{h.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
