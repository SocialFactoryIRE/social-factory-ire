import { useEffect, useRef, type ReactNode } from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import Seo from "@/components/Seo";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface SitePageProps {
  title: string;
  description: string;
  path: string;
  home?: boolean;
  children: ReactNode;
}

/** The frame every public page shares. */
const SitePage = ({ title, description, path, home = false, children }: SitePageProps) => {
  const main = useRef<HTMLElement>(null);
  const { hash } = useLocation();
  const type = useNavigationType();

  // After a click to a new page, screen readers and keyboards start at its heading.
  useEffect(() => {
    if (type !== "PUSH" || hash) return;
    const h1 = main.current?.querySelector("h1");
    if (!h1) return;
    h1.tabIndex = -1;
    h1.focus({ preventScroll: true });
    // Only when the page first shows, not on later clicks within it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <Seo title={title} description={description} path={path} />
      <Navbar />
      <div className="sfx">
        <main id="main" ref={main} tabIndex={-1} className={home ? undefined : "page"}>
          {children}
        </main>
      </div>
      <Footer />
    </>
  );
};

export default SitePage;
