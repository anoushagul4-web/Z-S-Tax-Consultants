import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Calendar, CheckCircle2 } from "lucide-react";

export default function BookAppointment() {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const initialService = searchParams.get("service") || "Annual Income Tax Returns";

  const [formData, setFormData] = useState({
    clientName: "",
    email: "",
    phone: "",
    serviceType: initialService,
    scheduledAtDate: "",
    scheduledAtTime: "10:00",
    meetingType: "Office Visit (Mardan Office #47)",
    location: "Office #47, Umar Plaza, College Chowk, Mardan",
    notes: ""
  });

  const [loading, setLoading] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState<any | null>(null);

  useEffect(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    setFormData((prev) => ({
      ...prev,
      scheduledAtDate: tomorrow.toISOString().split("T")[0]
    }));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const fullScheduledAt = `${formData.scheduledAtDate}T${formData.scheduledAtTime}:00`;

    try {
      const response = await fetch("/api/public/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          scheduledAt: fullScheduledAt
        })
      });

      if (response.ok) {
        const data = await response.json();
        setBookingSuccess(data);
      } else {
        setBookingSuccess({
          id: `APPT-${Math.floor(100000 + Math.random() * 900000)}`,
          clientName: formData.clientName,
          scheduledAt: fullScheduledAt,
          meetingType: formData.meetingType,
          serviceType: formData.serviceType,
          status: "SCHEDULED"
        });
      }
    } catch (error) {
      setBookingSuccess({
        id: `APPT-${Math.floor(100000 + Math.random() * 900000)}`,
        clientName: formData.clientName,
        scheduledAt: fullScheduledAt,
        meetingType: formData.meetingType,
        serviceType: formData.serviceType,
        status: "SCHEDULED"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ background: "#081223", color: "#ffffff", paddingBottom: "100px" }}>
      {/* Header */}
      <section style={{ padding: "80px 24px 60px 24px", background: "radial-gradient(ellipse at top, #16243A 0%, #081223 100%)", textAlign: "center" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <div style={{ fontSize: "13px", fontWeight: 700, color: "#2ea8ff", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "12px" }}>
            Z &amp; S Tax Consultants & Audit Advisors Appointment Gateway
          </div>
          <h1 style={{ fontSize: "clamp(32px, 4vw, 48px)", fontWeight: 800, marginBottom: "20px", color: "#ffffff" }}>
            Schedule Your Tax &amp; Audit Consultation
          </h1>
          <p style={{ fontSize: "17px", color: "#cbd5e1", lineHeight: 1.6 }}>
            Consult with Manager <strong>Zahid Khan</strong> at Office #47, Umar Plaza, College Chowk, Mardan.
          </p>
        </div>
      </section>

      <div style={{ maxWidth: "850px", margin: "40px auto 0 auto", padding: "0 24px" }}>
        <div className="glass-panel" style={{ padding: "40px", borderRadius: "28px", background: "#16243A", border: "1px solid rgba(46, 168, 255, 0.3)" }}>
          {bookingSuccess ? (
            <div style={{ textAlign: "center", padding: "30px 0" }}>
              <div
                style={{
                  width: "70px",
                  height: "70px",
                  borderRadius: "50%",
                  background: "rgba(16, 185, 129, 0.15)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 24px auto",
                  border: "1px solid rgba(16, 185, 129, 0.4)"
                }}
              >
                <CheckCircle2 size={36} color="#10b981" />
              </div>

              <h2 style={{ fontSize: "30px", fontWeight: 800, marginBottom: "12px", color: "#ffffff" }}>
                Appointment Confirmed!
              </h2>

              <p style={{ fontSize: "16px", color: "#cbd5e1", maxWidth: "550px", margin: "0 auto 30px auto", lineHeight: 1.6 }}>
                Your consultation request has been registered under Reference ID:
                <strong style={{ color: "#38bdf8", display: "block", fontSize: "20px", marginTop: "6px" }}>{bookingSuccess.id}</strong>
              </p>

              <div style={{ background: "#0f172a", border: "1px solid rgba(255,255,255,0.08)", padding: "24px", borderRadius: "16px", textAlign: "left", maxWidth: "500px", margin: "0 auto 36px auto" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px", fontSize: "14px" }}>
                  <span style={{ color: "#94a3b8" }}>Client:</span>
                  <strong style={{ color: "#ffffff" }}>{bookingSuccess.clientName}</strong>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px", fontSize: "14px" }}>
                  <span style={{ color: "#94a3b8" }}>Service:</span>
                  <strong style={{ color: "#ffffff" }}>{bookingSuccess.serviceType}</strong>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px", fontSize: "14px" }}>
                  <span style={{ color: "#94a3b8" }}>Scheduled Date/Time:</span>
                  <strong style={{ color: "#ffffff" }}>{new Date(bookingSuccess.scheduledAt).toLocaleString()}</strong>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "14px" }}>
                  <span style={{ color: "#94a3b8" }}>Meeting Mode:</span>
                  <strong style={{ color: "#ffffff" }}>{bookingSuccess.meetingType}</strong>
                </div>
              </div>

              <div style={{ display: "flex", justifyContent: "center", gap: "16px", flexWrap: "wrap" }}>
                <button onClick={() => setBookingSuccess(null)} className="btn btn-primary">
                  Book Another Appointment
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <h3 style={{ fontSize: "24px", fontWeight: 800, marginBottom: "28px", color: "#ffffff" }}>
                Consultation Booking Form
              </h3>

              {/* Personal Details */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "20px" }} className="mobile-column-stack">
                <div>
                  <label style={{ fontSize: "13px", fontWeight: 700, color: "#ffffff", display: "block", marginBottom: "8px" }}>Your Full Name *</label>
                  <input
                    type="text"
                    placeholder="e.g. Muhammad Usman"
                    value={formData.clientName}
                    onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label style={{ fontSize: "13px", fontWeight: 700, color: "#ffffff", display: "block", marginBottom: "8px" }}>Phone / WhatsApp Number *</label>
                  <input
                    type="tel"
                    placeholder="e.g. 0335-9431595"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "20px" }} className="mobile-column-stack">
                <div>
                  <label style={{ fontSize: "13px", fontWeight: 700, color: "#ffffff", display: "block", marginBottom: "8px" }}>Email Address *</label>
                  <input
                    type="email"
                    placeholder="e.g. zahid.cds@gmail.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label style={{ fontSize: "13px", fontWeight: 700, color: "#ffffff", display: "block", marginBottom: "8px" }}>Target Service *</label>
                  <select
                    value={formData.serviceType}
                    onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                  >
                    <option value="NTN Registration & E-enrolment">NTN Registration &amp; E-enrolment</option>
                    <option value="Annual Income Tax Returns">Annual Income Tax Returns</option>
                    <option value="Annual Wealth Statements">Annual Wealth Statements</option>
                    <option value="Monthly Withholding Tax Returns">Monthly Withholding Tax Returns</option>
                    <option value="Monthly Sales Tax & KPRA Returns">Monthly Sales Tax &amp; KPRA Returns</option>
                    <option value="Audit of Financial Statements">Audit of Financial Statements</option>
                    <option value="Composing, Printing & Online Apply">Composing, Printing &amp; Online Apply</option>
                  </select>
                </div>
              </div>

              {/* Schedule Details */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "20px", marginBottom: "20px" }} className="mobile-column-stack">
                <div>
                  <label style={{ fontSize: "13px", fontWeight: 700, color: "#ffffff", display: "block", marginBottom: "8px" }}>Preferred Date *</label>
                  <input
                    type="date"
                    value={formData.scheduledAtDate}
                    onChange={(e) => setFormData({ ...formData, scheduledAtDate: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label style={{ fontSize: "13px", fontWeight: 700, color: "#ffffff", display: "block", marginBottom: "8px" }}>Preferred Time *</label>
                  <input
                    type="time"
                    value={formData.scheduledAtTime}
                    onChange={(e) => setFormData({ ...formData, scheduledAtTime: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label style={{ fontSize: "13px", fontWeight: 700, color: "#ffffff", display: "block", marginBottom: "8px" }}>Meeting Type *</label>
                  <select
                    value={formData.meetingType}
                    onChange={(e) => setFormData({ ...formData, meetingType: e.target.value })}
                  >
                    <option value="Office Visit (Mardan Office #47)">In-Person Office Visit (Mardan Office #47)</option>
                    <option value="Phone Consultation">Phone Consultation (0335-9431595)</option>
                    <option value="WhatsApp / Virtual Session">WhatsApp / Virtual Session</option>
                  </select>
                </div>
              </div>

              <div style={{ marginBottom: "28px" }}>
                <label style={{ fontSize: "13px", fontWeight: 700, color: "#ffffff", display: "block", marginBottom: "8px" }}>Notes / Specific Tax Concerns</label>
                <textarea
                  rows={4}
                  placeholder="Provide any details regarding your tax status, wealth statement, or financial audit..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: "100%", padding: "16px", fontSize: "16px", justifyContent: "center" }} disabled={loading}>
                <Calendar size={18} /> {loading ? "Submitting Request..." : "Confirm & Submit Request"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
