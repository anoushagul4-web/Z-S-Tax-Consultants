import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, CheckCircle2 } from "lucide-react";

export default function Founder() {
  return (
    <div style={{ background: "#06111F", color: "#ffffff", paddingBottom: "100px" }}>
      {/* Header */}
      <section style={{ padding: "80px 24px 60px 24px", background: "radial-gradient(ellipse at top, #0B1728 0%, #06111F 100%)", textAlign: "center" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <div style={{ fontSize: "13px", fontWeight: 700, color: "#4F8EF7", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "12px" }}>
            Management Profile
          </div>
          <h1 style={{ fontSize: "clamp(32px, 4vw, 48px)", fontWeight: 800, marginBottom: "20px", color: "#ffffff" }}>
            Zahid Khan — Manager &amp; Lead Consultant
          </h1>
          <p style={{ fontSize: "17px", color: "#cbd5e1", lineHeight: 1.6 }}>
            Principal Director of Z &amp; S Tax Consultants & Audit Advisors, leading taxation, auditing, and corporate compliance services.
          </p>
        </div>
      </section>

      <div style={{ maxWidth: "1200px", margin: "60px auto 0 auto", padding: "0 24px" }}>
        <div className="card-primary" style={{ padding: "50px", borderRadius: "20px", background: "#132238", border: "1px solid rgba(255, 255, 255, 0.08)", boxShadow: "0 18px 45px rgba(0,0,0,0.35)" }}>
          <div style={{ display: "grid", gridTemplateColumns: "320px 1fr", gap: "48px", alignItems: "flex-start" }} className="responsive-founder">
            
            {/* Left Side Studio Style Portrait Frame */}
            <div style={{ textAlign: "center" }}>
              <div
                style={{
                  position: "relative",
                  borderRadius: "20px",
                  padding: "6px",
                  background: "linear-gradient(135deg, #4F8EF7, #2563EB, #38BDF8)",
                  boxShadow: "0 0 30px rgba(79, 142, 247, 0.3)",
                  marginBottom: "24px"
                }}
              >
                <img
                  src="/zahid_khan.jpg"
                  alt="Zahid Khan - Manager Contact Z & S Tax Consultants & Audit Advisors"
                  style={{
                    width: "100%",
                    height: "360px",
                    objectFit: "cover",
                    borderRadius: "16px",
                    display: "block"
                  }}
                />
              </div>

              <h3 style={{ fontSize: "24px", fontWeight: 800, color: "#ffffff", marginBottom: "4px" }}>Zahid Khan</h3>
              <p style={{ fontSize: "14px", color: "#4F8EF7", fontWeight: 700, marginBottom: "4px" }}>Manager &amp; Lead Tax Consultant</p>
              <p style={{ fontSize: "12px", color: "#94a3b8" }}>Z &amp; S Tax Consultants & Audit Advisors</p>
            </div>

            {/* Right Side Leadership Details */}
            <div>
              <div style={{ fontSize: "13px", color: "#38BDF8", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "8px" }}>
                Executive Biography &amp; Practice Scope
              </div>
              <h2 style={{ fontSize: "30px", fontWeight: 800, color: "#ffffff", marginBottom: "18px" }}>
                "Focused on Solutions."
              </h2>

              <p style={{ color: "#cbd5e1", fontSize: "16px", lineHeight: 1.7, marginBottom: "20px" }}>
                <strong>Zahid Khan</strong> manages <strong>Z &amp; S Tax Consultants & Audit Advisors</strong>, a tax consultancy and auditing firm based in Mardan. Under his leadership, the firm delivers end-to-end statutory compliance, financial auditing, and taxation services for individuals, Associations of Persons (AOPs), and incorporated companies.
              </p>

              {/* Core Services Scope List */}
              <div style={{ background: "#1C3556", border: "1px solid rgba(255,255,255,0.08)", padding: "24px", borderRadius: "18px", marginBottom: "28px" }}>
                <h4 style={{ fontSize: "16px", fontWeight: 700, color: "#4F8EF7", marginBottom: "14px" }}>Core Expertise &amp; Services Managed:</h4>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }} className="mobile-column-stack">
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "14px", color: "#ffffff" }}>
                    <CheckCircle2 size={16} color="#10b981" /> NTN Registration &amp; E-enrolment
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "14px", color: "#ffffff" }}>
                    <CheckCircle2 size={16} color="#10b981" /> Annual Income Tax Returns
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "14px", color: "#ffffff" }}>
                    <CheckCircle2 size={16} color="#10b981" /> Annual Wealth Statements
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "14px", color: "#ffffff" }}>
                    <CheckCircle2 size={16} color="#10b981" /> Monthly Withholding Tax Returns
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "14px", color: "#ffffff" }}>
                    <CheckCircle2 size={16} color="#10b981" /> Monthly Sales Tax &amp; KPRA Returns
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "14px", color: "#ffffff" }}>
                    <CheckCircle2 size={16} color="#10b981" /> Audit of Financial Statements
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "14px", color: "#ffffff" }}>
                    <CheckCircle2 size={16} color="#10b981" /> Composing, Printing &amp; Online Apply
                  </div>
                </div>
              </div>

              {/* Official Contact Info Box */}
              <div style={{ background: "#06111F", border: "1px solid rgba(255, 255, 255, 0.08)", padding: "20px 24px", borderRadius: "16px", marginBottom: "32px" }}>
                <h4 style={{ fontSize: "15px", fontWeight: 700, color: "#ffffff", marginBottom: "12px" }}>Direct Contact Details:</h4>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "14px", color: "#cbd5e1" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <Phone size={16} color="#4F8EF7" /> <strong style={{ color: "#ffffff" }}>Phone Numbers:</strong> 0335-9431595 / 0334-9431595 / 0313-0459370
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <Mail size={16} color="#4F8EF7" /> <strong style={{ color: "#ffffff" }}>Email:</strong> zahid.cds@gmail.com
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <MapPin size={16} color="#4F8EF7" /> <strong style={{ color: "#ffffff" }}>Office:</strong> Office #47, Ground Floor, Umar Plaza, College Chowk, Mardan
                  </div>
                </div>
              </div>

              <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
                <Link to="/contact" className="btn btn-primary" style={{ padding: "12px 24px" }}>
                  <Phone size={18} /> Get Consultation
                </Link>
                <Link to="/contact" className="btn btn-outline" style={{ padding: "12px 24px" }}>
                  Contact Office
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <style>{`@media(max-width:900px){.responsive-founder{grid-template-columns:1fr !important; text-align:center;}}`}</style>
    </div>
  );
}
