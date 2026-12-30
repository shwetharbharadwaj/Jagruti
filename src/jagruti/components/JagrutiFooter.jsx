import { Link } from "react-router-dom";
const links = [
  ["Home", "/Jagruti"], ["About", "/Jagruti/about"], ["Doctor", "/Jagruti/doctor"],
  ["Services", "/Jagruti/services"], ["Our Approach", "/Jagruti/approach"],
  ["Patient Journey", "/Jagruti/patient-journey"], ["Knowledge Centre", "/Jagruti/knowledge-centre"],
  ["FAQs", "/Jagruti/faqs"], ["Appointments", "/Jagruti/appointments"],
];
export default function JagrutiFooter() {
  return (
    <footer className="jagruti-footer">
      <div className="jagruti-shell jagruti-footer-grid">
        <div>
          <Link to="/Jagruti" className="jagruti-footer-brand">JAGRUTI</Link>
          <p>Centre for Diabetes • Obesity • Metabolic Health</p>
          <p>A JAGFORM Health Initiative</p>
          <strong>Transforming Metabolic Health.</strong>
        </div>
        <nav className="jagruti-footer-links" aria-label="Footer navigation">
          {links.map(([label, path]) => <Link key={path} to={path}>{label}</Link>)}
        </nav>
      </div>
      <div className="jagruti-shell jagruti-footer-legal">
        <span>Privacy Policy</span><span>Terms of Use</span><span>Medical Disclaimer</span>
        <span>© [Year] JAGFORM Health. All rights reserved.</span>
      </div>
    </footer>
  );
}
