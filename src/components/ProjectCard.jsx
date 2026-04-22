import { useState } from "react";

export default function ProjectCard({ project, index, onClick }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onClick={onClick}
      onMouseOver={() => setHovered(true)}
      onMouseOut={() => setHovered(false)}
      style={{
        borderRadius: 16, overflow: "hidden", cursor: "pointer",
        background: "#fff", border: "1px solid rgba(172,188,191,0.3)",
        boxShadow: hovered ? "0 16px 40px rgba(36,60,76,0.14)" : "0 2px 8px rgba(36,60,76,0.06)",
        transform: hovered ? "translateY(-6px)" : "translateY(0)",
        transition: "all 0.35s cubic-bezier(0.25,0.46,0.45,0.94)",
        animation: `fadeSlideUp 0.4s ease both`,
        animationDelay: `${index * 0.07}s`,
      }}
    >
      {/* Thumbnail */}
      <div style={{ position: "relative", paddingBottom: "62%", overflow: "hidden" }}>
        <img
          src={project.thumb}
          alt={project.title}
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", transform: hovered ? "scale(1.06)" : "scale(1)", transition: "transform 0.5s ease" }}
        />
        {/* Category badge on hover */}
        <div style={{ position: "absolute", top: 12, right: 12, background: "rgba(36,60,76,0.82)", backdropFilter: "blur(6px)", borderRadius: 100, padding: "4px 12px" }}>
          <span style={{ color: "#ACBCBF", fontFamily: "'Roboto', sans-serif", fontSize: 11, fontWeight: 500 }}>{project.category}</span>
        </div>
        {project.videoUrl && (
          <div style={{ position: "absolute", bottom: 12, left: 12, background: "#5289AD", borderRadius: 100, width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ color: "#fff", fontSize: 12 }}>▶</span>
          </div>
        )}
        {/* Overlay */}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(36,60,76,0.6), transparent)", opacity: hovered ? 1 : 0, transition: "opacity 0.3s", display: "flex", alignItems: "flex-end", padding: 16 }}>
          <span style={{ color: "#F4FCFB", fontFamily: "'Roboto', sans-serif", fontSize: 13, fontWeight: 500 }}>View Details →</span>
        </div>
      </div>

      {/* Card body */}
      <div style={{ padding: "20px 20px 18px" }}>
        <h3 style={{ fontFamily: "'Roboto', serif", fontSize: 16, fontWeight: 700, color: "#243C4C", marginBottom: 10 }}>{project.title}</h3>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {project.tags.map(t => (
            <span key={t} style={{ background: "rgba(82,137,173,0.1)", color: "#5289AD", borderRadius: 4, padding: "3px 8px", fontFamily: "'Roboto', sans-serif", fontSize: 11, fontWeight: 500 }}>{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
