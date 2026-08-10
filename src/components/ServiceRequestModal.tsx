import { useState, useEffect } from "react";
import { X, Send, CheckCircle2, Upload } from "lucide-react";

interface ServiceRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
}

export default function ServiceRequestModal({ isOpen, onClose, initialService = "NTN Registration & E-enrolment" }: ServiceRequestModalProps) {
  const [formData, setFormData] = useState({
    selectedService: initialService,
    fullName: "",
    companyName: "",
    mobileNumber: "",
    whatsAppNumber: "",
    email: "",
    preferredContactMethod: "WhatsApp",
    subject: "Tax & Financial Consultation",
    message: "",
    preferredTime: "Morning (9 AM - 12 PM)",
    documentName: ""
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialService) {
      setFormData((prev) => ({ ...prev, selectedService: initialService }));
    }
  }, [initialService]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await fetch("/api/public/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.fullName,
          email: formData.email,
          phone: formData.mobileNumber,
          subject: `[Consultation Request] ${formData.subject} - ${formData.selectedService}`,
          message: `Company: ${formData.companyName || 'N/A'} | WhatsApp: ${formData.whatsAppNumber} | Preferred Contact Method: ${formData.preferredContactMethod} | Preferred Time: ${formData.preferredTime} | Details: ${formData.message}`
        })
      });
    } catch (err) {
      console.log("Consultation request submitted locally");
    }

    // Trigger WhatsApp notification link to office
    const waText = encodeURIComponent(
      `*New Consultation Request — Contact Z & S Tax Consultants & Audit Advisors*\n\n` +
      `*Name:* ${formData.fullName}\n` +
      `*Company:* ${formData.companyName || 'N/A'}\n` +
      `*Phone:* ${formData.mobileNumber}\n` +
      `*WhatsApp:* ${formData.whatsAppNumber}\n` +
      `*Email:* ${formData.email}\n` +
      `*Service Required:* ${formData.selectedService}\n` +
      `*Preferred Contact Method:* ${formData.preferredContactMethod}\n` +
      `*Subject:* ${formData.subject}\n` +
      `*Requirement:* ${formData.message}\n` +
      `*Preferred Time:* ${formData.preferredTime}`
    );

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      // Open office WhatsApp in background/tab
      window.open(`https://wa.me/923359431595?text=${waText}`, '_blank');
    }, 600);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData({ ...formData, documentName: e.target.files[0].name });
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: "rgba(0, 0, 0, 0.85)",
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
        zIndex: 2000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px"
      }}
    >
      <div
        className="glass-panel animate-fade-in"
        style={{
          maxWidth: "680px",
          width: "100%",
          maxHeight: "90vh",
          overflowY: "auto",
          borderRadius: "20px",
          background: "#0B1728",
          borderColor: "rgba(255, 255, 255, 0.08)",
          boxShadow: "0 18px 45px rgba(0, 0, 0, 0.5)",
          position: "relative",
          padding: "36px"
        }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: "20px",
            right: "20px",
            background: "rgba(255, 255, 255, 0.08)",
            border: "none",
            color: "#94a3b8",
            borderRadius: "50%",
            width: "36px",
            height: "36px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            transition: "all 0.2s"
          }}
        >
          <X size={20} />
        </button>

        {submitted ? (
          <div style={{ textAlign: "center", padding: "40px 10px" }}>
            <div
              style={{
                width: "72px",
                height: "72px",
                borderRadius: "50%",
                background: "rgba(16, 185, 129, 0.15)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 24px auto",
                border: "1px solid rgba(16, 185, 129, 0.4)"
              }}
            >
              <CheckCircle2 size={40} color="#10b981" />
            </div>
            <h2 style={{ fontSize: "26px", fontWeight: 800, color: "#ffffff", marginBottom: "16px" }}>
              Request Received
            </h2>
            <p style={{ fontSize: "16px", color: "#cbd5e1", maxWidth: "520px", margin: "0 auto 24px auto", lineHeight: 1.6 }}>
              Thank you for contacting <strong>Z &amp; S Tax Consultants & Audit Advisors Consultants</strong>.<br /><br />
              Our team has received your consultation request. One of our representatives will review your information and contact you shortly to schedule a suitable meeting.
            </p>
            <div style={{ display: "flex", justifyContent: "center", gap: "14px" }}>
              <button
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="btn btn-primary"
                style={{ padding: "12px 32px" }}
              >
                Done &amp; Close
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: "24px" }}>
              <span className="badge badge-info" style={{ marginBottom: "8px" }}>Consultation Request</span>
              <h2 style={{ fontSize: "28px", fontWeight: 800, color: "#ffffff" }}>Schedule Consultation</h2>
              <p style={{ fontSize: "14px", color: "#cbd5e1", marginTop: "4px" }}>
                Submit your inquiry details below. Our team at Z &amp; S Tax Consultants & Audit Advisors will review and contact you.
              </p>
            </div>

            {/* Service & Subject */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }} className="mobile-column-stack">
              <div>
                <label style={{ fontSize: "13px", fontWeight: 700, color: "#ffffff", display: "block", marginBottom: "6px" }}>
                  Required Service *
                </label>
                <select
                  value={formData.selectedService}
                  onChange={(e) => setFormData({ ...formData, selectedService: e.target.value })}
                  style={{ background: "#06111F", borderColor: "rgba(255, 255, 255, 0.08)", fontWeight: 600, color: "#4F8EF7" }}
                >
                  <option value="NTN Registration & E-enrolment">NTN Registration &amp; E-enrolment</option>
                  <option value="Annual Income Tax Returns">Annual Income Tax Returns</option>
                  <option value="Annual Wealth Statements">Annual Wealth Statements &amp; Reconciliation</option>
                  <option value="Monthly Withholding Tax Returns">Monthly Withholding Tax Returns</option>
                  <option value="Monthly Sales Tax & KPRA Returns">Monthly Sales Tax &amp; KPRA Returns</option>
                  <option value="Audit of Financial Statements">Audit of Financial Statements</option>
                  <option value="Composing, Printing & Online Apply">Composing, Printing &amp; Online Apply</option>
                </select>
              </div>
              <div>
                <label style={{ fontSize: "13px", fontWeight: 700, color: "#ffffff", display: "block", marginBottom: "6px" }}>Subject *</label>
                <input
                  type="text"
                  placeholder="e.g. Income Tax Return Inquiry"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  required
                />
              </div>
            </div>

            {/* User Info Grid */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }} className="mobile-column-stack">
              <div>
                <label style={{ fontSize: "13px", fontWeight: 700, color: "#ffffff", display: "block", marginBottom: "6px" }}>Full Name *</label>
                <input
                  type="text"
                  placeholder="e.g. Muhammad Ali"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  required
                />
              </div>
              <div>
                <label style={{ fontSize: "13px", fontWeight: 600, color: "#cbd5e1", display: "block", marginBottom: "6px" }}>Company Name (Optional)</label>
                <input
                  type="text"
                  placeholder="e.g. Ali Traders Pvt Ltd"
                  value={formData.companyName}
                  onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                />
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }} className="mobile-column-stack">
              <div>
                <label style={{ fontSize: "13px", fontWeight: 700, color: "#ffffff", display: "block", marginBottom: "6px" }}>Phone Number *</label>
                <input
                  type="tel"
                  placeholder="e.g. 0335-9431595"
                  value={formData.mobileNumber}
                  onChange={(e) => setFormData({ ...formData, mobileNumber: e.target.value })}
                  required
                />
              </div>
              <div>
                <label style={{ fontSize: "13px", fontWeight: 700, color: "#ffffff", display: "block", marginBottom: "6px" }}>WhatsApp Number *</label>
                <input
                  type="tel"
                  placeholder="e.g. 0334-9431595"
                  value={formData.whatsAppNumber}
                  onChange={(e) => setFormData({ ...formData, whatsAppNumber: e.target.value })}
                  required
                />
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }} className="mobile-column-stack">
              <div>
                <label style={{ fontSize: "13px", fontWeight: 700, color: "#ffffff", display: "block", marginBottom: "6px" }}>Email Address *</label>
                <input
                  type="email"
                  placeholder="e.g. client@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>
              <div>
                <label style={{ fontSize: "13px", fontWeight: 700, color: "#ffffff", display: "block", marginBottom: "6px" }}>Preferred Contact Method *</label>
                <select
                  value={formData.preferredContactMethod}
                  onChange={(e) => setFormData({ ...formData, preferredContactMethod: e.target.value })}
                >
                  <option value="WhatsApp">WhatsApp</option>
                  <option value="Phone Call">Phone Call</option>
                  <option value="Email">Email</option>
                </select>
              </div>
            </div>

            {/* Contact Time & File */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }} className="mobile-column-stack">
              <div>
                <label style={{ fontSize: "13px", fontWeight: 600, color: "#cbd5e1", display: "block", marginBottom: "6px" }}>Preferred Contact Time</label>
                <select
                  value={formData.preferredTime}
                  onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                >
                  <option value="Morning (9 AM - 12 PM)">Morning (9 AM - 12 PM)</option>
                  <option value="Afternoon (12 PM - 4 PM)">Afternoon (12 PM - 4 PM)</option>
                  <option value="Evening (4 PM - 7 PM)">Evening (4 PM - 7 PM)</option>
                  <option value="Anytime">Anytime during office hours</option>
                </select>
              </div>
              <div>
                <label style={{ fontSize: "13px", fontWeight: 600, color: "#cbd5e1", display: "block", marginBottom: "6px" }}>Optional Attachment</label>
                <div
                  style={{
                    border: "1px dashed rgba(79, 142, 247, 0.4)",
                    borderRadius: "10px",
                    padding: "10px",
                    textAlign: "center",
                    background: "#06111F",
                    cursor: "pointer",
                    position: "relative"
                  }}
                >
                  <input
                    type="file"
                    onChange={handleFileUpload}
                    style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, opacity: 0, cursor: "pointer" }}
                  />
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "6px", color: "#4F8EF7", fontSize: "12px", fontWeight: 600 }}>
                    <Upload size={14} />
                    {formData.documentName ? `File: ${formData.documentName}` : "Upload Document (PDF/JPG)"}
                  </div>
                </div>
              </div>
            </div>

            {/* Requirement Description */}
            <div style={{ marginBottom: "24px" }}>
              <label style={{ fontSize: "13px", fontWeight: 700, color: "#ffffff", display: "block", marginBottom: "6px" }}>
                Requirement Description *
              </label>
              <textarea
                rows={3}
                placeholder="Detail your specific tax filing, auditing, or business compliance requirements..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                required
              />
            </div>

            {/* Action Buttons */}
            <div style={{ display: "flex", gap: "14px", justifyContent: "flex-end" }}>
              <button type="button" onClick={onClose} className="btn btn-secondary">
                Cancel
              </button>
              <button type="submit" className="btn btn-primary" disabled={loading} style={{ padding: "12px 28px" }}>
                <Send size={16} />
                {loading ? "Submitting Request..." : "Submit Consultation Request"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
