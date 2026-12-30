export default function InfoCard({ title, children, index }) {
  return <article className="jagruti-card">
    {index && <span className="jagruti-card-index">{index}</span>}
    <h3>{title}</h3>
    {children}
  </article>;
}
