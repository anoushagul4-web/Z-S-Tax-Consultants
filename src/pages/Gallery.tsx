import { useState } from "react";
import { X } from "lucide-react";

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [activeImage, setActiveImage] = useState<any | null>(null);

  const images = [
    { id: 1, category: "office", title: "Z&S Corporate Headquarters", sub: "Main Boulevard, Lahore", bg: "linear-gradient(135deg, #1e3a8a, #0284c7)" },
    { id: 2, category: "team", title: "Senior Tax Advisory Board", sub: "Annual Strategy Session", bg: "linear-gradient(135deg, #4c1d95, #2563eb)" },
    { id: 3, category: "awards", title: "Excellence in Corporate Tax Compliance", sub: "Regional Corporate Award", bg: "linear-gradient(135deg, #065f46, #0284c7)" },
    { id: 4, category: "office", title: "Client Consultation Suites", sub: "Executive Meeting Rooms", bg: "linear-gradient(135deg, #312e81, #7c3aed)" },
    { id: 5, category: "team", title: "FBR & SECP Task Force", sub: "Compliance Operations Unit", bg: "linear-gradient(135deg, #1e293b, #2563eb)" },
    { id: 6, category: "awards", title: "ISO 9001 Compliance Certification", sub: "Quality Management Standard", bg: "linear-gradient(135deg, #831843, #7c3aed)" }
  ];

  const filtered = activeFilter === "all" ? images : images.filter(img => img.category === activeFilter);

  return (
    <div style={{ background: "#0a192f", color: "#ffffff", paddingBottom: "100px" }}>
      {/* Header */}
      <section style={{ padding: "80px 24px 60px 24px", background: "radial-gradient(ellipse at top, #1e293b 0%, #0a192f 100%)", textAlign: "center" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <div style={{ fontSize: "13px", fontWeight: 700, color: "#38bdf8", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "12px" }}>
            Corporate Gallery
          </div>
          <h1 style={{ fontSize: "clamp(32px, 4vw, 48px)", fontWeight: 800, marginBottom: "20px" }}>
            Our Offices, People &amp; Milestones
          </h1>
          <p style={{ fontSize: "17px", color: "#cbd5e1", lineHeight: 1.6 }}>
            A glimpse inside Z&amp;S Consultants' modern workspace, certified team, and corporate achievements.
          </p>
        </div>
      </section>

      {/* Filter */}
      <div style={{ maxWidth: "1200px", margin: "40px auto 0 auto", padding: "0 24px" }}>
        <div style={{ display: "flex", justifyContent: "center", gap: "12px", marginBottom: "40px", flexWrap: "wrap" }}>
          {[
            { id: "all", label: "All Media" },
            { id: "office", label: "Headquarters & Office" },
            { id: "team", label: "Consultants & Advisory" },
            { id: "awards", label: "Certifications & Awards" }
          ].map(f => (
            <button
              key={f.id}
              onClick={() => setActiveFilter(f.id)}
              className={activeFilter === f.id ? "btn btn-primary" : "btn btn-secondary"}
              style={{ borderRadius: "50px", padding: "8px 20px", fontSize: "14px" }}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "24px" }}>
          {filtered.map(img => (
            <div
              key={img.id}
              onClick={() => setActiveImage(img)}
              className="glass-panel"
              style={{
                height: "260px",
                borderRadius: "20px",
                background: img.bg,
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-end",
                cursor: "pointer",
                position: "relative",
                overflow: "hidden"
              }}
            >
              <div style={{ position: "relative", zIndex: 2 }}>
                <span className="badge badge-info" style={{ marginBottom: "8px" }}>{img.category.toUpperCase()}</span>
                <h3 style={{ fontSize: "20px", fontWeight: 700, color: "#ffffff", marginBottom: "4px" }}>{img.title}</h3>
                <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.8)" }}>{img.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeImage && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.85)", backdropFilter: "blur(12px)", zIndex: 2000, display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }}>
          <div className="glass-panel" style={{ maxWidth: "650px", width: "100%", height: "380px", borderRadius: "24px", background: activeImage.bg, position: "relative", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "40px" }}>
            <button onClick={() => setActiveImage(null)} style={{ position: "absolute", top: "20px", right: "20px", background: "rgba(0,0,0,0.4)", border: "none", color: "#ffffff", borderRadius: "50%", padding: "8px", cursor: "pointer" }}>
              <X size={24} />
            </button>
            <div>
              <span className="badge badge-info" style={{ marginBottom: "12px" }}>{activeImage.category.toUpperCase()}</span>
              <h2 style={{ fontSize: "28px", fontWeight: 800, color: "#ffffff", marginBottom: "8px" }}>{activeImage.title}</h2>
              <p style={{ fontSize: "16px", color: "rgba(255,255,255,0.9)" }}>{activeImage.sub}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
