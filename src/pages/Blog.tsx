import { useState } from "react";
import { Search, Calendar, User, ArrowRight, X } from "lucide-react";

export default function Blog() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPost, setSelectedPost] = useState<any | null>(null);

  const posts = [
    {
      id: 1,
      title: "Complete Guide to NTN Registration & FBR E-enrolment for Individuals, AOPs & Companies",
      category: "NTN Registration",
      date: "July 2026",
      author: "Zahid Khan - Lead Consultant",
      snippet: "Step-by-step guidance on obtaining your National Tax Number (NTN) and completing FBR IRIS e-enrolment for active tax payer benefits.",
      content: `Obtaining a National Tax Number (NTN) and completing FBR e-enrolment is the first critical step toward statutory financial compliance in Pakistan.

Key Requirements for NTN Registration:
1. Valid CNIC copy for individual applicants or registration certificate for AOPs & Companies.
2. Verified active mobile number registered on the applicant's CNIC.
3. Official email address for FBR portal pin and password generation.
4. Business address proof (utility bill, tenancy agreement, or ownership title).

Contact Z & S Tax Consultants & Audit Advisors handles end-to-end e-enrolment and NTN issuance at our Mardan office.`
    },
    {
      id: 2,
      title: "Annual Income Tax Returns & Wealth Statement Reconciliation",
      category: "Income Tax",
      date: "June 2026",
      author: "Tax Advisory Board",
      snippet: "How salaried persons, business individuals, AOPs, and companies can reconcile wealth assets and file annual income tax returns accurately.",
      content: `Filing your Annual Income Tax Return accompanied by a thoroughly reconciled Wealth Statement ensures you maintain Active Taxpayer List (ATL) status and avoid FBR audit notices.

Key Filing Steps:
- Declare all annual income sources (salary, business profits, rental income, capital gains).
- Reconcile opening and closing wealth assets (bank accounts, property, vehicles, cash).
- Claim legitimate tax deductions and withholding tax credits.
- Submit before the official FBR statutory deadline.

Contact Zahid Khan at Contact Z & S Tax Consultants & Audit Advisors for return preparation.`
    },
    {
      id: 3,
      title: "Monthly Sales Tax Returns & KPRA Compliance Guide",
      category: "Sales Tax / KPRA",
      date: "June 2026",
      author: "Sales Tax Department",
      snippet: "Understanding monthly sales tax returns filing with FBR and Khyber Pakhtunkhwa Revenue Authority (KPRA) for service providers and businesses.",
      content: `For service providers and goods suppliers operating in Khyber Pakhtunkhwa and across Pakistan, filing monthly Sales Tax returns with KPRA and FBR is mandatory.

Key Best Practices:
- Maintain accurate sales and purchase tax invoices.
- File Annexure C and Annexure A before the 15th of each month.
- Calculate net payable tax or input tax adjustment correctly.
- Keep monthly payment CPRs securely archived.

Visit Office #47, Ground Floor, Umar Plaza, College Chowk, Mardan for monthly sales tax compliance.`
    }
  ];

  const filteredPosts = posts.filter(post =>
    post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    post.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ background: "#06111F", color: "#ffffff", paddingBottom: "100px" }}>
      {/* Header */}
      <section style={{ padding: "80px 24px 60px 24px", background: "radial-gradient(ellipse at top, #0B1728 0%, #06111F 100%)", textAlign: "center" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <div style={{ fontSize: "13px", fontWeight: 700, color: "#4F8EF7", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "12px" }}>
            Z &amp; S Tax &amp; Audit Knowledge Hub
          </div>
          <h1 style={{ fontSize: "clamp(32px, 4vw, 48px)", fontWeight: 800, marginBottom: "20px", color: "#ffffff" }}>
            Taxation, Auditing &amp; Compliance Insights
          </h1>
          <p style={{ fontSize: "17px", color: "#cbd5e1", lineHeight: 1.6 }}>
            Stay informed on FBR income tax laws, KPRA sales tax filings, wealth reconciliation, and financial auditing standards.
          </p>

          {/* Search Bar */}
          <div style={{ marginTop: "32px", maxWidth: "500px", margin: "32px auto 0 auto", position: "relative" }}>
            <input
              type="text"
              placeholder="Search NTN, Income Tax, Wealth Statement, KPRA..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ paddingLeft: "48px", borderRadius: "50px", background: "#0B1728", borderColor: "rgba(255, 255, 255, 0.08)" }}
            />
            <Search size={20} color="#4F8EF7" style={{ position: "absolute", left: "18px", top: "50%", transform: "translateY(-50%)" }} />
          </div>
        </div>
      </section>

      <div style={{ maxWidth: "1200px", margin: "60px auto 0 auto", padding: "0 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: "30px" }}>
          {filteredPosts.map((post, i) => {
            const isEven = i % 2 === 0;
            return (
              <div key={post.id} className={isEven ? "card-primary" : "card-highlight"} style={{ borderRadius: "20px", background: isEven ? "#132238" : "#1C3556", border: "1px solid rgba(255, 255, 255, 0.08)", display: "flex", flexDirection: "column", justifyContent: "space-between", boxShadow: "0 18px 45px rgba(0,0,0,0.35)", padding: "28px" }}>
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                    <span className="badge badge-info">{post.category}</span>
                    <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "12px", color: "#94a3b8" }}>
                      <Calendar size={14} /> {post.date}
                    </div>
                  </div>
                  <h3 style={{ fontSize: "20px", fontWeight: 800, marginBottom: "14px", color: "#ffffff", lineHeight: 1.3 }}>{post.title}</h3>
                  <p style={{ fontSize: "14px", color: "#cbd5e1", lineHeight: 1.6, marginBottom: "24px" }}>{post.snippet}</p>
                </div>

                <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: "18px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: "12px", color: "#94a3b8", display: "flex", alignItems: "center", gap: "6px" }}>
                    <User size={13} /> {post.author}
                  </span>
                  <button
                    onClick={() => setSelectedPost(post)}
                    style={{ background: "transparent", border: "none", color: "#4F8EF7", fontWeight: 700, fontSize: "14px", cursor: "pointer", display: "flex", alignItems: "center", gap: "6px" }}
                  >
                    Read Article <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Post Modal */}
      {selectedPost && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.85)", backdropFilter: "blur(12px)", zIndex: 2000, display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }}>
          <div className="card-primary" style={{ maxWidth: "700px", width: "100%", maxHeight: "85vh", overflowY: "auto", borderRadius: "20px", background: "#0B1728", borderColor: "rgba(255, 255, 255, 0.08)", boxShadow: "0 18px 45px rgba(0,0,0,0.5)", position: "relative", padding: "40px" }}>
            <button
              onClick={() => setSelectedPost(null)}
              style={{ position: "absolute", top: "20px", right: "20px", background: "transparent", border: "none", color: "#94a3b8", cursor: "pointer" }}
            >
              <X size={24} />
            </button>

            <span className="badge badge-info" style={{ marginBottom: "16px" }}>{selectedPost.category}</span>
            <h2 style={{ fontSize: "26px", fontWeight: 800, marginBottom: "16px", color: "#ffffff" }}>{selectedPost.title}</h2>
            <div style={{ fontSize: "13px", color: "#94a3b8", marginBottom: "24px", display: "flex", gap: "16px" }}>
              <span>Published: {selectedPost.date}</span>
              <span>Author: {selectedPost.author}</span>
            </div>

            <div style={{ color: "#cbd5e1", fontSize: "15px", lineHeight: 1.8, whiteSpace: "pre-line" }}>
              {selectedPost.content}
            </div>

            <div style={{ marginTop: "32px", textAlign: "right" }}>
              <button onClick={() => setSelectedPost(null)} className="btn btn-secondary">Close Article</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
