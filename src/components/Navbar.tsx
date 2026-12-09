import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, User, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/social-factory-logo.jpg";
import { supabase } from "@/integrations/supabase/client";

const NAV_DOT_COLORS: Record<string, string> = {
  About: "#ffcd1a",
  Programmes: "#f9bb86",
  Evidence: "#1a9fd4",
  "Back the Building": "#00b389",
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setIsOpen(false);
    navigate("/");
  };

  useEffect(() => {
    const fetchProfile = async (userId: string) => {
      const { data } = await supabase.from("profiles").select("avatar_url").eq("user_id", userId).maybeSingle();
      setAvatarUrl(data?.avatar_url ?? null);
    };

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      const loggedIn = !!session?.user;
      setIsLoggedIn(loggedIn);
      if (loggedIn && session?.user?.id) fetchProfile(session.user.id);
      else setAvatarUrl(null);
    });
    supabase.auth.getSession().then(({ data: { session } }) => {
      const loggedIn = !!session?.user;
      setIsLoggedIn(loggedIn);
      if (loggedIn && session?.user?.id) fetchProfile(session.user.id);
    });
    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Nav links without Profile/Login, those are handled separately
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Programmes", path: "/programming" },
    { name: "Evidence", path: "/science" },
    { name: "Back the Building", path: "/back-the-building" },
    ...(!isLoggedIn ? [{ name: "Join", path: "/join" }] : []),
    ...(!isLoggedIn ? [{ name: "Log In", path: "/login" }] : []),
    { name: "Contact", path: "/contact" },
  ];

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:bg-ink focus:text-cream focus:px-4 focus:py-3 focus:rounded-full"
    >
      Skip to content
    </a>
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-cream/[0.92] backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <img src={logo} alt="Social Factory" width={48} height={48} decoding="async" className="h-12 w-12 rounded-full object-cover" />
            <span className="hidden min-[360px]:inline text-lg text-ink" style={{ fontFamily: "'Zodiak', serif" }}>Social Factory</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => {
              const isJoin = link.name === "Join";
              const isLogin = false;
              const dotColor = NAV_DOT_COLORS[link.name];
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative flex items-center gap-1.5 px-4 py-2 min-h-[44px] font-medium transition-all text-sm group whitespace-nowrap ${
                    isJoin || isLogin
                      ? "bg-green-deep text-white hover:bg-green rounded-full px-5"
                      : active
                        ? "text-foreground"
                        : "text-foreground/70 hover:text-foreground"
                  }`}
                >
                  {dotColor && (
                    <span
                      className="inline-block w-2 h-2 rounded-full flex-shrink-0"
                      style={{ backgroundColor: dotColor }}
                    />
                  )}
                  {link.name}
                  {!(isJoin || isLogin) && (
                    <span
                      className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-green transition-all duration-300 ${
                        active ? "w-3/4" : "w-0 group-hover:w-3/4"
                      }`}
                    />
                  )}
                </Link>
              );
            })}

            {/* Profile avatar + logout */}
            {isLoggedIn && (
              <div className="flex items-center gap-1 ml-2">
                <Link to="/profile" className="flex-shrink-0 hover:opacity-80 transition-opacity">
                  {avatarUrl ? (
                    <img
                      src={avatarUrl}
                      alt="Profile"
                      className="h-9 w-9 rounded-full object-cover border-2 border-green"
                    />
                  ) : (
                    <div className="h-9 w-9 rounded-full bg-green flex items-center justify-center">
                      <User aria-hidden="true" className="h-5 w-5 text-white" />
                    </div>
                  )}
                </Link>
                <button
                  onClick={handleLogout}
                  className="p-2 rounded-full text-foreground/60 hover:text-foreground hover:bg-cream transition-all"
                  title="Log out"
                  aria-label="Log out"
                >
                  <LogOut aria-hidden="true" className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>

          {/* Mobile: avatar + menu button */}
          <div className="flex md:hidden items-center gap-2">
            {isLoggedIn && (
              <Link to="/profile" className="flex-shrink-0">
                {avatarUrl ? (
                  <img
                    src={avatarUrl}
                    alt="Profile"
                    className="h-9 w-9 rounded-full object-cover border-2 border-green"
                  />
                ) : (
                  <div className="h-9 w-9 rounded-full bg-green flex items-center justify-center">
                    <User aria-hidden="true" className="h-5 w-5 text-white" />
                  </div>
                )}
              </Link>
            )}
            <Button
              variant="ghost"
              size="icon"
              className="h-11 w-11"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
            >
              {isOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div id="mobile-menu" className="md:hidden pb-4 space-y-1 bg-cream shadow-lg rounded-b-2xl px-2">
            {navLinks.map((link) => {
              const isJoin = link.name === "Join";
              const dotColor = NAV_DOT_COLORS[link.name];
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center gap-2 px-5 py-3 rounded-full font-medium text-base transition-all ${
                    isJoin
                      ? "bg-green-deep text-white hover:bg-green"
                      : active
                        ? "text-foreground"
                        : "text-foreground/70 hover:text-foreground"
                  }`}
                >
                  {dotColor && (
                    <span
                      className="inline-block w-2 h-2 rounded-full flex-shrink-0"
                      style={{ backgroundColor: dotColor }}
                    />
                  )}
                  {link.name}
                </Link>
              );
            })}
            {isLoggedIn && (
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-5 py-3 rounded-full font-medium text-base text-foreground/70 hover:text-foreground transition-all w-full"
              >
                <LogOut aria-hidden="true" className="h-4 w-4" />
                Log Out
              </button>
            )}
          </div>
        )}
      </div>
    </nav>
    </>
  );
};

export default Navbar;
