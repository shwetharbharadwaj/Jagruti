export default function PageIntro({ eyebrow = "JAGRUTI", title, subtitle, children }) {
  return (
    <section className="jagruti-page-intro">
      <div className="jagruti-shell">
        <p className="jagruti-eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        {subtitle && <p className="jagruti-intro-subtitle">{subtitle}</p>}
        {children}
      </div>
    </section>
  );
}
