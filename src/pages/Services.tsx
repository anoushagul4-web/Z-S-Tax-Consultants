import { useState } from "react";
import { Link } from "react-router-dom";
import { 
  Send, 
  CheckCircle2, 
  ArrowRight,
  Sparkles,
  X
} from "lucide-react";

export default function Services() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedService, setSelectedService] = useState<any | null>(null);

  const categories = [
    { id: "all", label: "All Services" },
    { id: "taxation", label: "Income & Wealth Tax" },
    { id: "salestax", label: "Sales Tax & KPRA" },
    { id: "audit", label: "Financial Audit" },
    { id: "documentation", label: "Composing & Online Apply" }
  ];

  const services = [
    {
      id: "ntn-enrolment",
      category: "taxation",
      title: "NTN Registration & E-enrolment",
      desc: "Instant National Tax Number (NTN) registration and e-enrolment on FBR IRIS portal for individuals, Associations of Persons (AOPs), and incorporated companies.",
      features: ["FBR IRIS Portal E-enrolment", "Individual & Business NTN Issuance", "AOP & Corporate Registration", "Bank Account Opening Assistance"],
      badge: "Taxation",
      cardClass: "card-primary"
    },
    {
      id: "income-tax-returns",
      category: "taxation",
      title: "Annual Income Tax Returns",
      desc: "Preparation and online filing of annual income tax returns for salaried persons, business individuals, AOPs, and companies in full compliance with FBR statutory laws.",
      features: ["Salaried & Business Tax Return", "AOP & Company Tax Submissions", "FBR Active Taxpayer List (ATL)", "Tax Computation & Savings Strategy"],
      badge: "Taxation",
      cardClass: "card-highlight"
    },
    {
      id: "wealth-statements",
      category: "taxation",
      title: "Annual Wealth Statements",
      desc: "Detailed wealth statement compilation and asset reconciliation for individuals, business partners, and company directors.",
      features: ["Asset & Liability Reconciliation", "Personal & Family Wealth Statement", "Bank Statement Auditing", "Audit Notice Defense Support"],
      badge: "Compliance",
      cardClass: "card-primary"
    },
    {
      id: "withholding-tax",
      category: "salestax",
      title: "Preparation & Filing of Monthly Withholding Tax",
      desc: "Preparation, reconciliation, and monthly filing of withholding tax statements under Section 165 of the Income Tax Ordinance.",
      features: ["Monthly Tax Withholding Reconciliation", "Vendor & Payroll Tax Certificates", "Statutory Deadline Management", "FBR Portal E-Filing"],
      badge: "Monthly",
      cardClass: "card-highlight"
    },
    {
      id: "sales-tax-kpra",
      category: "salestax",
      title: "Monthly Sales Tax & KPRA Returns",
      desc: "Complete filing of monthly Sales Tax returns with FBR and Khyber Pakhtunkhwa Revenue Authority (KPRA) for service providers, traders, and businesses.",
      features: ["FBR Sales Tax Annexure A & C", "KPRA Monthly Sales Tax Returns", "Input & Output Tax Reconciliation", "Service Sector GST Compliance"],
      badge: "Sales Tax",
      cardClass: "card-primary"
    },
    {
      id: "financial-audit",
      category: "audit",
      title: "Audit of Financial Statements",
      desc: "Independent auditing of financial statements, balance sheet preparation, profit & loss compilation, and statutory audit reports for banks, SECP, and tax authorities.",
      features: ["Audited Financial Statements", "Independent Auditor Reports", "Balance Sheet & P&L Compilation", "Bank Credit Line Documentation"],
      badge: "Auditing",
      cardClass: "card-highlight"
    },
    {
      id: "composing-printing",
      category: "documentation",
      title: "Composing, Printing & Online Apply Services",
      desc: "Comprehensive documentation support including typing/composing, high-quality printing, and online application submissions for statutory portals.",
      features: ["Official Legal Composing", "High-Resolution Printing", "Statutory Online Submissions", "Application Form Processing"],
      badge: "Documentation",
      cardClass: "card-primary"
    }
  ];

  const filteredServices = activeCategory === "all" 
    ? services 
    : services.filter(s => s.category === activeCategory);

  return (
    <div style={{ background: "#06111F", color: "#ffffff", paddingBottom: "100px" }}>
      {/* Header */}
      <section style={{ padding: "80px 24px 60px 24px", background: "radial-gradient(ellipse at top, #0B1728 0%, #06111F 100%)", textAlign: "center" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <div style={{ fontSize: "13px", fontWeight: 700, color: "#4F8EF7", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "12px" }}>
            Z &amp; S Tax Consultants &amp; Auditors Practice Scope
          </div>
          <h1 style={{ fontSize: "clamp(32px, 4vw, 48px)", fontWeight: 800, marginBottom: "20px", color: "#ffffff" }}>
            Taxation, Auditing &amp; Compliance Services
          </h1>
          <p style={{ fontSize: "17px", color: "#cbd5e1", lineHeight: 1.6 }}>
            "Focused on Solutions." Managed by Zahid Khan — serving individuals, AOPs, and companies in Mardan and across Pakistan.
          </p>
        </div>
      </section>

      {/* Category Tabs */}
      <div style={{ maxWidth: "1200px", margin: "40px auto 0 auto", padding: "0 24px" }}>
        <div style={{ display: "flex", justifyContent: "center", gap: "12px", flexWrap: "wrap", marginBottom: "50px" }}>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={activeCategory === cat.id ? "btn btn-primary" : "btn btn-secondary"}
              style={{ borderRadius: "50px", padding: "10px 22px", fontSize: "14px" }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: "28px" }}>
          {filteredServices.map((srv) => (
            <div 
              key={srv.id} 
              className={srv.cardClass} 
              style={{ 
                borderRadius: "20px", 
                background: "linear-gradient(145deg, #243B5A 0%, #182B45 100%)", 
                border: "1px solid rgba(96, 165, 250, 0.30)", 
                display: "flex", 
                flexDirection: "column", 
                justifyContent: "space-between", 
                boxShadow: "0 20px 50px rgba(0, 0, 0, 0.40)", 
                padding: "28px" 
              }}
            >
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                  <span className="badge badge-info">{srv.badge}</span>
                  <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: "rgba(79, 142, 247, 0.15)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Sparkles size={18} color="#4F8EF7" />
                  </div>
                </div>
                <h3 style={{ fontSize: "22px", fontWeight: 800, marginBottom: "14px", color: "#ffffff" }}>{srv.title}</h3>
                <p style={{ fontSize: "14px", color: "#cbd5e1", lineHeight: 1.6, marginBottom: "20px" }}>{srv.desc}</p>
                
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "10px", marginBottom: "28px", paddingLeft: 0 }}>
                  {srv.features.map((feat, i) => (
                    <li key={i} style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "13px", color: "#ffffff" }}>
                      <CheckCircle2 size={16} color="#10b981" /> {feat}
                    </li>
                  ))}
                </ul>
              </div>

              <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: "20px", display: "flex", gap: "12px" }}>
                <button
                  onClick={() => setSelectedService(srv)}
                  className="btn btn-primary"
                  style={{ flex: 1, fontSize: "13px" }}
                >
                  <Send size={14} /> Request Service
                </button>
                <Link to="/contact" className="btn btn-outline" style={{ fontSize: "13px" }}>
                  Contact Us
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Service Detail Modal */}
      {selectedService && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.85)", backdropFilter: "blur(12px)", zIndex: 2000, display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }}>
          <div className="card-primary" style={{ maxWidth: "550px", width: "100%", borderRadius: "20px", background: "#0B1728", border: "1px solid rgba(255, 255, 255, 0.08)", boxShadow: "0 18px 45px rgba(0,0,0,0.5)", position: "relative", padding: "36px" }}>
            <button
              onClick={() => setSelectedService(null)}
              style={{ position: "absolute", top: "20px", right: "20px", background: "transparent", border: "none", color: "#94a3b8", cursor: "pointer" }}
            >
              <X size={24} />
            </button>

            <h3 style={{ fontSize: "24px", fontWeight: 800, marginBottom: "10px", color: "#ffffff" }}>{selectedService.title}</h3>
            <p style={{ fontSize: "14px", color: "#cbd5e1", lineHeight: 1.6, marginBottom: "24px" }}>
              Ready to initiate {selectedService.title} with Zahid Khan at Z &amp; S Tax Consultants &amp; Auditors? Contact our office below to submit your inquiry.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <Link
                to="/contact"
                className="btn btn-primary"
                style={{ width: "100%", justifyContent: "center" }}
              >
                Contact Office &amp; Request Service <ArrowRight size={16} />
              </Link>
              <button onClick={() => setSelectedService(null)} className="btn btn-secondary" style={{ width: "100%", justifyContent: "center" }}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}