export const meta = {
  name: "Way4 Header",
  slug: "w4-header",
  category: "Way4Tech",
  sequence: 10,
  description: "Sticky navigation header with logo, nav links, and CTA.",
};

export default function Way4Header({
  brand_name = "Way4Tech",
  brand_tagline = "Odoo Gold Partner",
  cta_label = "Get a quote",
  cta_href = "/contact",
  nav_json = JSON.stringify([
    { label: "Services", href: "/services" },
    { label: "Modules", href: "/modules" },
    { label: "Solutions", href: "/solutions" },
    { label: "Products", href: "/products" },
    { label: "Case studies", href: "/case-studies" },
    { label: "Countries", href: "/countries" },
    { label: "Pricing", href: "/pricing" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ]),
} = {}) {
  let nav = [];
  try { nav = JSON.parse(nav_json); } catch (_) { nav = []; }
  return (
    <header className="w4-header" data-w4-nav={nav_json}>
      <div className="container-site w4-header-inner">
        <a href="/" className="w4-brand">
          <span className="w4-brand-mark">W4</span>
          <span className="w4-brand-text">
            <span className="w4-brand-name">{brand_name}</span>
            <span className="w4-brand-tagline">{brand_tagline}</span>
          </span>
        </a>
        <button className="w4-burger" aria-label="Open menu" type="button">
          <span></span><span></span><span></span>
        </button>
        <nav className="w4-nav">
          {nav.map((item, i) => (
            <a key={i} href={item.href} className="w4-nav-link">{item.label}</a>
          ))}
          <a href={cta_href} className="btn btn-primary w4-nav-cta">{cta_label}</a>
        </nav>
      </div>
    </header>
  );
}
