import React, { useEffect, useState, useRef } from 'react';
import DashboardIllustration from '../components/DashboardIllustration';

const C = {
  navy: "#0A1628",
  blue: "#1B5EF7",
  cyan: "#06C8E8",
  violet: "#7C3AFF",
  offWhite: "#F8FAFF",
  slate: "#64748B",
  slateLight: "#94A3B8",
  border: "#E2EBF8"
};

function useCounter(target, duration = 2000, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);
  return count;
}

export default function Home({ setPage }) {
  const [started, setStarted] = useState(false);
  const ref = useRef();
  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    const els = document.querySelectorAll(".reveal,.reveal-left,.reveal-right");
    const ioReveal = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((el) => ioReveal.observe(el));

    const ioStats = new IntersectionObserver(([e]) => { if (e.isIntersecting) setStarted(true); }, { threshold: 0.3 });
    if (ref.current) ioStats.observe(ref.current);

    fetch('http://localhost:8080/api/testimonials')
      .then(res => res.json())
      .then(data => setTestimonials(data))
      .catch(err => console.error("Database connection failure, backend might be offline:", err));

    return () => {
      ioReveal.disconnect();
      ioStats.disconnect();
    };
  }, []);

  const logos = ["TechCorp", "FinEdge", "MediSys", "RetailPro", "LogiFlow", "BuildSmart", "EduNext", "AutoHive"];
  const services = [
    { icon: "💻", title: "Custom Software", desc: "Bespoke enterprise applications tailored to your exact workflows." },
    { icon: "🌐", title: "Web Development", desc: "High-performance web platforms with stunning user experiences." },
    { icon: "📱", title: "Mobile Apps", desc: "Native & cross-platform mobile solutions for iOS and Android." },
    { icon: "🔧", title: "ERP Systems", desc: "Integrated enterprise resource planning built for scale." },
    { icon: "🤖", title: "AI & Automation", desc: "Intelligent automation to reduce costs and accelerate decisions." },
    { icon: "☁️", title: "Cloud Solutions", desc: "Scalable cloud architecture with enterprise-grade security." },
  ];
  const features = [
    { icon: "💡", title: "Innovation First", desc: "We leverage emerging tech like AI, ML, and blockchain to future-proof your business." },
    { icon: "📈", title: "Built to Scale", desc: "Architecture designed for growth — from startup to enterprise without rebuilding." },
    { icon: "🛡️", title: "Rock-Solid Reliability", desc: "99.9% uptime SLAs backed by enterprise-grade infrastructure and 24/7 support." },
    { icon: "🔐", title: "Security by Default", desc: "ISO 27001 aligned security practices, data encryption, and compliance frameworks." },
  ];
  const statsData = [
    { target: 200, suffix: "+", label: "Projects Delivered", icon: "🚀" },
    { target: 150, suffix: "+", label: "Clients Served", icon: "🏢" },
    { target: 12, suffix: "+", label: "Years Experience", icon: "⭐" },
    { target: 98, suffix: "%", label: "Client Satisfaction", icon: "❤️" },
  ];

  return (
    <>
      <section className="bg-mesh" style={{ paddingTop: 140, paddingBottom: 100, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -100, right: -100, width: 600, height: 600, borderRadius: "50%", background: "radial-gradient(circle,rgba(124,58,255,.06),transparent 70%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: -80, left: -80, width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle,rgba(27,94,247,.06),transparent 70%)", pointerEvents: "none" }} />
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }} className="hero-grid">
            <div className="reveal-left">
              <div className="section-tag">🚀 Trusted by 200+ enterprises</div>
              <h1 style={{ fontSize: "clamp(36px,5vw,58px)", fontWeight: 800, lineHeight: 1.1, marginBottom: 24, color: C.navy }}>
                Transforming Businesses Through <span className="gradient-text">Smart Digital Solutions</span>
              </h1>
              <p style={{ fontSize: 18, color: C.slate, lineHeight: 1.7, marginBottom: 40, maxWidth: 480 }}>
                Evergreen Business Solutions empowers enterprises with cutting-edge software, AI-driven automation, and full-spectrum digital transformation.
              </p>
              <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                <button className="btn-primary" onClick={() => setPage("Contact")}>Book a Free Demo →</button>
                <button className="btn-secondary" onClick={() => setPage("Solutions")}>Explore Solutions</button>
              </div>
              <div style={{ marginTop: 48, display: "flex", gap: 40, flexWrap: "wrap" }}>
                {[["200+", "Projects"], ["98%", "Client Satisfaction"], ["50+", "Experts"]].map(([n, l]) => (
                  <div key={l}>
                    <div style={{ fontSize: 26, fontFamily: "Sora", fontWeight: 800, color: C.blue }}>{n}</div>
                    <div style={{ fontSize: 13, color: C.slate }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="reveal-right" style={{ position: "relative" }}>
              <DashboardIllustration />
              <div className="glass-card" style={{ position: "absolute", top: -20, right: -10, padding: "10px 18px", display: "flex", alignItems: "center", gap: 10, animation: "float1 4s ease-in-out infinite" }}>
                <span style={{ fontSize: 22 }}>⚡</span>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: C.navy }}>98% Uptime</div>
                  <div style={{ fontSize: 11, color: C.slate }}>Enterprise SLA</div>
                </div>
              </div>
              <div className="glass-card" style={{ position: "absolute", bottom: 20, left: -20, padding: "10px 18px", display: "flex", alignItems: "center", gap: 10, animation: "float2 4s ease-in-out infinite" }}>
                <span style={{ fontSize: 22 }}>🤖</span>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: C.navy }}>AI-Powered</div>
                  <div style={{ fontSize: 11, color: C.slate }}>Smart Automation</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <style>{`.hero-grid{grid-template-columns:1fr 1fr}@media(max-width:900px){.hero-grid{grid-template-columns:1fr}.hero-grid>div:nth-child(2){display:none}}`}</style>
      </section>

      {/* Rest of your sections remain the same... */}
      <section style={{ padding: "60px 0", background: "#fff", borderTop: `1px solid ${C.border}`, borderBottom: `1px solid ${C.border}`, overflow: "hidden" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
          <p style={{ textAlign: "center", color: C.slateLight, fontSize: 14, fontWeight: 500, marginBottom: 32, letterSpacing: 1, textTransform: "uppercase" }}>Trusted by industry leaders</p>
          <div style={{ display: "flex", gap: 40, animation: "marquee 20s linear infinite", width: "max-content" }}>
            {[...logos, ...logos].map((logo, i) => (
              <div key={i} style={{ padding: "10px 28px", border: `1px solid ${C.border}`, borderRadius: 50, fontSize: 14, fontWeight: 600, color: C.slate, whiteSpace: "nowrap", background: "#F8FAFF", minWidth: 100, textAlign: "center" }}>{logo}</div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "100px 0", background: C.offWhite }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }} className="reveal">
            <div className="section-tag">Our Services</div>
            <h2 style={{ fontSize: "clamp(28px,4vw,42px)", fontWeight: 800, marginBottom: 16 }}>End-to-End <span className="gradient-text">Digital Solutions</span></h2>
            <p style={{ color: C.slate, maxWidth: 520, margin: "0 auto", fontSize: 17 }}>From concept to deployment, we cover every layer of your digital transformation journey.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 24 }}>
            {services.map((s, i) => (
              <div key={i} className="service-card reveal" style={{ transitionDelay: `${i * 80}ms` }} onClick={() => setPage("Solutions")}>
                <div className="icon-wrap" style={{ fontSize: 36, marginBottom: 20 }}>{s.icon}</div>
                <div className="sc-content">
                  <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 10, color: C.navy }}>{s.title}</h3>
                  <p style={{ color: C.slate, lineHeight: 1.6, fontSize: 15 }}>{s.desc}</p>
                </div>
                <div style={{ marginTop: 20, display: "flex", alignItems: "center", gap: 8, color: C.blue, fontWeight: 600, fontSize: 14 }} className="sc-content">
                  Learn more <span>→</span>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 48 }} className="reveal">
            <button className="btn-secondary" onClick={() => setPage("Solutions")}>View All Solutions</button>
          </div>
        </div>
      </section>

      <section style={{ padding: "100px 0", background: "#fff" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }} className="why-grid">
            <div className="reveal-left">
              <div className="section-tag">Why Choose Us</div>
              <h2 style={{ fontSize: "clamp(28px,4vw,42px)", fontWeight: 800, marginBottom: 20 }}>Why 200+ Enterprises <span className="gradient-text">Trust EGBS</span></h2>
              <p style={{ color: C.slate, fontSize: 17, lineHeight: 1.7, marginBottom: 36 }}>We combine deep domain expertise with cutting-edge technology to deliver measurable business outcomes — not just software.</p>
              <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                {["ISO Certified", "GDPR Compliant", "24/7 Support", "Agile Delivery"].map((tag) => (
                  <span key={tag} style={{ padding: "6px 16px", background: "linear-gradient(135deg,rgba(27,94,247,.08),rgba(124,58,255,.08))", border: "1px solid rgba(27,94,247,.15)", borderRadius: 50, fontSize: 13, fontWeight: 600, color: C.blue }}>{tag}</span>
                ))}
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }} className="reveal-right">
              {features.map((f, i) => (
                <div key={i} style={{ background: C.offWhite, borderRadius: 20, padding: 28, border: `1px solid ${C.border}`, transition: "all .3s" }}>
                  <div style={{ fontSize: 32, marginBottom: 14 }}>{f.icon}</div>
                  <h4 style={{ fontWeight: 700, fontSize: 16, marginBottom: 8, color: C.navy }}>{f.title}</h4>
                  <p style={{ color: C.slate, fontSize: 14, lineHeight: 1.6 }}>{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <style>{`.why-grid{grid-template-columns:1fr 1fr}@media(max-width:900px){.why-grid{grid-template-columns:1fr}}`}</style>
      </section>

      <section ref={ref} style={{ padding: "100px 0", background: `linear-gradient(135deg,${C.navy} 0%,#0F2040 100%)`, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 70% 70% at 50% 50%,rgba(27,94,247,.15),transparent)", pointerEvents: "none" }} />
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", position: "relative" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <div className="section-tag" style={{ color: C.cyan, borderColor: "rgba(6,200,232,.3)", background: "rgba(6,200,232,.08)" }}>Our Impact</div>
            <h2 style={{ fontSize: "clamp(28px,4vw,42px)", fontWeight: 800, color: "#fff" }}>Numbers That Speak for Themselves</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 28 }}>
            {statsData.map(({ target, suffix, label, icon }, i) => {
              const count = useCounter(target, 2000, started);
              return (
                <div key={i} style={{ background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.1)", borderRadius: 24, padding: "44px 32px", textAlign: "center", backdropFilter: "blur(10px)", transition: "transform .3s" }}>
                  <div style={{ fontSize: 40, marginBottom: 16 }}>{icon}</div>
                  <div style={{ fontSize: 52, fontFamily: "Sora", fontWeight: 800, color: "#fff", marginBottom: 8 }}>{count}{suffix}</div>
                  <div style={{ color: "rgba(255,255,255,.6)", fontSize: 16 }}>{label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section style={{ padding: "100px 0", background: C.offWhite }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }} className="reveal">
            <div className="section-tag">Testimonials</div>
            <h2 style={{ fontSize: "clamp(28px,4vw,42px)", fontWeight: 800 }}>What Our <span className="gradient-text">Clients Say</span></h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 24 }}>
            {testimonials.map((t, i) => (
              <div key={t.id || i} className="testimonial-card reveal" style={{ transitionDelay: `${i * 100}ms` }}>
                <div style={{ display: "flex", gap: 6, marginBottom: 20 }}>
                  {[...Array(t.rating || 5)].map((_, j) => <span key={j} style={{ color: "#FFB800", fontSize: 16 }}>★</span>)}
                </div>
                <p style={{ color: C.slate, lineHeight: 1.7, fontSize: 15, marginBottom: 24, fontStyle: "italic" }}>"{t.feedback}"</p>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <div style={{ width: 44, height: 44, borderRadius: "50%", background: `linear-gradient(135deg,${C.blue},${C.violet})`, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 14 }}>
                    {t.clientName ? t.clientName.split(' ').map(n=>n[0]).join('') : "C"}
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 15, color: C.navy }}>{t.clientName}</div>
                    <div style={{ fontSize: 13, color: C.slate }}>{t.designation}, {t.companyName}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "100px 24px", background: `linear-gradient(135deg,${C.blue} 0%,${C.violet} 100%)`, textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -60, right: -60, width: 300, height: 300, borderRadius: "50%", background: "rgba(255,255,255,.06)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: -80, left: -80, width: 400, height: 400, borderRadius: "50%", background: "rgba(255,255,255,.04)", pointerEvents: "none" }} />
        <div style={{ position: "relative", maxWidth: 680, margin: "0 auto" }}>
          <h2 style={{ fontSize: "clamp(28px,4vw,46px)", fontWeight: 800, color: "#fff", marginBottom: 20 }}>Ready to Digitize Your Business?</h2>
          <p style={{ color: "rgba(255,255,255,.8)", fontSize: 18, marginBottom: 40, lineHeight: 1.6 }}>Join 200+ companies already running on EGBS solutions. Let's build something remarkable together.</p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <button onClick={() => setPage("Contact")} style={{ background: "#fff", color: C.blue, padding: "14px 32px", borderRadius: 50, fontWeight: 700, fontSize: 16 }}>Book a Free Demo →</button>
            <button onClick={() => setPage("Solutions")} style={{ background: "transparent", color: "#fff", padding: "13px 31px", borderRadius: 50, fontWeight: 600, fontSize: 16, border: "2px solid rgba(255,255,255,.6)" }}>Explore Solutions</button>
          </div>
        </div>
      </section>
    </>
  );
}