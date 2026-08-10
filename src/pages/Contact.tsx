
import { MapPin, Phone, Clock, MessageSquare } from "lucide-react";

export default function Contact() {
  return (
    <div
      style={{
        background: "#06111F",
        color: "#ffffff",
        paddingBottom: "100px",
      }}
    >
      {/* Header */}
      <section
        style={{
          padding: "80px 24px 60px 24px",
          background:
            "radial-gradient(ellipse at top, #0B1728 0%, #06111F 100%)",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <div
            style={{
              fontSize: "13px",
              fontWeight: 700,
              color: "#4F8EF7",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              marginBottom: "12px",
            }}
          >
            Contact Contact Z & S Tax Consultants & Audit Advisors
          </div>

          <h1
            style={{
              fontSize: "clamp(32px, 4vw, 48px)",
              fontWeight: 800,
              marginBottom: "20px",
              color: "#ffffff",
            }}
          >
            Get In Touch With Zahid Khan & Team
          </h1>

          <p
            style={{
              fontSize: "17px",
              color: "#cbd5e1",
              lineHeight: 1.6,
            }}
          >
            "Focused on Solutions." Visit our Mardan office or contact us for
            NTN registration, income tax filing, sales tax returns, or
            financial audits.
          </p>
        </div>
      </section>

      {/* Main Contact Container */}
      <div
        style={{
          maxWidth: "700px",
          margin: "60px auto 0 auto",
          padding: "0 24px",
        }}
      >
        <div
          className="card-primary"
          style={{
            borderRadius: "20px",
            background: "#132238",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            boxShadow: "0 18px 45px rgba(0,0,0,0.35)",
            padding: "40px",
          }}
        >
          <h2
            style={{
              fontSize: "28px",
              fontWeight: 800,
              marginBottom: "32px",
              color: "#ffffff",
              textAlign: "center",
            }}
          >
            Official Office Location
          </h2>

          <ul
            style={{
              listStyle: "none",
              display: "flex",
              flexDirection: "column",
              gap: "28px",
              padding: 0,
              margin: "0 0 36px 0",
            }}
          >
            {/* Office Address */}
            <li
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "16px",
              }}
            >
              <div
                style={{
                  width: "42px",
                  height: "42px",
                  borderRadius: "50%",
                  background: "#1C3556",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                }}
              >
                <MapPin size={20} color="#4F8EF7" />
              </div>

              <div>
                <h4
                  style={{
                    fontSize: "16px",
                    fontWeight: 700,
                    color: "#ffffff",
                    margin: 0,
                  }}
                >
                  Office Address
                </h4>

                <p
                  style={{
                    fontSize: "14px",
                    color: "#cbd5e1",
                    lineHeight: 1.5,
                    marginTop: "4px",
                  }}
                >
                  Office #47, Ground Floor, Umar Plaza, College Chowk, Mardan.
                </p>
              </div>
            </li>

            {/* Phone & WhatsApp */}
            <li
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "16px",
              }}
            >
              <div
                style={{
                  width: "42px",
                  height: "42px",
                  borderRadius: "50%",
                  background: "#1C3556",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                }}
              >
                <Phone size={20} color="#38BDF8" />
              </div>

              <div>
                <h4
                  style={{
                    fontSize: "16px",
                    fontWeight: 700,
                    color: "#ffffff",
                    margin: 0,
                  }}
                >
                  Phone & WhatsApp Helplines
                </h4>

                <div
                  style={{
                    fontSize: "14px",
                    color: "#cbd5e1",
                    lineHeight: 1.6,
                    marginTop: "4px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "2px",
                  }}
                >
                  <span>0335-9431595</span>
                  <span>0334-9431595</span>
                  <span>0313-0459370</span>
                </div>
              </div>
            </li>

            {/* Operating Hours */}
            <li
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "16px",
              }}
            >
              <div
                style={{
                  width: "42px",
                  height: "42px",
                  borderRadius: "50%",
                  background: "#1C3556",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                }}
              >
                <Clock size={20} color="#10b981" />
              </div>

              <div>
                <h4
                  style={{
                    fontSize: "16px",
                    fontWeight: 700,
                    color: "#ffffff",
                    margin: 0,
                  }}
                >
                  Manager & Operating Hours
                </h4>

                <p
                  style={{
                    fontSize: "14px",
                    color: "#cbd5e1",
                    lineHeight: 1.5,
                    marginTop: "4px",
                  }}
                >
                  Managed by Zahid Khan — Monday to Saturday (Standard Office
                  Hours).
                </p>
              </div>
            </li>
          </ul>

          {/* Direct WhatsApp CTA Button */}
          <a
            href="https://wa.me/923359431595?text=Hello%20Zahid%20Khan,%20I%20would%20like%20to%20inquire%20about%20tax%20and%20audit%20services."
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
            style={{
              width: "100%",
              padding: "16px",
              justifyContent: "center",
              background: "linear-gradient(135deg, #10b981, #059669)",
              boxShadow: "0 4px 20px rgba(16,185,129,0.3)",
              fontSize: "16px",
              fontWeight: 700,
            }}
          >
            <MessageSquare size={20} />
            Chat Directly on WhatsApp (0335-9431595)
          </a>
        </div>
      </div>
    </div>
  );
}
