import React from "react";

export default function Footer({ setPage }) {
  const links = {
    Solutions: ["Custom Software", "Web Development", "Mobile Apps", "ERP Systems", "AI & Automation", "Cloud Services"],
    Company: ["About Us", "Our Team", "Portfolio", "Careers", "Blog"],
    Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
  };
  
  const mapAddress = "Coimbatore, India";
  const mapUrl = `https://maps.google.com/?q=${encodeURIComponent(mapAddress)}`;

  return (
    <footer className="footer-bg" style={{ color: "rgba(255,255,255,.8)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 24px 40px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 48, marginBottom: 60 }} className="footer-grid">
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: "linear-gradient(135deg,#1B5EF7,#7C3AFF)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ color: "#fff", fontFamily: "Sora", fontWeight: 800, fontSize: 14 }}>EG</span>
              </div>
              <span style={{ fontFamily: "Sora", fontWeight: 700, fontSize: 18, color: "#fff" }}>EGBS</span>
            </div>
            <p style={{ color: "rgba(255,255,255,.5)", lineHeight: 1.7, fontSize: 15, maxWidth: 280, marginBottom: 28 }}>
              Evergreen Business Solutions — empowering enterprises with smart digital transformation since 2012.
            </p>
            <div style={{ display: "flex", gap: 12 }}>
              {["LinkedIn", "Twitter", "GitHub", "YouTube"].map((s) => (
                <div key={s} style={{
                  width: 36, height: 36, borderRadius: "50%", border: "1px solid rgba(255,255,255,.15)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 11, color: "rgba(255,255,255,.5)", cursor: "pointer", transition: "all .2s"
                }}>{s[0]}</div>
              ))}
            </div>
          </div>
          {Object.entries(links).map(([cat, items]) => (
            <div key={cat}>
              <h4 style={{ color: "#fff", fontWeight: 700, marginBottom: 20, fontSize: 15 }}>{cat}</h4>
              <ul style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {items.map((item) => (
                  <li key={item}>
                    <button style={{ background: "none", border: "none", color: "rgba(255,255,255,.5)", fontSize: 14, transition: "color .2s", cursor: "pointer", padding: 0 }}
                      onMouseEnter={e => e.target.style.color = "#fff"}
                      onMouseLeave={e => e.target.style.color = "rgba(255,255,255,.5)"}
                      onClick={() => {
                        if (cat === "Company" && item === "Careers") setPage("Careers");
                        else setPage("Solutions");
                      }}>
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,.08)", paddingTop: 32, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
          <p style={{ color: "rgba(255,255,255,.4)", fontSize: 14 }}>© 2026 Evergreen Business Solutions. All rights reserved.</p>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            
            <a href={mapUrl} target="_blank" rel="noopener noreferrer" style={{ color: "rgba(255,255,255,.4)", fontSize: 14, textDecoration: "none" }} onMouseEnter={e => e.target.style.color = "#1B5EF7"} onMouseLeave={e => e.target.style.color = "rgba(255,255,255,.4)"}>
              Coimbatore, India
            </a>
            
            <span style={{ color: "rgba(255,255,255,.4)", fontSize: 14 }}>·</span>
            
            <a href="mailto:info@egbs.in" style={{ color: "rgba(255,255,255,.4)", fontSize: 14, textDecoration: "none" }} onMouseEnter={e => e.target.style.color = "#1B5EF7"} onMouseLeave={e => e.target.style.color = "rgba(255,255,255,.4)"}>
              info@egbs.in
            </a>
            
            <span style={{ color: "rgba(255,255,255,.4)", fontSize: 14 }}>·</span>
            
            <a href="tel:+919994893318" style={{ color: "rgba(255,255,255,.4)", fontSize: 14, textDecoration: "none" }} onMouseEnter={e => e.target.style.color = "#1B5EF7"} onMouseLeave={e => e.target.style.color = "rgba(255,255,255,.4)"}>
              +91 99948 93318
            </a>

          </div>
        </div>
      </div>
      <style>{`.footer-grid{grid-template-columns:2fr 1fr 1fr 1fr}@media(max-width:900px){.footer-grid{grid-template-columns:1fr 1fr}}@media(max-width:600px){.footer-grid{grid-template-columns:1fr}}`}</style>
    </footer>
  );
}