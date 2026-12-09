import { Link } from "react-router-dom";
import { Instagram, Mail, MapPin, Phone } from "lucide-react";
import logo from "@/assets/social-factory-logo.jpg";

const Footer = () => {
  return (
    <footer className="bg-ink border-t border-ink-soft/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 rounded-full overflow-hidden">
                <img src={logo} alt="Social Factory Logo" width={48} height={48} decoding="async" className="w-full h-full object-cover" />
              </div>
              <span className="font-bold text-lg text-cream">Social Factory CLG - 796481</span>
            </div>
            <p className="text-sm text-cream/60">
              Ireland's first Living Social Infrastructure model.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-cream mb-4 text-base">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-sm text-cream/60 hover:text-green transition-colors min-h-[44px] inline-flex items-center">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/programming" className="text-sm text-cream/60 hover:text-green transition-colors min-h-[44px] inline-flex items-center">
                  Programmes
                </Link>
              </li>
              <li>
                <Link to="/science" className="text-sm text-cream/60 hover:text-green transition-colors min-h-[44px] inline-flex items-center">
                  Evidence
                </Link>
              </li>
              <li>
                <Link to="/back-the-building" className="text-sm text-cream/60 hover:text-green transition-colors min-h-[44px] inline-flex items-center">
                  Back the Building
                </Link>
              </li>
              <li>
                <Link to="/governance" className="text-sm text-cream/60 hover:text-green transition-colors min-h-[44px] inline-flex items-center">
                  Governance
                </Link>
              </li>
              <li>
                <Link to="/neb-festival-questions" className="text-sm text-cream/60 hover:text-green transition-colors min-h-[44px] inline-flex items-center">
                  NEB Festival Questions
                </Link>
              </li>
            </ul>
          </div>

          {/* Get Involved */}
          <div>
            <h3 className="font-bold text-cream mb-4 text-base">Get Involved</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/join" className="text-sm text-cream/60 hover:text-green transition-colors min-h-[44px] inline-flex items-center">
                  Join Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-sm text-cream/60 hover:text-green transition-colors min-h-[44px] inline-flex items-center">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-cream mb-4 text-base">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2 text-sm text-cream/60">
                <MapPin aria-hidden="true" className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>Ireland</span>
              </li>
              <li className="flex items-start space-x-2 text-sm text-cream/60">
                <Mail aria-hidden="true" className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>jason@socialfactory.ie</span>
              </li>
              <li className="flex items-start space-x-2 text-sm text-cream/60">
                <Phone aria-hidden="true" className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>+353 85 820 8979</span>
              </li>
              <li className="flex items-start space-x-2 text-sm text-cream/60">
                <Instagram aria-hidden="true" className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <a
                  href="https://www.instagram.com/socialfactory_clg/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center hover:text-green transition-colors"
                >
                  @socialfactory_clg
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-cream/10 mt-8 pt-8 text-center">
          <p className="text-sm text-cream/70">
            © {new Date().getFullYear()} Social Factory CLG. A not-for-profit company limited by guarantee, CRO no. 796481.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
