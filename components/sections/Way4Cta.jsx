export const meta = {
  name: "Way4 CTA Banner",
  slug: "w4-cta",
  category: "Way4Tech",
  sequence: 120,
  description: "Gradient CTA banner with two action buttons.",
};

export default function Way4Cta({
  heading = "Let's scope your Odoo project.",
  subheading = "Free 30-minute consultation. We'll review your current stack, identify gaps, and propose a path forward — no commitment.",
  cta1_label = "Start a project",
  cta1_href = "/contact",
  cta2_label = "WhatsApp us",
  cta2_href = "https://wa.me/923154114748",
} = {}) {
  return (
    <section className="section w4-cta-section">
      <div className="container-site">
        <div className="w4-cta-card">
          <div className="w4-cta-glow w4-cta-glow-1"></div>
          <div className="w4-cta-glow w4-cta-glow-2"></div>
          <div className="w4-cta-content">
            <h2 className="h2 w4-cta-heading">{heading}</h2>
            <p className="lede w4-cta-sub">{subheading}</p>
            <div className="w4-cta-buttons">
              <a href={cta1_href} className="btn btn-light">{cta1_label}</a>
              {cta2_label ? <a href={cta2_href} target="_blank" rel="noopener" className="btn btn-ghost">{cta2_label}</a> : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
