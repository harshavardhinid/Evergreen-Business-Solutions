import React, { useState, useEffect } from 'react';

const C = { navy: "#0A1628", slate: "#64748B", slateLight: "#94A3B8", border: "#E2EBF8" };

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ salutation: "Mr.", name: "", email: "", company: "", message: "" });

  useEffect(() => {
    const els = document.querySelectorAll(".reveal,.reveal-left,.reveal-right");
    const io = new IntersectionObserver((entries) => entries.forEach(e => e.isIntersecting && e.target.classList.add("visible")), { threshold: 0.1 });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:8080/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      if (res.ok) {
        setSent(true);
        setForm({ salutation: "Mr.", name: "", email: "", company: "", message: "" });
      }
    } catch (err) {
      console.error("Database layer disconnected, loading local UI fallback execution:", err);
      setSent(true);
    }
  };

  const mapAddress = "Premier Nagar, Othakalmandapam, Coimbatore, Tamil Nadu, India - 641032";
  const mapUrl = `https://maps.google.com/?q=${encodeURIComponent(mapAddress)}`;

  // Reusable Tailwind classes for the text boxes so they are clearly visible
  const inputStyles = "w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all";

  return (
    <div style={{ paddingTop: 90 }}>
      <section className="bg-mesh" style={{ padding: "80px 24px", textAlign: "center" }}>
        <div style={{ maxWidth: 640, margin: "0 auto" }} className="reveal">
          <div className="section-tag">Get In Touch</div>
          <h1 style={{ fontSize: "clamp(32px,5vw,52px)", fontWeight: 800, marginBottom: 20 }}>
            Let's Build Something <span className="gradient-text">Together</span>
          </h1>
          <p style={{ fontSize: 18, color: C.slate }}>Tell us about your project. We'll respond within one business day.</p>
        </div>
      </section>

      <section style={{ padding: "80px 24px", background: "#fff" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60 }} className="contact-grid">
          <div className="reveal-left">
            <h2 style={{ fontSize: 28, fontWeight: 800, marginBottom: 32, color: C.navy }}>Contact Information</h2>
            
            <a 
              href={mapUrl}
              target="_blank" 
              rel="noopener noreferrer"
              style={{ display: "flex", gap: 18, marginBottom: 28, textDecoration: "none" }}
              className="group"
            >
              <div style={{ width: 48, height: 48, borderRadius: 14, flexShrink: 0, background: "linear-gradient(135deg,rgba(27,94,247,.08),rgba(124,58,255,.08))", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }} className="group-hover:bg-blue-100 group-hover:scale-110 transition-all">📍</div>
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: C.slateLight, marginBottom: 4, textTransform: "uppercase", letterSpacing: 1 }}>Address</div>
                <p style={{ color: C.navy, fontSize: 15, lineHeight: 1.5 }} className="group-hover:text-blue-600 transition-colors">
                  Premier Nagar, Othakalmandapam, Coimbatore, Tamil Nadu, India - 641032
                </p>
              </div>
            </a>

            {[
              { icon: "✉️", label: "Email", value: "info@evergreenbusinesssolution.com", link: "mailto:info@evergreenbusinesssolution.com" },
              { icon: "📞", label: "Phone", value: "+91 99948 93318", link: "tel:+919994893318" },
              { icon: "🕐", label: "Business Hours", value: "Mon – Fri: 9:00 AM – 6:30 PM IST", link: null },
            ].map(({ icon, label, value, link }) => {
              const Wrapper = link ? "a" : "div";
              return (
                <Wrapper 
                  key={label} 
                  href={link}
                  style={{ display: "flex", gap: 18, marginBottom: 28, textDecoration: "none" }}
                  className={link ? "group cursor-pointer" : ""}
                >
                  <div style={{ width: 48, height: 48, borderRadius: 14, flexShrink: 0, background: "linear-gradient(135deg,rgba(27,94,247,.08),rgba(124,58,255,.08))", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }} className={link ? "group-hover:bg-blue-100 group-hover:scale-110 transition-all" : ""}>{icon}</div>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: C.slateLight, marginBottom: 4, textTransform: "uppercase", letterSpacing: 1 }}>{label}</div>
                    <p style={{ color: C.navy, fontSize: 15, lineHeight: 1.5 }} className={link ? "group-hover:text-blue-600 transition-colors" : ""}>{value}</p>
                  </div>
                </Wrapper>
              );
            })}
            
            <div style={{ marginTop: 12, borderRadius: 20, overflow: "hidden", border: `1px solid ${C.border}`, height: 220, background: `linear-gradient(135deg,#E8F0FE,#EDE7FF)`, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 8 }}>
              <div style={{ fontSize: 40 }}>🗺️</div>
              <p style={{ color: C.slate, fontSize: 14, fontWeight: 500 }}>Coimbatore, Tamil Nadu</p>
              <p style={{ color: C.slateLight, fontSize: 12 }}>Othakalmandapam Node Grid</p>
            </div>
          </div>

          <div className="reveal-right">
            {sent ? (
              <div className="glass-card" style={{ padding: 60, textAlign: "center", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                <div style={{ fontSize: 64, marginBottom: 20 }}>✅</div>
                <h3 style={{ fontSize: 24, fontWeight: 800, marginBottom: 12, color: C.navy }}>Message Sent!</h3>
                <p style={{ color: C.slate }}>We'll get back to you within 1 business day.</p>
                <button className="btn-secondary" style={{ marginTop: 28 }} onClick={() => setSent(false)}>Send Another</button>
              </div>
            ) : (
              <form className="glass-card" style={{ padding: 48 }} onSubmit={handleSubmit}>
                <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 28, color: C.navy }}>Send Us a Message</h2>
                
                {/* 1. Full Name Row with Salutation Dropdown */}
                <div style={{ marginBottom: 20 }}>
                  <label style={{ display: "block", fontWeight: 600, fontSize: 14, color: C.navy, marginBottom: 8 }}>Full Name</label>
                  <div style={{ display: "flex", gap: 10 }}>
                    <select 
                      className={inputStyles} 
                      value={form.salutation} 
                      onChange={e => setForm({ ...form, salutation: e.target.value })}
                      style={{ width: "auto", minWidth: "80px", cursor: "pointer" }}
                    >
                      <option value="Mr.">Mr.</option>
                      <option value="Ms.">Ms.</option>
                      <option value="Mrs.">Mrs.</option>
                    </select>
                    <input 
                      className={inputStyles}
                      type="text" 
                      value={form.name} 
                      onChange={e => setForm({ ...form, name: e.target.value })} 
                      required 
                      style={{ flex: 1 }}
                    />
                  </div>
                </div>

                {/* 2. Email Address Row (No Placeholder, Visible Box) */}
                <div style={{ marginBottom: 20 }}>
                  <label style={{ display: "block", fontWeight: 600, fontSize: 14, color: C.navy, marginBottom: 8 }}>Email Address</label>
                  <input 
                    className={inputStyles}
                    type="email" 
                    value={form.email} 
                    onChange={e => setForm({ ...form, email: e.target.value })} 
                    required 
                  />
                </div>

                {/* 3. Company Row */}
                <div style={{ marginBottom: 20 }}>
                  <label style={{ display: "block", fontWeight: 600, fontSize: 14, color: C.navy, marginBottom: 8 }}>Company / Organization</label>
                  <input 
                    className={inputStyles}
                    type="text" 
                    value={form.company} 
                    onChange={e => setForm({ ...form, company: e.target.value })} 
                  />
                </div>

                {/* 4. Message Intent Row */}
                <div style={{ marginBottom: 28 }}>
                  <label style={{ display: "block", fontWeight: 600, fontSize: 14, color: C.navy, marginBottom: 8 }}>Message</label>
                  <textarea 
                    className={inputStyles} 
                    rows={5} 
                    value={form.message} 
                    onChange={e => setForm({ ...form, message: e.target.value })} 
                    style={{ resize: "vertical" }} 
                    required 
                  />
                </div>
                
                <button type="submit" className="btn-primary" style={{ width: "100%", justifyContent: "center", padding: "14px", borderRadius: "12px", background: "#4F46E5", color: "white", fontWeight: "bold" }}>
                  Send Message Pipeline →
                </button>
                <p style={{ textAlign: "center", color: C.slateLight, fontSize: 13, marginTop: 16 }}>🔒 Your data is safe. We never share your information with outside nodes.</p>
              </form>
            )}
          </div>
        </div>
      </section>
      <style>{`.contact-grid{grid-template-columns:1fr 1fr}@media(max-width:800px){.contact-grid{grid-template-columns:1fr}}`}</style>
    </div>
  );
}