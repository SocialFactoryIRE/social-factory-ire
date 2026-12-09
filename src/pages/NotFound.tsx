import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";

const links = [
  { to: "/", label: "Home" },
  { to: "/programming", label: "Programmes" },
  { to: "/back-the-building", label: "Back the Building" },
  { to: "/contact", label: "Contact" },
];

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-cream">
      <Seo title="Page not found — Social Factory" description="We can't find that page." path={location.pathname} />
      <Navbar />
      <main id="main" className="pt-32 pb-20">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <h1 className="mb-4 text-4xl md:text-5xl text-foreground">We can't find that page</h1>
          <p className="mb-6 text-lg text-ink-soft">It may have moved. Try one of these:</p>
          <ul className="flex flex-wrap justify-center gap-x-6">
            {links.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-ink underline underline-offset-4 font-medium min-h-[44px] inline-flex items-center">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default NotFound;
