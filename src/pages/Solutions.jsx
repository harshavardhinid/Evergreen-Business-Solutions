import React, { useEffect } from 'react';

const C = { navy: "#0A1628", blue: "#1B5EF7", violet: "#7C3AFF", slate: "#64748B", border: "#E2EBF8" };

export default function Solutions() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver((entries) => entries.forEach(e => e.isIntersecting && e.target.classList.add("visible")), { threshold: 0.1 });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  const solutions = [
    { icon: "💻", title: "Custom Software Development", color: C.blue, desc: "We architect and build bespoke enterprise software from ground up — web portals, SaaS platforms, internal tools, and complex business applications tailored to your exact workflows.", benefits: ["Requirement-driven architecture", "Agile sprint delivery", "Full source code ownership", "Long-term maintenance"] },
    { icon: "🌐", title: "Web Development", color: C.violet, desc: "High-performance, SEO-optimized web platforms built with modern frameworks. From corporate portals to complex e-commerce ecosystems and customer-facing applications.", benefits: ["React / Next.js / Angular", "API-first architecture", "Performance optimization", "Accessibility compliant"] },
    { icon: "📱", title: "Mobile App Development", color: "#06C8E8", desc: "Native iOS and Android apps plus cross-platform solutions using React Native and Flutter. We handle everything from UX design to app store publishing.", benefits: ["iOS & Android native", "React Native / Flutter", "Offline-first capability", "Push notifications & analytics"] },
    { icon: "🔧", title: "ERP Systems", color: "#6BCB77", desc: "End-to-end ERP implementation and customization covering finance, HR, supply chain, manufacturing, and CRM — integrated into a unified operations platform.", benefits: ["Module-by-module rollout", "Legacy data migration", "Custom reports & dashboards", "Multi-site support"] },
    { icon: "🤖", title: "AI & Automation", color: "#FFB800", desc: "Intelligent automation powered by machine learning, NLP, and computer vision. From predictive analytics to autonomous workflow agents that reduce manual effort.", benefits: ["ML model development", "NLP & chatbots", "Process automation (RPA)", "Computer vision solutions"] },
    { icon: "☁️", title: "Cloud Solutions", color: "#FF6B6B", desc: "Cloud strategy, migration, and managed services on AWS, Azure, and GCP. We design resilient, cost-efficient cloud architectures for enterprise workloads.", benefits: ["Cloud-native architecture", "Multi-cloud strategy", "Cost optimization", "DevOps & CI/CD pipelines"] },
    { icon: "⚙️", title: "Business Automation", color: C.blue, desc: "End-to-end digital workflow automation — from document processing and approval chains to complex multi-system integrations that eliminate repetitive manual work.", benefits: ["BPMN workflow design", "Document automation", "ERP/CRM integration", "ROI measurement"] },
    { icon: "🔄", title: "Digital Transformation", color: C.violet, desc: "Strategic digital transformation consulting — technology assessment, roadmap planning, change management, and phased execution for enterprise-wide modernization.", benefits: ["IT landscape assessment", "Transformation roadmap", "Change management", "KPI tracking"] },
  ];

  return (
    <div style={{ paddingTop: 90 }}>
      <section className="bg-mesh" style={{ padding: "80px 24px", textAlign: "center" }}>
        <div style={{ maxWidth: 640, margin: "0 auto" }} className="reveal">
          <div className="section-tag">Solutions</div>
          <h1 style={{ fontSize: "clamp(32px,5vw,52px)", fontWeight: 800, marginBottom: 20 }}>Complete <span className="gradient-text">Digital Solutions</span> Ecosystem</h1>
          <p style={{ fontSize: 18, color: C.slate, lineHeight: 1.7 }}>Every service we offer is built around your unique business context, not cookie-cutter templates.</p>
        </div>
      </section>

      <section style={{ padding: "80px 24px", background: "#fff" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(480px,1fr))", gap: 28 }}>
          {solutions.map((s, i) => (
            <div key={i} className="reveal" style={{ background: "#fff", borderRadius: 24, padding: 40, border: `1px solid ${C.border}`, transition: "all .35s", transitionDelay: `${(i % 4) * 80}ms` }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = `0 20px 60px rgba(27,94,247,.12)`; e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.borderColor = s.color; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.borderColor = C.border; }}>
              <div style={{ display: "flex", gap: 20, alignItems: "flex-start" }}>
                <div style={{ width: 56, height: 56, borderRadius: 16, flexShrink: 0, background: `${s.color}15`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28 }}>{s.icon}</div>
                <div>
                  <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 10, color: C.navy }}>{s.title}</h3>
                  <p style={{ color: C.slate, lineHeight: 1.7, fontSize: 15, marginBottom: 20 }}>{s.desc}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {s.benefits.map((b) => (
                      <span key={b} style={{ padding: "4px 12px", borderRadius: 50, background: `${s.color}12`, color: s.color, fontSize: 13, fontWeight: 600, border: `1px solid ${s.color}25` }}>{b}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};