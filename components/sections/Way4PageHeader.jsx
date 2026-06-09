export const meta = {
  name: "Way4 Page Header",
  slug: "w4-page-header",
  category: "Way4Tech",
  sequence: 15,
  description: "Reusable inner-page header (dark band): eyebrow + h1 + lede. Place at top of any sub-page.",
};

export default function Way4PageHeader({
  eyebrow = "About",
  heading = "We build Odoo. Carefully.",
  lede = "Way4Tech is an Odoo Gold Partner with 9+ years of experience, 500+ deployments, and 1000+ custom modules across 18 countries.",
  variant = "dark",
} = {}) {
  return (
    <section className={"section sm w4-page-header w4-page-header-" + variant}>
      <div className="container-site">
        <div className="w4-page-header-inner">
          {eyebrow ? <div className="eyebrow w4-page-header-eyebrow">{eyebrow}</div> : null}
          <h1 className="h1 w4-page-header-h1">{heading}</h1>
          {lede ? <p className="lede w4-page-header-lede">{lede}</p> : null}
        </div>
      </div>
    </section>
  );
}
