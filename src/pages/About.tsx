import { Link } from "react-router-dom";
import { CheckCircle2, ArrowRight } from "lucide-react";

export default function About() {
  return (
    <div style={{ background: "#06111F", color: "#ffffff", paddingBottom: "100px" }}>
      {/* Header */}
      <section style={{ padding: "80px 24px 60px 24px", background: "radial-gradient(ellipse at top, #0B1728 0%, #06111F 100%)", textAlign: "center" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <div style={{ fontSize: "13px", fontWeight: 700, color: "#4F8EF7", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "12px" }}>
            About Z &amp; S Tax Consultants & Audit Advisors Consultants
          </div>
          <h1 style={{ fontSize: "clamp(32px, 4vw, 48px)", fontWeight: 800, marginBottom: "20px", color: "#ffffff" }}>
            Focused on Solutions for Tax, Audit &amp; Compliance
          </h1>
          <p style={{ fontSize: "17px", color: "#cbd5e1", lineHeight: 1.6 }}>
            Providing comprehensive taxation, auditing, and corporate compliance services for individuals, AOPs, and incorporated companies.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div style={{ maxWidth: "1200px", margin: "60px auto 0 auto", padding: "0 24px" }}>
        {/* Story Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "50px", alignItems: "center", marginBottom: "80px" }} className="mobile-column-stack">
          <div>
            <h2 style={{ fontSize: "30px", fontWeight: 800, marginBottom: "20px", color: "#ffffff" }}>
              Our Firm &amp; Core Practice
            </h2>
            <p style={{ color: "#cbd5e1", fontSize: "16px", lineHeight: 1.7, marginBottom: "16px" }}>
              <strong>Z &amp; S Tax Consultants & Audit Advisors Consultants</strong> is a dedicated tax consultancy and financial auditing firm operating under the slogan <em>"Focused on Solutions."</em>
            </p>
            <p style={{ color: "#cbd5e1", fontSize: "16px", lineHeight: 1.7, marginBottom: "24px" }}>
              Managed by <strong>Zahid Khan</strong>, our firm serves individuals, Associations of Persons (AOPs), and incorporated companies. We handle complete NTN registrations, e-enrolments, annual income tax return filing, annual wealth statement reconciliations, monthly withholding tax returns, monthly sales tax, and KPRA returns, alongside financial statement auditing.
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "36px" }}>
              <div style={{ background: "#132238", border: "1px solid rgba(255, 255, 255, 0.08)", padding: "18px 24px", borderRadius: "16px", boxShadow: "0 18px 45px rgba(0,0,0,0.35)" }}>
                <div style={{ fontSize: "24px", fontWeight: 800, color: "#4F8EF7" }}>FBR &amp; KPRA</div>
                <div style={{ fontSize: "13px", color: "#cbd5e1" }}>Registered Practice</div>
              </div>
              <div style={{ background: "#1C3556", border: "1px solid rgba(255, 255, 255, 0.08)", padding: "18px 24px", borderRadius: "16px", boxShadow: "0 18px 45px rgba(0,0,0,0.35)" }}>
                <div style={{ fontSize: "24px", fontWeight: 800, color: "#38BDF8" }}>Audit &amp; Tax</div>
                <div style={{ fontSize: "13px", color: "#cbd5e1" }}>Complete Solutions</div>
              </div>
            </div>
          </div>

          <div className="card-primary" style={{ padding: "40px", borderRadius: "20px", background: "#132238", border: "1px solid rgba(255, 255, 255, 0.08)", boxShadow: "0 18px 45px rgba(0,0,0,0.35)" }}>
            <h3 style={{ fontSize: "22px", fontWeight: 700, marginBottom: "20px", color: "#ffffff" }}>
              Our Core Services Scope
            </h3>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "16px" }}>
              <li style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                <CheckCircle2 size={20} color="#10b981" style={{ marginTop: "2px", flexShrink: 0 }} />
                <div>
                  <strong style={{ color: "#ffffff" }}>NTN Registration &amp; E-enrolment:</strong> Swift e-enrolment and NTN issuance for individuals, AOPs, and companies.
                </div>
              </li>
              <li style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                <CheckCircle2 size={20} color="#10b981" style={{ marginTop: "2px", flexShrink: 0 }} />
                <div>
                  <strong style={{ color: "#ffffff" }}>Annual Income Tax &amp; Wealth:</strong> Complete preparation and filing of annual tax returns and reconciled wealth statements.
                </div>
              </li>
              <li style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                <CheckCircle2 size={20} color="#10b981" style={{ marginTop: "2px", flexShrink: 0 }} />
                <div>
                  <strong style={{ color: "#ffffff" }}>Monthly Withholding, Sales Tax &amp; KPRA:</strong> Timely preparation and online filing of monthly tax statements.
                </div>
              </li>
              <li style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                <CheckCircle2 size={20} color="#10b981" style={{ marginTop: "2px", flexShrink: 0 }} />
                <div>
                  <strong style={{ color: "#ffffff" }}>Financial Audit &amp; Documentation:</strong> Financial statement audits, balance sheet compilation, composing, printing, and online apply services.
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Manager Card */}
        <div className="card-highlight" style={{ padding: "40px", borderRadius: "20px", background: "#1C3556", border: "1px solid rgba(255, 255, 255, 0.08)", boxShadow: "0 18px 45px rgba(0,0,0,0.35)", marginBottom: "60px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "120px 1fr", gap: "24px", alignItems: "center" }} className="mobile-column-stack">
            <img
              src="/zahid_khan.jpg"
              alt="Zahid Khan"
              style={{
                width: "110px",
                height: "110px",
                borderRadius: "50%",
                objectFit: "cover",
                border: "3px solid #4F8EF7",
                boxShadow: "0 0 20px rgba(79, 142, 247, 0.4)"
              }}
            />
            <div>
              <h3 style={{ fontSize: "24px", fontWeight: 800, color: "#ffffff" }}>Zahid Khan</h3>
              <p style={{ fontSize: "14px", color: "#4F8EF7", fontWeight: 600, marginBottom: "8px" }}>Manager &amp; Lead Consultant</p>
              <p style={{ fontSize: "14px", color: "#cbd5e1" }}>
                Conveniently located at Office #47, Ground Floor, Umar Plaza, College Chowk, Mardan. Dedicated to delivering trustworthy and efficient financial, auditing, and tax compliance services.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div style={{ textAlign: "center" }}>
          <Link to="/contact" className="btn btn-primary" style={{ padding: "14px 32px" }}>
            Contact Manager Zahid Khan <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </div>
  );
}
