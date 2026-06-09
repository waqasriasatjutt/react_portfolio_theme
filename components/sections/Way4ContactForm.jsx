export const meta = {
  name: "Way4 Contact Form (dynamic)",
  slug: "w4-contact-form",
  category: "Way4Tech",
  sequence: 130,
  description: "Fully configurable contact form. Edit endpoint URL, HTTP method, headers (JSON), payload template (JSON with {{field}} substitution), source tag, success/error messages, team_id. Default posts to portal.way4tech.com lead API.",
};

export default function Way4ContactForm({
  // Page header bits (the top dark band)
  page_eyebrow = "Contact",
  page_heading = "Let's talk about your project.",
  page_lede = "Free 30-minute consultation. No obligation, no sales pitch — just an honest conversation about what you're trying to build.",
  // Form bits
  form_heading = "Send us a message",
  form_subheading = "We respond within 4 business hours.",
  // ── DYNAMIC ENDPOINT CONFIG — all editable in the visual builder ──
  endpoint = "https://portal.way4tech.com/wp/api/lead",
  method = "POST",
  // headers — JSON string, e.g. '{"Content-Type":"application/json","X-Source":"way4tech.com"}'
  headers_json = '{"Content-Type":"application/json","Accept":"application/json"}',
  // payload_template — JSON template with {{field}} substitution.
  //   "" (empty) means: send the raw form data as JSON.
  //   non-empty means: parse as JSON, substitute {{name}} → form.name, etc.
  //   Use it to remap fields, hardcode values, send only specific fields.
  payload_template = "",
  // Used as a hidden field — handy as Odoo lead source tag
  source_tag = "way4tech.com",
  // Team / salesperson — passed through to payload as fields
  team_id = "",
  user_id = "",
  // Success / error messaging
  success_message = "Thanks! We got your message and will reply within 4 business hours.",
  error_message = "Could not submit right now. Please email info@way4tech.com or WhatsApp us.",
  // Sidebar
  sidebar_email = "info@way4tech.com",
  sidebar_alt_email = "waqasriasatjutt@gmail.com",
  sidebar_phone = "+92 315 411 4748",
  sidebar_whatsapp = "https://wa.me/923154114748",
  sidebar_locations = "Pakistan, UAE, Saudi Arabia, Qatar, Kuwait, Oman, Bahrain, UK, US, Canada, Australia, Germany",
  // Services dropdown options
  service_options_json = JSON.stringify([
    "New Odoo implementation",
    "Custom module / customization",
    "Odoo support / maintenance",
    "Hire Odoo developer",
    "Migration / upgrade",
    "Integration with existing systems",
    "Product inquiry (specific module)",
    "Other / consultation",
  ]),
} = {}) {
  const config = {
    endpoint, method, headers_json, payload_template,
    source_tag, team_id, user_id, success_message, error_message,
  };
  let services = [];
  try { services = JSON.parse(service_options_json); } catch (_) { services = []; }
  const locations = sidebar_locations.split(",").map(s => s.trim()).filter(Boolean);

  return (
    <section className="w4-contact-section" data-w4-form-config={JSON.stringify(config)}>
      <div className="section dark w4-contact-hero">
        <div className="container-site">
          <div className="w4-contact-hero-inner">
            <div className="eyebrow w4-contact-hero-eyebrow">{page_eyebrow}</div>
            <h1 className="h1 w4-contact-h1">{page_heading}</h1>
            <p className="lede w4-contact-lede">{page_lede}</p>
          </div>
        </div>
      </div>

      <div className="section">
        <div className="container-site">
          <div className="w4-contact-grid">
            <div className="w4-contact-form-wrap">
              <h2 className="h2 w4-contact-form-h2">{form_heading}</h2>
              <p className="w4-contact-form-sub">{form_subheading}</p>
              <form className="w4-contact-form" data-w4-source={source_tag}>
                <input type="text" name="_hp" tabIndex={-1} autoComplete="off" className="w4-honeypot" aria-hidden="true" />
                <div className="w4-form-row">
                  <div className="field">
                    <label>Your name *</label>
                    <input type="text" name="name" required />
                  </div>
                  <div className="field">
                    <label>Company</label>
                    <input type="text" name="company" />
                  </div>
                </div>
                <div className="w4-form-row">
                  <div className="field">
                    <label>Email *</label>
                    <input type="email" name="email" required />
                  </div>
                  <div className="field">
                    <label>Phone / WhatsApp</label>
                    <input type="tel" name="phone" />
                  </div>
                </div>
                <div className="field">
                  <label>What do you need? *</label>
                  <select name="service" required>
                    <option value="">Select a service</option>
                    {services.map((s, i) => <option key={i} value={s}>{s}</option>)}
                  </select>
                </div>
                <div className="field">
                  <label>Tell us about your project *</label>
                  <textarea name="message" rows={5} required></textarea>
                </div>
                <button type="submit" className="btn btn-primary w4-contact-submit">Send message</button>
                <p className="w4-contact-disclaimer">We'll never share your info. Reply within 4 business hours.</p>
                <div className="w4-contact-result" hidden></div>
              </form>
            </div>
            <aside className="w4-contact-sidebar">
              <div className="w4-contact-card">
                <h3 className="w4-contact-card-title">Direct contact</h3>
                <ul className="w4-contact-list">
                  {sidebar_email ? <li><a href={"mailto:" + sidebar_email}>✉ {sidebar_email}</a></li> : null}
                  {sidebar_alt_email ? <li><a href={"mailto:" + sidebar_alt_email}>✉ {sidebar_alt_email}</a></li> : null}
                  {sidebar_whatsapp ? <li><a href={sidebar_whatsapp} target="_blank" rel="noopener">📱 WhatsApp {sidebar_phone}</a></li> : null}
                  {sidebar_phone ? <li><a href={"tel:" + sidebar_phone.replace(/\s/g, "")}>📞 {sidebar_phone}</a></li> : null}
                </ul>
              </div>
              {locations.length ? (
                <div className="w4-contact-card w4-contact-card-alt">
                  <h3 className="w4-contact-card-title">Service areas</h3>
                  <ul className="w4-contact-list w4-contact-locations">
                    {locations.map((l, i) => <li key={i}>📍 {l}</li>)}
                  </ul>
                  <p className="w4-contact-foot">Remote-first with on-site visits available for major rollouts.</p>
                </div>
              ) : null}
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
