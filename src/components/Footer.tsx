import { Link } from "react-router-dom";
import "@/styles/site.css";

const Footer = () => (
  <div className="sfx">
    <footer>
      <div className="in">
        <p className="tag">
          Create. Educate. Connect. Empower<i aria-hidden="true" /><span className="vh">.</span>
        </p>
        <ul className="jump">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/science">Evidence</Link></li>
          <li><Link to="/governance">Governance</Link></li>
          <li><Link to="/join">Join</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
        <ul>
          <li><Link to="/#briefing">Briefing</Link></li>
          <li><a href="https://www.instagram.com/socialfactory_clg/">Instagram</a></li>
          <li><Link to="/login">Member log in</Link></li>
          <li><Link to="/privacy">Privacy</Link></li>
        </ul>
        <p className="legal">
          © {new Date().getFullYear()} Social Factory CLG, a not-for-profit company limited by guarantee. CRO no. 796481.
        </p>
        <p className="legal credit">
          Website design by <a href="https://www.wednesdaywebsites.ie">Wednesday Websites</a>
        </p>
      </div>
    </footer>
  </div>
);

export default Footer;
