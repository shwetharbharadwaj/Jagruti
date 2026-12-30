import { Link, NavLink } from "react-router-dom";

const links = [
  ["Home", "/"], ["About Us", "/about"], ["Our Philosophy", "/philosophy"],
  ["Our Approach", "/approach"], ["Initiatives", "/initiatives"],
  ["Leadership", "/leadership"], ["Knowledge Centre", "/knowledge"], ["Contact", "/contact"],
];

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <NavLink className="brand" to="/" aria-label="JAGFORM Health home">
          <span className="brand-mark">J</span>
          <span className="brand-copy">JAGFORM HEALTH<small>Stewarding Health. For life.</small></span>
        </NavLink>
        <nav className="primary-nav" aria-label="Main navigation">
          {links.map(([label, path]) => <NavLink key={path} to={path} end={path === "/"}>{label}</NavLink>)}
        </nav>
        <Link className="mode-switch" to="/Jagruti">JAGRUTI</Link>
        <NavLink className="header-cta" to="/contact">Connect with us</NavLink>
      </div>
    </header>
  );
}
