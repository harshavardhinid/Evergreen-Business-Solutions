import React, { useEffect } from 'react';

const C = { navy: "#0A1628", blue: "#1B5EF7", violet: "#7C3AFF", offWhite: "#F8FAFF", slate: "#64748B", border: "#E2EBF8" };

export default function About() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver((entries) => entries.forEach(e => e.isIntersecting && e.target.classList.add("visible")), { threshold: 0.1 });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  const team = [
    { name: "Rajesh Kumar", role: "CEO & Founder", init: "RK" },
    { name: "Ananya Patel", role: "CTO", init: "AP" },
    { name: "Sujith Nair", role: "Head of Design", init: "SN" },
    { name: "Meena Krishnan", role: "VP Engineering", init: "MK" },
  ];
  const timeline = [
    { year: "2012", event: "EGBS founded in Coimbatore with a 5-member team" },
    { year: "2015", event: "First enterprise ERP deployment for a Fortune 500 client" },
    { year: "2018", event: "AI & Automation division launched; 50-member team" },
    { year: "2020", event: "Cloud-native practice established; international expansion" },
    { year: "2023", event: "200+ projects milestone; ISO 27001 certification" },
    { year: "2025", event: "AI Solutions Center launched; 150+ enterprise clients" },
  ];

  return (
    <div style={{ paddingTop: 90 }}>
      <section className="bg-mesh" style={{ padding: "80px 24px", textAlign: "center" }}>
        <div style={{ maxWidth: 700, margin: "0 auto" }} className="reveal">
          <div className="section-tag">About EGBS</div>
          <h1 style={{ fontSize: "clamp(32px,5vw,52px)", fontWeight: 800, marginBottom: 20 }}>We Build the Digital Backbone of <span className="gradient-text">Tomorrow's Enterprises</span></h1>
          <p style={{ fontSize: 18, color: C.slate, lineHeight: 1.7 }}>Since 2012, Evergreen Business Solutions has partnered with enterprises across manufacturing, finance, healthcare, and retail to architect scalable, intelligent digital systems.</p>
        </div>
      </section>

      <section style={{ padding: "80px 24px", background: "#fff" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }} className="vm-grid">
          {[
            { icon: "🔭", title: "Our Vision", text: "To be the most trusted digital transformation partner for enterprises in emerging markets — enabling businesses to compete globally through technology." },
            { icon: "🎯", title: "Our Mission", text: "To deliver world-class software solutions with integrity, speed, and craftsmanship — creating measurable value for every client we serve." },
          ].map((item, i) => (
            <div key={i} className="reveal glass-card" style={{ padding: 48 }}>
              <div style={{ fontSize: 48, marginBottom: 20 }}>{item.icon}</div>
              <h2 style={{ fontSize: 28, fontWeight: 800, marginBottom: 16 }}>{item.title}</h2>
              <p style={{ color: C.slate, lineHeight: 1.7, fontSize: 16 }}>{item.text}</p>
            </div>
          ))}
        </div>
        <style>{`.vm-grid{grid-template-columns:1fr 1fr}@media(max-width:700px){.vm-grid{grid-template-columns:1fr}}`}</style>
      </section>

      <section style={{ padding: "80px 24px", background: C.offWhite }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }} className="reveal">
            <div className="section-tag">Our Journey</div>
            <h2 style={{ fontSize: "clamp(26px,4vw,40px)", fontWeight: 800 }}>12 Years of <span className="gradient-text">Excellence</span></h2>
          </div>
          {timeline.map((item, i) => (
            <div key={i} className="reveal" style={{ display: "flex", gap: 28, marginBottom: 32, transitionDelay: `${i * 80}ms` }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                <div style={{ width: 52, height: 52, borderRadius: "50%", background: `linear-gradient(135deg,${C.blue},${C.violet})`, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800, fontSize: 13, fontFamily: "Sora", flexShrink: 0 }}>{item.year}</div>
                {i < timeline.length - 1 && <div style={{ width: 2, flex: 1, background: C.border, marginTop: 8 }} />}
              </div>
              <div style={{ paddingBottom: 32, paddingTop: 12 }}>
                <p style={{ fontSize: 16, color: C.navy, lineHeight: 1.6 }}>{item.event}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ padding: "80px 24px", background: "#fff" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }} className="reveal">
            <div className="section-tag">Leadership</div>
            <h2 style={{ fontSize: "clamp(26px,4vw,40px)", fontWeight: 800 }}>Meet the <span className="gradient-text">Team</span></h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 28 }}>
            {team.map((m, i) => (
              <div key={i} className="team-card reveal" style={{ transitionDelay: `${i * 80}ms` }}>
                <div style={{ height: 120, background: `linear-gradient(135deg,${C.blue},${C.violet})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <div style={{ width: 64, height: 64, borderRadius: "50%", background: "rgba(255,255,255,.2)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800, fontSize: 22, fontFamily: "Sora" }}>{m.init}</div>
                </div>
                <div style={{ padding: 24 }}>
                  <h4 style={{ fontWeight: 700, fontSize: 16, marginBottom: 4, color: C.navy }}>{m.name}</h4>
                  <p style={{ color: C.slate, fontSize: 14 }}>{m.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}