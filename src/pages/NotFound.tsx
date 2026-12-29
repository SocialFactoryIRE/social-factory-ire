import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import SitePage from "@/components/SitePage";

const NotFound = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", pathname);
  }, [pathname]);

  return (
    <SitePage title="Page not found | Social Factory" description="We can’t find that page." path={pathname}>
      <section className="open peach"><div className="in">
        <h1 tabIndex={-1}>Where did it go?</h1>
        <p className="dot green">That page isn’t here</p>
        <p className="say">It may have moved. <Link to="/">Start from the homepage</Link> or <Link to="/contact">ask us</Link>.</p>
      </div></section>
    </SitePage>
  );
};

export default NotFound;
