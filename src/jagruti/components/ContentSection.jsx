export default function ContentSection({ title, intro, children, tone = "plain" }) {
  return (
    <section className={`jagruti-section ${tone === "soft" ? "jagruti-soft" : ""}`}>
      <div className="jagruti-shell">
        {title && <div className="jagruti-section-heading"><h2>{title}</h2>{intro && <p>{intro}</p>}</div>}
        {children}
      </div>
    </section>
  );
}
