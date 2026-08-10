import { useState } from "react";
import { Link } from "react-router-dom";
import { 
  Send,
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  FileText, 
  Award, 
  Sparkles,
  ChevronRight,
  Phone,
  Printer
} from "lucide-react";
import ServiceRequestModal from "../components/ServiceRequestModal";

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalService, setModalService] = useState("NTN Registration & E-enrolment");

  const openConsultationModal = (serviceName?: string) => {
    if (serviceName) setModalService(serviceName);
    setModalOpen(true);
  };

  return (
    <div style={{ background: "#06111F", color: "#ffffff", overflowX: "hidden" }}>
      {/* HERO SECTION */}
      <section
        style={{
          minHeight: "calc(100vh - 80px)",
          position: "relative",
          display: "flex",
          alignItems: "center",
          padding: "80px 24px 100px 24px",
          background: "radial-gradient(ellipse at top, #0B1728 0%, #06111F 70%, #030812 100%)"
        }}
      >
        {/* Soft Radial Glow Blobs */}
        <div
          style={{
            position: "absolute",
            top: "5%",
            left: "5%",
            width: "600px",
            height: "400px",
            background: "radial-gradient(circle, rgba(79, 142, 247, 0.12) 0%, transparent 65%)",
            pointerEvents: "none"
          }}
          className="animate-pulse-glow"
        />

        <div
          style={{
            position: "absolute",
            bottom: "5%",
            right: "5%",
            width: "600px",
            height: "400px",
            background: "radial-gradient(circle, rgba(56, 189, 248, 0.08) 0%, transparent 65%)",
            pointerEvents: "none"
          }}
          className="animate-pulse-glow"
        />

        <div
          style={{
            maxWidth: "1320px",
            margin: "0 auto",
            width: "100%",
            position: "relative",
            zIndex: 2,
            display: "grid",
            gridTemplateColumns: "1.15fr 0.85fr",
            gap: "50px",
            alignItems: "center"
          }}
          className="hero-grid"
        >
          {/* Hero Left Text */}
          <div className="animate-fade-in">
            {/* Tagline Badge */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "6px 18px",
                borderRadius: "50px",
                background: "rgba(79, 142, 247, 0.12)",
                border: "1px solid rgba(79, 142, 247, 0.3)",
                color: "#4F8EF7",
                fontSize: "13px",
                fontWeight: 700,
                marginBottom: "24px"
              }}
            >
              <Sparkles size={16} />
              Z &amp; S Tax Consultants & Audit Advisors — "Focused on Solutions."
            </div>

            {/* Headline */}
            <h1
              style={{
                fontSize: "clamp(38px, 4.8vw, 62px)",
                fontWeight: 800,
                lineHeight: 1.12,
                letterSpacing: "-0.03em",
                color: "#ffffff",
                marginBottom: "24px"
              }}
            >
              <span style={{ color: "#ffffff" }}>Tax</span>,{" "}
              <span style={{ color: "#38BDF8" }}>Finance</span> &amp;{" "}
              <span className="gradient-text">Business Consultancy &amp; Audit</span>
            </h1>

            <p
              style={{
                fontSize: "18px",
                color: "#cbd5e1",
                lineHeight: 1.65,
                maxWidth: "640px",
                marginBottom: "36px"
              }}
            >
              Comprehensive tax filing, financial auditing, wealth statement reconciliation, and corporate compliance services for individuals, AOPs, and companies in Mardan and across Pakistan. Managed by <strong>Zahid Khan</strong>.
            </p>

            {/* CTAs */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "16px",
                flexWrap: "wrap",
                marginBottom: "44px"
              }}
            >
              <button 
                onClick={() => openConsultationModal()} 
                className="btn btn-primary" 
                style={{ padding: "14px 28px", fontSize: "16px" }}
              >
                <Send size={18} />
                Get Consultation
              </button>

              <Link to="/services" className="btn btn-secondary" style={{ padding: "14px 28px", fontSize: "16px" }}>
                Explore Practice Areas
                <ArrowRight size={18} />
              </Link>
            </div>

            {/* Highlights */}
            <div style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#cbd5e1", fontSize: "14px" }}>
                <CheckCircle2 size={16} color="#10b981" /> FBR &amp; KPRA Compliance
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#cbd5e1", fontSize: "14px" }}>
                <CheckCircle2 size={16} color="#10b981" /> Financial Statement Audits
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#cbd5e1", fontSize: "14px" }}>
                <CheckCircle2 size={16} color="#10b981" /> Live Status Tracking
              </div>
            </div>
          </div>

          {/* Hero Right Visual Card Grid */}
          <div style={{ position: "relative" }} className="animate-float">
            <div
              className="card-primary"
              style={{
                background: "#132238",
                border: "1px solid rgba(255,255,255,0.08)",
                padding: "36px",
                borderRadius: "20px",
                boxShadow: "0 18px 45px rgba(0,0,0,0.35)"
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "28px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <img src="/zs_logo.png" alt="Z&S Logo" style={{ width: "40px", height: "40px", borderRadius: "50%", background: "#ffffff", padding: "2px" }} />
                  <div>
                    <h3 style={{ fontSize: "18px", fontWeight: 800, color: "#ffffff" }}>Z &amp; S Filing Portal</h3>
                    <p style={{ fontSize: "12px", color: "#94a3b8" }}>Live Filing &amp; Audit Operations</p>
                  </div>
                </div>
                <span className="badge badge-active">Active System</span>
              </div>

              {/* 4 Stat Cards */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "16px"
                }}
              >
                <div
                  className="card-primary"
                  style={{
                    background: "#132238",
                    border: "1px solid rgba(255,255,255,0.08)",
                    padding: "20px",
                    borderRadius: "20px",
                    boxShadow: "0 18px 45px rgba(0,0,0,0.35)"
                  }}
                >
                  <div style={{ fontSize: "30px", fontWeight: 800, color: "#4F8EF7", marginBottom: "4px" }}>100%</div>
                  <div style={{ fontSize: "13px", color: "#ffffff", fontWeight: 700 }}>FBR Active Status</div>
                  <div style={{ fontSize: "11px", color: "#cbd5e1", marginTop: "2px" }}>ATL List Filing</div>
                </div>

                <div
                  className="card-highlight"
                  style={{
                    background: "#1C3556",
                    border: "1px solid rgba(255,255,255,0.08)",
                    padding: "20px",
                    borderRadius: "20px",
                    boxShadow: "0 18px 45px rgba(0,0,0,0.35)"
                  }}
                >
                  <div style={{ fontSize: "30px", fontWeight: 800, color: "#38BDF8", marginBottom: "4px" }}>AOP &amp; Co.</div>
                  <div style={{ fontSize: "13px", color: "#ffffff", fontWeight: 700 }}>Tax Returns</div>
                  <div style={{ fontSize: "11px", color: "#cbd5e1", marginTop: "2px" }}>Annual Statements</div>
                </div>

                <div
                  className="card-highlight"
                  style={{
                    background: "#1C3556",
                    border: "1px solid rgba(255,255,255,0.08)",
                    padding: "20px",
                    borderRadius: "20px",
                    boxShadow: "0 18px 45px rgba(0,0,0,0.35)"
                  }}
                >
                  <div style={{ fontSize: "30px", fontWeight: 800, color: "#38BDF8", marginBottom: "4px" }}>KPRA</div>
                  <div style={{ fontSize: "13px", color: "#ffffff", fontWeight: 700 }}>Sales Tax Returns</div>
                  <div style={{ fontSize: "11px", color: "#cbd5e1", marginTop: "2px" }}>Monthly Compliance</div>
                </div>

                <div
                  className="card-primary"
                  style={{
                    background: "#132238",
                    border: "1px solid rgba(255,255,255,0.08)",
                    padding: "20px",
                    borderRadius: "20px",
                    boxShadow: "0 18px 45px rgba(0,0,0,0.35)"
                  }}
                >
                  <div style={{ fontSize: "30px", fontWeight: 800, color: "#10b981", marginBottom: "4px" }}>Audit</div>
                  <div style={{ fontSize: "13px", color: "#ffffff", fontWeight: 700 }}>Financial Statements</div>
                  <div style={{ fontSize: "11px", color: "#cbd5e1", marginTop: "2px" }}>Certified Reports</div>
                </div>
              </div>

              {/* Contact Quick Call Card */}
              <div
                style={{
                  marginTop: "20px",
                  padding: "16px",
                  borderRadius: "16px",
                  background: "#1C3556",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between"
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <Phone size={20} color="#4F8EF7" />
                  <div>
                    <div style={{ fontSize: "13px", color: "#ffffff", fontWeight: 700 }}>Manager: Zahid Khan</div>
                    <div style={{ fontSize: "12px", color: "#cbd5e1" }}>0335-9431595 / 0334-9431595</div>
                  </div>
                </div>
                <Link to="/contact" style={{ color: "#4F8EF7", fontSize: "13px", fontWeight: 600, textDecoration: "none" }}>
                  Call Office &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* METRICS & SERVICES BAR */}
      <section style={{ padding: "50px 24px", background: "#0B1728", borderTop: "1px solid rgba(255,255,255,0.08)", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        <div style={{ maxWidth: "1320px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "24px" }}>
          {[
            { icon: FileText, label: "NTN Registration", sub: "Individual, AOP & Company", color: "#4F8EF7" },
            { icon: ShieldCheck, label: "Income & Sales Tax", sub: "Annual & Monthly Returns", color: "#38BDF8" },
            { icon: Award, label: "Financial Audits", sub: "Certified Balance Sheets", color: "#4F8EF7" },
            { icon: Printer, label: "Composing & Printing", sub: "Online Apply & Documentation", color: "#38BDF8" }
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="card-primary" style={{ display: "flex", alignItems: "center", gap: "16px", background: "#132238", borderRadius: "20px", border: "1px solid rgba(255,255,255,0.08)", boxShadow: "0 18px 45px rgba(0,0,0,0.35)" }}>
                <div style={{ width: "48px", height: "48px", borderRadius: "50%", background: "#1C3556", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, border: "1px solid rgba(255,255,255,0.08)" }}>
                  <Icon size={24} color={item.color} />
                </div>
                <div>
                  <div style={{ fontSize: "16px", fontWeight: 800, color: "#ffffff" }}>{item.label}</div>
                  <div style={{ fontSize: "13px", color: "#cbd5e1" }}>{item.sub}</div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ABOUT FIRM PREVIEW */}
      <section style={{ padding: "100px 24px", background: "#06111F" }}>
        <div style={{ maxWidth: "1320px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "60px", alignItems: "center" }} className="responsive-2col">
          <div>
            <div style={{ fontSize: "13px", fontWeight: 700, color: "#4F8EF7", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "12px" }}>
              About Z &amp; S Tax Consultants & Audit Advisors
            </div>
            <h2 style={{ fontSize: "36px", fontWeight: 800, marginBottom: "20px", color: "#ffffff", lineHeight: 1.2 }}>
            Tax Consultancy &amp; Auditing Firm
            </h2>
            <p style={{ color: "#cbd5e1", fontSize: "16px", lineHeight: 1.7, marginBottom: "20px" }}>
              <strong>Z &amp; S Tax Consultants & Audit Advisors</strong> operates under the slogan <em>"Focused on Solutions."</em> We deliver a comprehensive range of taxation, auditing, and corporate compliance services tailored for individuals, Associations of Persons (AOPs), and incorporated companies.
            </p>
            <p style={{ color: "#cbd5e1", fontSize: "16px", lineHeight: 1.7, marginBottom: "32px" }}>
              From initial NTN registration and e-enrolment to complex annual wealth statement reconciliations, monthly withholding tax filings, monthly sales tax, and KPRA returns, our firm ensures 100% statutory compliance. Additionally, we offer composing, printing, and online apply services to assist clients with complete documentation.
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "36px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "15px", color: "#ffffff" }}>
                <CheckCircle2 size={18} color="#10b981" /> NTN Registration &amp; E-enrolment
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "15px", color: "#ffffff" }}>
                <CheckCircle2 size={18} color="#10b981" /> Annual Income Tax &amp; Wealth
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "15px", color: "#ffffff" }}>
                <CheckCircle2 size={18} color="#10b981" /> Monthly Sales Tax &amp; KPRA
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "15px", color: "#ffffff" }}>
                <CheckCircle2 size={18} color="#10b981" /> Audit of Financial Statements
              </div>
            </div>

            <Link to="/about" className="btn btn-primary">
              Learn More About Our Firm <ArrowRight size={16} />
            </Link>
          </div>

          <div className="card-primary" style={{ padding: "40px", borderRadius: "20px", background: "#132238", border: "1px solid rgba(255, 255, 255, 0.08)", boxShadow: "0 18px 45px rgba(0,0,0,0.35)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "18px", marginBottom: "24px" }}>
              <img
                src="/zahid_khan.jpg"
                alt="Zahid Khan"
                style={{
                  width: "90px",
                  height: "90px",
                  borderRadius: "50%",
                  objectFit: "cover",
                  border: "3px solid #4F8EF7",
                  boxShadow: "0 0 25px rgba(79, 142, 247, 0.4)"
                }}
              />
              <div>
                <h3 style={{ fontSize: "22px", fontWeight: 800, color: "#ffffff" }}>Zahid Khan</h3>
                <p style={{ fontSize: "14px", color: "#4F8EF7", fontWeight: 600 }}>Manager &amp; Principal Consultant</p>
                <p style={{ fontSize: "12px", color: "#cbd5e1", marginTop: "2px" }}>Z &amp; S Tax Consultants & Audit Advisors</p>
              </div>
            </div>

            <p style={{ color: "#cbd5e1", fontSize: "15px", lineHeight: 1.7, marginBottom: "24px", fontStyle: "italic" }}>
              "Our slogan 'Focused on Solutions' represents our unwavering commitment to providing fast, transparent, and accurate financial and taxation solutions for every client."
            </p>

            <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: "20px", display: "flex", flexDirection: "column", gap: "8px", fontSize: "14px", color: "#cbd5e1" }}>
              <div><strong style={{ color: "#ffffff" }}>Office Location:</strong> Office #47, Ground Floor, Umar Plaza, College Chowk, Mardan</div>
              <div><strong style={{ color: "#ffffff" }}>Contact Numbers:</strong> 0335-9431595, 0334-9431595, 0313-0459370</div>
              <div><strong style={{ color: "#ffffff" }}>Email:</strong> zahid.cds@gmail.com</div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES OVERVIEW SECTION */}
      <section style={{ padding: "100px 24px", background: "#0B1728" }}>
        <div style={{ maxWidth: "1320px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", maxWidth: "700px", margin: "0 auto 60px auto" }}>
            <div style={{ fontSize: "13px", fontWeight: 700, color: "#4F8EF7", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "12px" }}>
              Practice Portfolio
            </div>
            <h2 style={{ fontSize: "36px", fontWeight: 800, marginBottom: "16px", color: "#ffffff" }}>
              Our Specialized Services
            </h2>
            <p style={{ color: "#cbd5e1", fontSize: "16px" }}>
              Comprehensive taxation, financial auditing, and documentation services for individuals, AOPs, and incorporated businesses.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "28px" }}>
            {[
              {
                title: "NTN Registration & E-enrolment",
                desc: "Quick registration of National Tax Number (NTN) and FBR IRIS e-enrolment for individuals, AOPs, and companies.",
                badge: "Taxation",
                cardClass: "card-primary",
                cardBg: "#101F34"
              },
              {
                title: "Annual Income Tax Returns",
                desc: "Preparation and filing of annual income tax returns for salaried persons, business individuals, AOPs, and corporate entities.",
                badge: "Taxation",
                cardClass: "card-highlight",
                cardBg: "#162A43"
              },
              {
                title: "Annual Wealth Statements",
                desc: "Complete wealth statement preparation and asset reconciliation for individuals, business partners, and directors.",
                badge: "Compliance",
                cardClass: "card-primary",
                cardBg: "#101F34"
              },
              {
                title: "Monthly Withholding Tax Returns",
                desc: "Filing monthly withholding tax statements under Section 165 of the Income Tax Ordinance.",
                badge: "Monthly",
                cardClass: "card-highlight",
                cardBg: "#162A43"
              },
              {
                title: "Monthly Sales Tax & KPRA Returns",
                desc: "FBR Sales Tax & Khyber Pakhtunkhwa Revenue Authority (KPRA) monthly returns preparation and submission.",
                badge: "Sales Tax",
                cardClass: "card-primary",
                cardBg: "#101F34"
              },
              {
                title: "Audit of Financial Statements",
                desc: "Independent auditing of financial statements, balance sheet compilation, and statutory audit reports for banks and regulators.",
                badge: "Auditing",
                cardClass: "card-highlight",
                cardBg: "#162A43"
              },
              {
                title: "Composing, Printing & Online Apply",
                desc: "Full documentation support including legal composing, printing, e-filing, and online application submissions for clients.",
                badge: "Documentation",
                cardClass: "card-primary",
                cardBg: "#101F34"
              }
            ].map((srv, idx) => (
              <div 
                key={idx} 
                className={srv.cardClass}
                style={{ 
                  borderRadius: "20px", 
                  background: srv.cardBg,
                  border: "1px solid rgba(79, 142, 247, 0.18)",
                  boxShadow: "0 18px 45px rgba(0,0,0,0.35)",
                  padding: "28px"
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                  <span className="badge badge-info">{srv.badge}</span>
                  <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: "rgba(79, 142, 247, 0.15)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Sparkles size={18} color="#4F8EF7" />
                  </div>
                </div>
                <h3 style={{ fontSize: "20px", fontWeight: 700, marginBottom: "12px", color: "#ffffff" }}>
                  {srv.title}
                </h3>
                <p style={{ fontSize: "14px", color: "#cbd5e1", lineHeight: 1.6, marginBottom: "24px" }}>
                  {srv.desc}
                </p>
                <button
                  onClick={() => openConsultationModal(srv.title)}
                  style={{ color: "#4F8EF7", fontSize: "14px", fontWeight: 600, background: "transparent", border: "none", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: "6px" }}
                >
                  Request Consultation <ChevronRight size={16} />
                </button>
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "48px" }}>
            <Link to="/services" className="btn btn-primary" style={{ padding: "14px 32px" }}>
              Explore Detailed Practice Areas
            </Link>
          </div>
        </div>
      </section>

      {/* APPOINTMENT & CONTACT CTA SECTION */}
      <section style={{ padding: "80px 24px", background: "radial-gradient(ellipse at bottom, #0B1728 0%, #06111F 100%)", borderTop: "1px solid rgba(255, 255, 255, 0.08)" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto", textAlign: "center", position: "relative" }}>
          <div className="card-primary" style={{ padding: "60px 36px", borderRadius: "20px", background: "#132238", border: "1px solid rgba(255, 255, 255, 0.08)", boxShadow: "0 18px 45px rgba(0,0,0,0.35)" }}>
            <h2 style={{ fontSize: "36px", fontWeight: 800, marginBottom: "16px", color: "#ffffff" }}>
              Need Tax &amp; Financial Auditing Solutions in Mardan?
            </h2>
            <p style={{ fontSize: "18px", color: "#cbd5e1", maxWidth: "700px", margin: "0 auto 36px auto", lineHeight: 1.6 }}>
              Contact <strong>Zahid Khan</strong> at Z &amp; S Tax Consultants & Audit Advisors or schedule your consultation online.
            </p>
            <div style={{ display: "flex", justifyContent: "center", gap: "18px", flexWrap: "wrap" }}>
              <button 
                onClick={() => openConsultationModal()} 
                className="btn btn-primary" 
                style={{ padding: "14px 32px", fontSize: "16px" }}
              >
                <Send size={18} /> Request a Consultation
              </button>
              <Link to="/contact" className="btn btn-secondary" style={{ padding: "14px 32px", fontSize: "16px" }}>
                <Phone size={18} /> Contact Manager Zahid Khan
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Consultation Modal */}
      <ServiceRequestModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialService={modalService}
      />
    </div>
  );
}