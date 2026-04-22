import { useState } from "react"; 
import { PORTFOLIO, CATEGORIES } from "../data"; 
import ProjectCard from "./ProjectCard"; 

export default function Portfolio({ onOpenProject }) {
  const [activeFilter, setActiveFilter] = useState("All");
  const [displayed, setDisplayed] = useState(PORTFOLIO);
  const [animKey, setAnimKey] = useState(0);

  const handleFilter = (cat) => {
    setActiveFilter(cat);
    setAnimKey(k => k + 1);
    setTimeout(() => {
      setDisplayed(cat === "All" ? PORTFOLIO : PORTFOLIO.filter(p => p.category === cat));
    }, 100);
  };

  return (
    <section id="portfolio" style={{ background: "#F4FCFB", padding: "80px 24px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <div style={{ display: "inline-block", background: "rgba(82,137,173,0.1)", borderRadius: 4, padding: "4px 12px", marginBottom: 16 }}>
            <span style={{ color: "#5289AD", fontFamily: "'Roboto', sans-serif", fontSize: 12, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase" }}>Our Work</span>
          </div>
          <h2 style={{ fontFamily: "'Montserrat', serif", fontSize: "clamp(1.8rem,3.5vw,2.8rem)", fontWeight: 700, color: "#243C4C" }}>Selected Portfolio</h2>
        </div>

        {/* Filter Buttons */}
        <div style={{ display: "flex", gap: 10, justifyContent: "center", marginBottom: 48, flexWrap: "wrap" }}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => handleFilter(cat)}
              style={{
                background: activeFilter === cat ? "#5289AD" : "transparent",
                border: `1.5px solid ${activeFilter === cat ? "#5289AD" : "rgba(82,137,173,0.35)"}`,
                borderRadius: 100, padding: "8px 20px",
                color: activeFilter === cat ? "#F4FCFB" : "#5289AD",
                fontFamily: "'Roboto', sans-serif", fontWeight: 500, fontSize: 13,
                cursor: "pointer", transition: "all 0.25s",
              }}
              onMouseOver={e => { if (activeFilter !== cat) { e.currentTarget.style.background = "rgba(82,137,173,0.08)"; } }}
              onMouseOut={e => { if (activeFilter !== cat) { e.currentTarget.style.background = "transparent"; } }}
            >{cat}</button>
          ))}
        </div>

        {/* Grid */}
        <div
          key={animKey}
          style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 24 }}
        >
          {displayed.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} onClick={() => onOpenProject(p)} />
          ))}
        </div>
      </div>
    </section>
  );
}
