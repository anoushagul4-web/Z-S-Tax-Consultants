import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Founder", path: "/founder" },
    { name: "Services", path: "/services" },
    { name: "Why Choose Us", path: "/why-choose-us" },
    { name: "Blog", path: "/blog" },
    { name: "Contact", path: "/contact" }
  ];

  return (
    <>
      <header
        style={{
          position: "sticky",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          transition: "all 0.3s ease",
          background: scrolled
            ? "rgba(6, 17, 31, 0.96)"
            : "rgba(6, 17, 31, 0.88)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
          boxShadow: scrolled ? "0 10px 30px rgba(0, 0, 0, 0.5)" : "none"
        }}
      >
        <div
          style={{
            maxWidth: "1320px",
            margin: "0 auto",
            padding: "14px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between"
          }}
        >
          {/* Brand Logo & Name */}
          <Link
            to="/"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              textDecoration: "none"
            }}
          >
            {/* Circular High-Res Logo */}
            <div
              style={{
                width: "52px",
                height: "52px",
                borderRadius: "50%",
                background: "#ffffff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "2px",
                boxShadow: "0 0 15px rgba(79, 142, 247, 0.3)",
                flexShrink: 0,
                overflow: "hidden"
              }}
            >
              <img
                src="/zs_logo.png"
                alt="Z & S Tax Consultants & Audit Advisors Logo"
                style={{ width: "100%", height: "100%", objectFit: "contain", borderRadius: "50%" }}
              />
            </div>
            <div>
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "19px",
                  fontWeight: 800,
                  color: "#ffffff",
                  letterSpacing: "-0.01em",
                  lineHeight: 1.1
                }}
              >
                Z &amp; S <span style={{ color: "#4F8EF7" }}> Tax Consultants & Audit Advisors</span>
              </div>
              <div
                style={{
                  fontSize: "11px",
                  fontWeight: 600,
                  color: "#cbd5e1",
                  letterSpacing: "0.06em",
                  marginTop: "2px"
                }}
              >
                "Focused on Solutions."
              </div>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav
            style={{
              display: "flex",
              alignItems: "center",
              gap: "24px",
              marginLeft: "auto"
            }}
            className="desktop-only-flex"
          >
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  style={{
                    color: isActive ? "#4F8EF7" : "#cbd5e1",
                    fontSize: "14px",
                    fontWeight: isActive ? 700 : 500,
                    textDecoration: "none",
                    position: "relative",
                    padding: "6px 0",
                    transition: "all 0.2s ease",
                    whiteSpace: "nowrap"
                  }}
                  className="animated-link"
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              display: "none",
              background: "transparent",
              border: "none",
              color: "#ffffff",
              cursor: "pointer",
              padding: "8px"
            }}
            className="mobile-hamburger-btn"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div
            style={{
              background: "#06111F",
              backdropFilter: "blur(20px)",
              borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
              padding: "20px 24px",
              display: "flex",
              flexDirection: "column",
              gap: "14px",
              animation: "fadeIn 0.3s ease forwards"
            }}
          >
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  color: location.pathname === link.path ? "#4F8EF7" : "#ffffff",
                  fontSize: "16px",
                  fontWeight: 600,
                  textDecoration: "none",
                  padding: "8px 0",
                  borderBottom: "1px solid rgba(255, 255, 255, 0.05)"
                }}
              >
                {link.name}
              </Link>
            ))}
          </div>
        )}

        <style>{`
          @media (max-width: 1024px) {
            .desktop-only-flex {
              display: none !important;
            }
            .mobile-hamburger-btn {
              display: flex !important;
            }
          }
        `}</style>
      </header>
    </>
  );
}
