import React, { useState, useEffect } from 'react';

const C = { navy: "#0A1628", slate: "#64748B", slateLight: "#94A3B8", border: "#E2EBF8", blue: "#1B5EF7", violet: "#7C3AFF" };

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("All");
  const filters = ["All", "ERP", "Web", "Mobile", "AI", "Cloud"];

  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver((entries) => entries.forEach(e => e.isIntersecting && e.target.classList.add("visible")), { threshold: 0.1 });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, [activeFilter]);

  const projects = [
    { title: "FinEdge Core Banking", client: "FinEdge Technologies", tag: "ERP", color: C.blue, problem: "Legacy COBOL banking system with no API layer, preventing digital channel expansion.", solution: "Cloud-native microservices rewrite with real-time payment processing and open banking APIs.", outcome: "60% faster transaction processing, 3 new digital channels launched, 40% cost reduction." },
    { title: "RetailPro Omnichannel", client: "RetailPro Chain", tag: "Web", color: C.violet, problem: "Disconnected online and offline inventory causing overselling and customer complaints.", solution: "Unified commerce platform with real-time inventory sync, unified POS, and customer data platform.", outcome: "$2.1M reduction in lost sales, NPS improved from 42 to 78, 99.9% inventory accuracy." },
    { title: "MediSys AI Diagnostics", client: "MediSys Hospitals", tag: "AI", color: "#06C8E8", problem: "Radiologist backlog causing 48-hour diagnostic wait times with accuracy inconsistencies.", solution: "Deep learning image analysis pipeline integrated with existing PACS/RIS systems.", outcome: "4-hour average report time, 99.2% accuracy, 3x radiologist productivity improvement." },
    { title: "LogiFlow Mobile TMS", client: "LogiFlow Logistics", tag: "Mobile", color: "#FFB800", problem: "Paper-based delivery management with no real-time visibility for 500+ drivers.", solution: "Cross-platform driver app with offline maps, digital POD, and fleet management dashboard.", outcome: "Zero paper-based processes, 28% fuel savings, real-time ETA accuracy improved to 94%." },
    { title: "BuildSmart Cloud Migration", client: "BuildSmart Corp", tag: "Cloud", color: "#6BCB77", problem: "On-premise infrastructure at capacity with $800K annual maintenance cost.", solution: "AWS migration with containerized workloads, auto-scaling, and multi-region disaster recovery.", outcome: "$480K annual savings, 99.99% availability, deployment frequency increased 10x." },
    { title: "EduNext LMS Platform", client: "EduNext Institute", tag: "Web", color: "#FF6B6B", problem: "Third-party LMS costing $200K/year with poor customization and SCORM limitations.", solution: "Custom React LMS with AI-powered learning paths, live classes, and gamification engine.", outcome: "85% student engagement rate, $170K cost saving, 4.9/5 satisfaction rating." },
  ];

  const filtered = activeFilter === "All" ? projects : projects.filter(p => p.tag === activeFilter);

  return (
    <div style={{ paddingTop: 90 }}>
      <section className="bg-mesh" style={{ padding: "80px 24px", textAlign: "center" }}>
        <div style={{ maxWidth: 640, margin: "0 auto" }} className="reveal">
          <div className="section-tag">Portfolio</div>
          <h1 style={{ fontSize: "clamp(32px,5vw,52px)", fontWeight: 800, marginBottom: 20 }}>Proven Results, <span className="gradient-text">Real Impact</span></h1>
          <p style={{ fontSize: 18, color: C.slate }}>Real problems solved for real businesses.</p>
        </div>
        <div style={{ display: "flex", justifyContent: "center", gap: 10, marginTop: 40, flexWrap: "wrap" }}>
          {filters.map(f => (
            <button key={f} onClick={() => setActiveFilter(f)} style={{
              padding: "8px 20px", borderRadius: 50, fontWeight: 600, fontSize: 14, cursor: "pointer", transition: "all .2s",
              background: activeFilter === f ? `linear-gradient(135deg,${C.blue},${C.violet})` : "#fff",
              color: activeFilter === f ? "#fff" : C.slate,
              border: `1px solid ${activeFilter === f ? "transparent" : C.border}`
            }}>{f}</button>
          ))}
        </div>
      </section>

      <section style={{ padding: "60px 24px", background: "#fff" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(340px,1fr))", gap: 28 }}>
          {filtered.map((p, i) => (
            <div key={p.title} className="reveal" style={{ background: "#fff", borderRadius: 24, overflow: "hidden", border: `1px solid ${C.border}`, transition: "all .3s", transitionDelay: `${i * 80}ms` }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = `0 20px 60px rgba(27,94,247,.12)`; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}>
              <div style={{ height: 6, background: `linear-gradient(90deg,${p.color},${p.color}88)` }} />
              <div style={{ padding: 32 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
                  <div>
                    <span style={{ padding: "3px 10px", borderRadius: 50, fontSize: 11, fontWeight: 700, background: `${p.color}15`, color: p.color, marginBottom: 10, display: "inline-block" }}>{p.tag}</span>
                    <h3 style={{ fontWeight: 800, fontSize: 18, color: C.navy }}>{p.title}</h3>
                    <p style={{ fontSize: 13, color: C.slate }}>{p.client}</p>
                  </div>
                </div>
                {[["Client Problem 🔴", p.problem], ["Solution Provided 🔵", p.solution], ["Outcome Achieved 🟢", p.outcome]].map(([label, text]) => (
                  <div key={label} style={{ marginBottom: 14 }}>
                    <div style={{ fontSize: 12, fontWeight: 700, color: C.slateLight, marginBottom: 4 }}>{label}</div>
                    <p style={{ fontSize: 14, color: C.slate, lineHeight: 1.6 }}>{text}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}