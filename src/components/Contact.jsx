import { useState } from "react";
import { useEffect, useRef } from "react";

export default function Contact() {
  const formRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
        }
      },
      { threshold: 0.4 }
    );

    if (formRef.current) observer.observe(formRef.current);
    return () => observer.disconnect();
  }, []);

  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" style={{ background: "#243C4C", padding: "100px 24px" }}>
      <div ref={formRef} className="contact-reveal" style={{ maxWidth: 680, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 52 }}>
          <div style={{ display: "inline-block", background: "rgba(82,137,173,0.15)", borderRadius: 4, padding: "4px 12px", marginBottom: 16 }}>
            <span style={{ color: "#5289AD", fontFamily: "'Roboto', sans-serif", fontSize: 12, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase" }}>Get in Touch</span>
          </div>
          <h2 style={{ fontFamily: "'Montserrat', serif", fontSize: "clamp(1.8rem,3.5vw,2.8rem)", fontWeight: 700, color: "#F4FCFB" }}>Let's Build Something<br />Together</h2>
          <p style={{ fontFamily: "'Roboto', sans-serif", fontSize: 15, color: "#ACBCBF", marginTop: 16, lineHeight: 1.7 }}>Have a project in mind? Tell us about it and we'll get back to you within 24 hours.</p>
        </div>

        {sent ? (
          <div style={{ textAlign: "center", background: "rgba(82,137,173,0.12)", border: "1px solid rgba(82,137,173,0.3)", borderRadius: 16, padding: 48 }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>✉️</div>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, color: "#F4FCFB", marginBottom: 8 }}>Message Sent!</h3>
            <p style={{ fontFamily: "'Roboto', sans-serif", color: "#ACBCBF", fontSize: 14 }}>Thank you for reaching out. We'll be in touch soon.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            {[
              { label: "Full Name", key: "name", type: "text", placeholder: "e.g. Someone" },
              { label: "Email Address", key: "email", type: "email", placeholder: "hello@google.com" },
            ].map(f => (
              <div key={f.key} style={{ marginBottom: 20 }}>
                <label style={{ display: "block", fontFamily: "'Roboto', sans-serif", fontSize: 13, fontWeight: 500, color: "#ACBCBF", marginBottom: 8 }}>{f.label}</label>
                <input
                  type={f.type}
                  className="contact-input"
                  placeholder={f.placeholder}
                  value={form[f.key]}
                  onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                  required
                  style={{ transition: "all 0.3s ease", width: "100%", background: "rgba(244,252,251,0.06)", border: "1.5px solid rgba(172,188,191,0.2)", borderRadius: 8, padding: "12px 16px", color: "#F4FCFB", fontFamily: "'Roboto', sans-serif", fontSize: 14, outline: "none", boxSizing: "border-box", transition: "border-color 0.2s" }}
                  onFocus={e => e.target.style.borderColor = "#5289AD"}
                  onBlur={e => e.target.style.borderColor = "rgba(172,188,191,0.2)"}
                  
                />
              </div>
            ))}
            <div style={{ marginBottom: 28 }}>
              <label style={{ display: "block", fontFamily: "'Roboto', sans-serif", fontSize: 13, fontWeight: 500, color: "#ACBCBF", marginBottom: 8 }}>Message</label>
              <textarea
                placeholder="Tell us about your project…"
                rows={5}
                value={form.message}
                onChange={e => setForm({ ...form, message: e.target.value })}
                required
                style={{ width: "100%", background: "rgba(244,252,251,0.06)", border: "1.5px solid rgba(172,188,191,0.2)", borderRadius: 8, padding: "12px 16px", color: "#F4FCFB", fontFamily: "'Roboto', sans-serif", fontSize: 14, outline: "none", resize: "vertical", boxSizing: "border-box", transition: "border-color 0.2s" }}
                onFocus={e => e.target.style.borderColor = "#5289AD"}
                onBlur={e => e.target.style.borderColor = "rgba(172,188,191,0.2)"}
              />
            </div>
            <button
              type="submit"
              style={{ width: "100%", background: "#5289AD", border: "none", borderRadius: 8, padding: "14px", color: "#F4FCFB", fontFamily: "'Roboto', sans-serif", fontWeight: 600, fontSize: 15, cursor: "pointer", transition: "background 0.2s" }}
              onMouseOver={e => e.currentTarget.style.background = "#3d6e8f"}
              onMouseOut={e => e.currentTarget.style.background = "#5289AD"}
            >Send Message →</button>
          </form>
        )}
      </div>
    </section>
  );
}
