// ─── Component: Footer ────────────────────────────────────────────────────────
export default function Footer() {
  return (
    <footer style={{ background: "#0f1e27", padding: "40px 24px", borderTop: "1px solid rgba(172,188,191,0.08)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <img src="/assets/hero-img.webp" alt="Logo"style={{ width: 32, height: 32, objectFit: "contain" }}/>
          <span style={{ color: "#ACBCBF", fontFamily: "'DM Sans', sans-serif", fontSize: 14 }}>© 2026 Warwoks Productions. All rights reserved.</span>
        </div>
        <div style={{ display: "flex", gap: 24 }}>
          {["Privacy", "Terms", "Sitemap"].map(l => (
            <a key={l} href="#" style={{ color: "#5e7a85", fontFamily: "'DM Sans', sans-serif", fontSize: 13, textDecoration: "none" }}
              onMouseOver={e => e.target.style.color = "#ACBCBF"}
              onMouseOut={e => e.target.style.color = "#5e7a85"}
            >{l}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}
