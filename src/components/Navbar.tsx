import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import "@/styles/site.css";

const pages = [
  { name: "About", path: "/about" },
  { name: "Evidence", path: "/science" },
  { name: "Governance", path: "/governance" },
];

const Navbar = () => {
  const [loggedIn, setLoggedIn] = useState(false);
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLDetailsElement>(null);
  const { key } = useLocation();

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, session) => setLoggedIn(!!session?.user));
    supabase.auth.getSession().then(({ data: { session } }) => setLoggedIn(!!session?.user));
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => setOpen(false), [key]);

  useEffect(() => {
    if (!open) return;
    const outside = (e: Event) => {
      if (!menu.current?.contains(e.target as Node)) setOpen(false);
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      menu.current?.querySelector("summary")?.focus();
    };
    document.addEventListener("click", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("click", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  const items = [
    ...pages,
    loggedIn ? { name: "My account", path: "/town-hall" } : { name: "Join", path: "/join" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <div className="sfx sfx-bar">
      <a className="skip" href="#main">Skip to content</a>
      <header className="top">
        <Link className="brand" to="/" aria-label="Social Factory, home">
          <img src="/site/logo.svg" alt="" width={40} height={48} />
          <span>Social Factory</span>
        </Link>
        <nav aria-label="Main">
          {items.map((i) => (
            <NavLink key={i.path} to={i.path}>{i.name}</NavLink>
          ))}
        </nav>
        <Link className="btn small" to="/#briefing" aria-label="Ask for the briefing">
          <span className="lg">Ask for the briefing</span>
          <span className="sm">Briefing</span>
        </Link>
        <details className="menu" ref={menu} open={open}>
          <summary onClick={(e) => { e.preventDefault(); setOpen(!open); }}>Menu</summary>
          <ul>
            {items.map((i) => (
              <li key={i.path}><NavLink to={i.path} onClick={() => setOpen(false)}>{i.name}</NavLink></li>
            ))}
            <li><Link to="/#briefing" onClick={() => setOpen(false)}>Ask for the briefing</Link></li>
          </ul>
        </details>
      </header>
    </div>
  );
};

export default Navbar;
