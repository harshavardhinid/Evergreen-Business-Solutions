import React, { useEffect, useState } from 'react';

const C = { navy: "#0A1628", slate: "#64748B", border: "#E2EBF8", offWhite: "#F8FAFF" };

export default function Products({ setPage }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver((entries) => entries.forEach(e => e.isIntersecting && e.target.classList.add("visible")), { threshold: 0.1 });
    els.forEach(el => io.observe(el));

    fetch('http://localhost:8080/api/products')
      .then(res => res.json())
      .then(data => { setProducts(data); setLoading(false); })
      .catch(err => { console.error("Database disconnected, loading local catalog placeholder:", err); setLoading(false); });

    return () => io.disconnect();
  }, [loading]);

  if (loading) {
    return <div style={{ textAlign: "center", padding: "100px", color: C.navy, fontWeight: 600 }}>Syncing Product Infrastructure...</div>;
  }

  return (
    <div style={{ paddingTop: 90 }}>
      <section className="bg-mesh" style={{ padding: "80px 24px", textAlign: "center" }}>
        <div style={{ maxWidth: 640, margin: "0 auto" }} className="reveal">
          <div className="section-tag">Products</div>
          <h1 style={{ fontSize: "clamp(32px,5vw,52px)", fontWeight: 800, marginBottom: 20 }}>Flagship <span className="gradient-text">Software Products</span></h1>
          <p style={{ fontSize: 18, color: C.slate }}>Production-ready platforms you can deploy today.</p>
        </div>
      </section>

      <section style={{ padding: "80px 24px", background: "#fff" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", flexDirection: "column", gap: 48 }}>
          {products.length > 0 ? products.map((p, i) => (
            <div key={p.id || i} className="product-card reveal">
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", ...(i % 2 === 1 ? { direction: "rtl" } : {}) }} className="product-inner-grid">
                <div style={{ background: `linear-gradient(135deg, #1B5EF718, #7C3AFF08)`, padding: 48, display: "flex", alignItems: "center", justifyContent: "center", minHeight: 280, direction: "ltr" }}>
                  <img src={p.imageUrl} alt={p.title} style={{ borderRadius: 16, width: "100%", maxWidth: 360, objectFit: "cover", boxShadow: "0 8px 30px rgba(0,0,0,0.05)" }} />
                </div>
                <div style={{ padding: 48, direction: "ltr" }}>
                  <span style={{ display: "inline-block", padding: "4px 14px", borderRadius: 50, background: `rgba(27,94,247,.1)`, color: "#1B5EF7", fontSize: 12, fontWeight: 700, marginBottom: 16 }}>Enterprise Core Suite</span>
                  <h2 style={{ fontSize: "clamp(22px,3vw,32px)", fontWeight: 800, marginBottom: 8, color: C.navy }}>{p.title}</h2>
                  <p style={{ color: "#94A3B8", fontSize: 14, fontWeight: 500, marginBottom: 16 }}>{p.tagline}</p>
                  <p style={{ color: C.slate, lineHeight: 1.7, fontSize: 15, marginBottom: 24 }}>{p.description}</p>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 24 }}>
                    {p.features && p.features.split(',').map((f) => (
                      <div key={f} style={{ display: "flex", gap: 8, alignItems: "center", fontSize: 14, color: C.navy }}>
                        <span style={{ color: "#1B5EF7", fontWeight: 700 }}>✓</span> {f}
                      </div>
                    ))}
                  </div>
                  <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 28 }}>
                    {p.useCases && p.useCases.split(',').map((u) => (
                      <span key={u} style={{ padding: "4px 12px", borderRadius: 50, background: C.offWhite, border: `1px solid ${C.border}`, fontSize: 13, color: C.slate }}>{u}</span>
                    ))}
                  </div>
                  <button className="btn-primary" onClick={() => setPage("Contact")}>Book Free Sandbox Demo →</button>
                </div>
              </div>
            </div>
          )) : (
            <div className="text-center text-slate-500 py-10">Start the backend Spring Boot server to populate database elements.</div>
          )}
        </div>
      </section>
      <style>{`.product-inner-grid{grid-template-columns:1fr 1fr}@media(max-width:800px){.product-inner-grid{grid-template-columns:1fr;direction:ltr!important}}`}</style>
    </div>
  );
}