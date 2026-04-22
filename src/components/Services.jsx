import { SERVICES } from "../data";
import { useEffect, useRef } from "react";


export default function Services() {
  const sectionRef = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Menambahkan class active ke semua kartu di dalam section ini
          const cards = entry.target.querySelectorAll(".service-card");
          cards.forEach((card) => card.classList.add("active"));
        }
      },
      { threshold: 0.5 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" ref={sectionRef} style={{ background: "#243C4C", padding: "80px 24px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }} className="service-card">
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <div style={{ display: "inline-block", background: "rgba(82,137,173,0.15)", borderRadius: 4, padding: "4px 12px", marginBottom: 16 }}>
            <span style={{ color: "#5289AD", fontFamily: "'Roboto', sans-serif", fontSize: 12, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase" }}>What We Do</span>
          </div>
          <h2 style={{ fontFamily: "'Montserrat', serif", fontSize: "clamp(1.8rem,3.5vw,2.8rem)", fontWeight: 700, color: "#F4FCFB", lineHeight: 1.2 }}>
            End-to-End Creative<br />Services
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 24 }}>
          {SERVICES.map((s, i) => (
            <div
             key={s.title}
              className="service-card"
              style={{ 
                // Delay animasi berdasarkan index (i) agar muncul bergantian
                transitionDelay: `${i * 0.35}s`,
                background: "rgba(244,252,251,0.04)", 
                border: "1px solid rgba(172,188,191,0.12)", 
                borderRadius: 16, 
                padding: 32, 
                transitionProperty: "all",
                transitionDuration: "0.4s",
                cursor: "pointer" 
              }}
              // Animasi Hover
              onMouseOver={e => {
                e.currentTarget.style.background = "rgba(82,137,173,0.12)";
                e.currentTarget.style.borderColor = "#5289AD";
                e.currentTarget.style.transform = "translateY(-10px)";
              }}
              onMouseOut={e => {
                e.currentTarget.style.background = "rgba(244,252,251,0.04)";
                e.currentTarget.style.borderColor = "rgba(172,188,191,0.12)";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <div style={{ fontSize: 32, marginBottom: 16 }}>{s.icon}</div>
              <h3 style={{fontFamily: "'Montserrat','DM Sans', sans-serif", fontSize: 18, fontWeight: 700, color: "#F4FCFB", marginBottom: 12 }}>{s.title}</h3>
              <p style={{ fontFamily: "'Roboto','DM Sans', sans-serif", fontSize: 14, color: "#ACBCBF", lineHeight: 1.7 }}>{s.desc}</p>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
