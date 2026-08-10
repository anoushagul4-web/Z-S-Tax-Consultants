import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, ShieldCheck } from "lucide-react";

export default function Footer() {
  return (
    <footer
      style={{
        background: "#06111F",
        color: "#ffffff",
        borderTop: "1px solid rgba(255, 255, 255, 0.08)",
        paddingTop: "60px",
        paddingBottom: "30px",
        position: "relative",
        overflow: "hidden"
      }}
    >
      <div
        style={{
          maxWidth: "1320px",
          margin: "0 auto",
          padding: "0 24px"
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "40px",
            marginBottom: "50px"
          }}
        >
          {/* Brand Column */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
              <div
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "50%",
                  background: "#ffffff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "3px",
                  flexShrink: 0
                }}
              >
                <img
                  src="/zs_logo.png"
                  alt="Contact Z & S Tax & Audit Advisors Logo"
                  style={{ width: "100%", height: "100%", objectFit: "contain", borderRadius: "50%" }}
                />
              </div>
              <div>
                <h3 style={{ fontSize: "18px", fontWeight: 800, color: "#ffffff" }}>Z &amp; S Tax Consultants & Audit Advisors Consultants</h3>
                <p style={{ fontSize: "12px", color: "#4F8EF7", fontWeight: 600 }}>"Focused on Solutions."</p>
              </div>
            </div>
            <p style={{ color: "#cbd5e1", fontSize: "14px", lineHeight: 1.6, marginBottom: "20px" }}>
               tax consultancy and auditing firm offering taxation, financial auditing, and corporate compliance services for individuals, AOPs, and companies.
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#10b981", fontSize: "13px", fontWeight: 600 }}>
              <ShieldCheck size={16} />
              Managed by Zahid Khan
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontSize: "16px", fontWeight: 700, marginBottom: "20px", color: "#4F8EF7", letterSpacing: "0.02em" }}>
              Quick Navigation
            </h4>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "12px" }}>
              {[
                { name: "About Firm", path: "/about" },
                { name: "Manager Profile", path: "/founder" },
                { name: "Our Services", path: "/services" },
                { name: "Why Choose Us", path: "/why-choose-us" },
                { name: "Tax & Compliance Blog", path: "/blog" },
                { name: "Contact Office", path: "/contact" }
              ].map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    style={{
                      color: "#cbd5e1",
                      fontSize: "14px",
                      textDecoration: "none",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px"
                    }}
                    className="animated-link"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Services Portfolio */}
          <div>
            <h4 style={{ fontSize: "16px", fontWeight: 700, marginBottom: "20px", color: "#4F8EF7", letterSpacing: "0.02em" }}>
              Core Practice Areas
            </h4>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "12px", fontSize: "14px", color: "#cbd5e1" }}>
              <li>NTN Registration &amp; E-enrolment</li>
              <li>Annual Income Tax Returns (Individual, AOP, Company)</li>
              <li>Annual Wealth Statements</li>
              <li>Monthly Withholding Tax Returns</li>
              <li>Monthly Sales Tax &amp; KPRA Returns</li>
              <li>Audit of Financial Statements</li>
              <li>Composing, Printing &amp; Online Apply Services</li>
            </ul>
          </div>

          {/* Official Contact Details */}
          <div>
            <h4 style={{ fontSize: "16px", fontWeight: 700, marginBottom: "20px", color: "#4F8EF7", letterSpacing: "0.02em" }}>
              Office Location &amp; Contact
            </h4>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "16px", fontSize: "14px", color: "#cbd5e1" }}>
              <li style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                <MapPin size={18} color="#4F8EF7" style={{ marginTop: "2px", flexShrink: 0 }} />
                <span>Office #47, Ground Floor, Umar Plaza, College Chowk, Mardan</span>
              </li>
              <li style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                <Phone size={18} color="#4F8EF7" style={{ marginTop: "2px", flexShrink: 0 }} />
                <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                  <span>0335-9431595</span>
                  <span>0334-9431595</span>
                  <span>0313-0459370</span>
                </div>
              </li>
              <li style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <Mail size={18} color="#4F8EF7" style={{ flexShrink: 0 }} />
                <span>zahid.cds@gmail.com</span>
              </li>
            </ul>

          </div>
        </div>

        {/* Divider */}
        <div style={{ borderTop: "1px solid rgba(255, 255, 255, 0.08)", paddingTop: "24px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
          <p style={{ fontSize: "13px", color: "#94a3b8" }}>
            &copy; {new Date().getFullYear()} Z &amp; S Tax Consultants & Audit Advisors Consultants. All rights reserved. Managed by Zahid Khan.
          </p>
          <div style={{ display: "flex", gap: "20px", fontSize: "13px", color: "#cbd5e1" }}>
            <Link to="/contact" style={{ color: "#cbd5e1", textDecoration: "none" }}>Privacy Policy</Link>
            <span>•</span>
            <Link to="/contact" style={{ color: "#cbd5e1", textDecoration: "none" }}>Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
