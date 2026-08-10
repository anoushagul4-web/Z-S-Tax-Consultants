import { Link } from "react-router-dom";
import { ShieldCheck, Cpu, Lock, Clock, Award, Users, ArrowRight } from "lucide-react";

export default function WhyChooseUs() {
  return (
    <div style={{ background: "#06111F", color: "#ffffff", paddingBottom: "100px" }}>
      {/* Header */}
      <section style={{ padding: "80px 24px 60px 24px", background: "radial-gradient(ellipse at top, #0B1728 0%, #06111F 100%)", textAlign: "center" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <div style={{ fontSize: "13px", fontWeight: 700, color: "#4F8EF7", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "12px" }}>
            Why Choose Z &amp; S Tax Consultants &amp; Auditors
          </div>
          <h1 style={{ fontSize: "clamp(32px, 4vw, 48px)", fontWeight: 800, marginBottom: "20px", color: "#ffffff" }}>
            "Focused on Solutions." — Pillars of Trust
          </h1>
          <p style={{ fontSize: "17px", color: "#cbd5e1", lineHeight: 1.6 }}>
            Discover how our tax consultancy, financial auditing, and ERP technology deliver complete satisfaction for individuals, AOPs, and companies.
          </p>
        </div>
      </section>

      <div style={{ maxWidth: "1200px", margin: "60px auto 0 auto", padding: "0 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "30px", marginBottom: "80px" }}>
          {[
            {
              icon: ShieldCheck,
              title: "1. 'Focused on Solutions' Philosophy",
              desc: "We prioritize solving your taxation, auditing, and documentation challenges with direct, efficient, and legally sound advice."
            },
            {
              icon: Cpu,
              title: "2. Real-Time ERP Tracking",
              desc: "Track the progress of your tax return filings, wealth statements, and audits 24/7 directly on our website using your tracking reference."
            },
            {
              icon: Award,
              title: "3. Full Taxation & Audit Coverage",
              desc: "From NTN registration to monthly sales tax, KPRA filings, withholding returns, and audited financial statements, we handle every detail."
            },
            {
              icon: Users,
              title: "4. Managed by Zahid Khan",
              desc: "Direct access to senior consultant Zahid Khan and our dedicated office team at Office #47, Umar Plaza, College Chowk, Mardan."
            },
            {
              icon: Lock,
              title: "5. Strict Confidentiality & Precision",
              desc: "Your financial books, wealth statements, and bank details are safeguarded with strict non-disclosure security standards."
            },
            {
              icon: Clock,
              title: "6. Complete Documentation Support",
              desc: "In-house composing, printing, and online apply services to ensure your paperwork and statutory submissions are filed on time."
            }
          ].map((pillar, i) => {
            const Icon = pillar.icon;
            const isEven = i % 2 === 0;
            return (
              <div key={i} className={isEven ? "card-primary" : "card-highlight"} style={{ borderRadius: "20px", background: isEven ? "#132238" : "#1C3556", border: "1px solid rgba(255, 255, 255, 0.08)", padding: "32px", boxShadow: "0 18px 45px rgba(0,0,0,0.35)" }}>
                <div style={{ width: "52px", height: "52px", borderRadius: "50%", background: "rgba(79, 142, 247, 0.15)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "20px", border: "1px solid rgba(79, 142, 247, 0.3)" }}>
                  <Icon size={26} color="#4F8EF7" />
                </div>
                <h3 style={{ fontSize: "20px", fontWeight: 800, marginBottom: "12px", color: "#ffffff" }}>{pillar.title}</h3>
                <p style={{ fontSize: "14px", color: "#cbd5e1", lineHeight: 1.6 }}>{pillar.desc}</p>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="card-highlight" style={{ textAlign: "center", padding: "50px 30px", borderRadius: "20px", background: "#1C3556", border: "1px solid rgba(255, 255, 255, 0.08)", boxShadow: "0 18px 45px rgba(0,0,0,0.35)" }}>
          <h2 style={{ fontSize: "30px", fontWeight: 800, marginBottom: "16px", color: "#ffffff" }}>Experience  Solutions Today</h2>
          <p style={{ fontSize: "16px", color: "#cbd5e1", maxWidth: "600px", margin: "0 auto 30px auto" }}>
            Contact Zahid Khan at Z &amp; S Tax Consultants &amp; Auditors for all your income tax, sales tax, KPRA, and financial audit needs.
          </p>
          <Link to="/contact" className="btn btn-primary" style={{ padding: "14px 32px" }}>
            Get Free Consultation <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </div>
  );
}
