import { Link } from "react-router-dom";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <div>
          <Link className="footer-brand" to="/">JAGFORM HEALTH</Link>
          <p>Transforming Health through Prevention • Awareness • Care • Education • &amp; Beyond.</p>
        </div>
        <div className="footer-links">
          <Link to="/">Home</Link><Link to="/about">About Us</Link>
          <Link to="/philosophy">Our Philosophy</Link><Link to="/approach">Our Approach</Link>
          <Link to="/initiatives">Our Initiatives</Link><Link to="/leadership">Leadership</Link>
          <Link to="/knowledge">Knowledge Centre</Link><Link to="/contact">Contact</Link>
          <span>Privacy Policy</span><span>Terms of Use</span><span>Medical Disclaimer</span>
        </div>
      </div>
      <div className="shell copyright">JAGRUTI – A JAGFORM Health Initiative · © [Year] JAGFORM Health. All rights reserved.</div>
    </footer>
  );
}
