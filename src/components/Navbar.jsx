import { useState, useEffect } from "react";
import { NAV_LINKS } from "../data";


export default function Navbar({ activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

const scrollTo = (id) => {
  const element = document.getElementById(id.toLowerCase());
  
  if (element) {
    element.scrollIntoView({ 
      behavior: "smooth", 
      block: "start"      
    });
  }
  setMenuOpen(false); 
};

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        width: "100%",
        zIndex: 100,
        transition: "all 0.4s ease",
        background: scrolled ? "rgba(36,60,76,0.97)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        boxShadow: scrolled ? "0 2px 24px rgba(36,60,76,0.18)" : "none",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 68 }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
         <img src="/assets/hero-img.webp" alt="Logo"style={{ width: 32, height: 32, objectFit: "contain" }}/>
          <span style={{ color: "#F4FCFB", fontWeight: 700, fontSize: 18, letterSpacing: 2.5, fontFamily: "'Montserrat', sans-serif" }}>Warwoks<span style={{ color: "#5289AD" }}>Productions</span></span>
        </div>

        {/* Desktop links */}
        <div style={{ display: "flex", gap: 36, alignItems: "center" }} className="desktop-nav">
          {NAV_LINKS.map((l) => (
            <button
              key={l}
              onClick={() => scrollTo(l)}
              style={{
                background: "none", border: "none", cursor: "pointer",
                color: activeSection === l.toLowerCase() ? "#5289AD" : "#ACBCBF",
                fontFamily: "''Montserrat', sans-serif", fontWeight: 500, fontSize: 14,
                letterSpacing: 0.5, transition: "color 0.2s",
                borderBottom: activeSection === l.toLowerCase() ? "2px solid #5289AD" : "2px solid transparent",
                paddingBottom: 2,
              }}
            >{l}</button>
          ))}
          <button
            onClick={() => scrollTo("Contact")}
            style={{
              background: "#5289AD", border: "none", borderRadius: 6, padding: "8px 20px",
              color: "#F4FCFB", fontFamily: "'Roboto', sans-serif", fontWeight: 600, fontSize: 14,
              cursor: "pointer", transition: "background 0.2s",
            }}
            onMouseOver={e => e.currentTarget.style.background = "#3d6e8f"}
            onMouseOut={e => e.currentTarget.style.background = "#5289AD"}
          >Get in Touch</button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="mobile-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ background: "none", border: "none", cursor: "pointer", display: "none", flexDirection: "column", gap: 5, padding: 6 }}
        >
          {[0,1,2].map(i => (
            <div key={i} style={{ width: 24, height: 2, background: "#F4FCFB", borderRadius: 2, transition: "all 0.3s" }} />
          ))}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{ background: "#243C4C", padding: "16px 24px 24px", display: "flex", flexDirection: "column", gap: 16 }} className="mobile-menu">
          {NAV_LINKS.map((l) => (
            <button
              key={l}
              onClick={() => scrollTo(l)}
              style={{ background: "none", border: "none", cursor: "pointer", color: "#ACBCBF", fontFamily: "'Roboto', sans-serif", fontWeight: 500, fontSize: 15, textAlign: "left" }}
            >{l}</button>
          ))}
        </div>
      )}
    </nav>
  );
}
