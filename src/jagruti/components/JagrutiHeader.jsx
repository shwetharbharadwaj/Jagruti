import { NavLink, Link } from "react-router-dom";

const links = [
  ["Home", "/Jagruti", true],
  ["About", "/Jagruti/about"],
  ["Doctor", "/Jagruti/doctor"],
  ["Services", "/Jagruti/services"],
  ["Our Approach", "/Jagruti/approach"],
  ["Patient Journey", "/Jagruti/patient-journey"],
  ["Knowledge Centre", "/Jagruti/knowledge-centre"],
  ["FAQs", "/Jagruti/faqs"],
  ["Appointments", "/Jagruti/appointments"],
];

export default function JagrutiHeader() {
  return (
    <header className="jagruti-header">
      <div className="jagruti-shell jagruti-header-inner">
        <Link className="jagruti-brand" to="/Jagruti" aria-label="JAGRUTI home">
          <span className="jagruti-brand-mark">J</span>
          <span><strong>JAGRUTI</strong><small>Centre for Diabetes • Obesity • Metabolic Health</small></span>
        </Link>
        <nav className="jagruti-nav" aria-label="JAGRUTI navigation">
          {links.map(([label, path, end]) => <NavLink key={path} to={path} end={Boolean(end)}>{label}</NavLink>)}
        </nav>
        <Link className="mode-switch" to="/">JAGFORM Health</Link>
        <Link className="jagruti-header-cta" to="/Jagruti/appointments">Request an Appointment</Link>
      </div>
    </header>
  );
}
