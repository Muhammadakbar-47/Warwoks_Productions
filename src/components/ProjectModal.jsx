import { useEffect, useRef } from "react";


export default function ProjectModal({ project, onClose }) {
  const videoRef = useRef(null);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const handleKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handleKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", handleKey); };
  }, [onClose]);

  if (!project) return null;

  return (
    <div
      onClick={onClose}
      style={{ position: "fixed", inset: 0, zIndex: 200, background: "rgba(15,30,39,0.85)", backdropFilter: "blur(8px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 24, animation: "fadeIn 0.25s ease" }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{ background: "#F4FCFB", borderRadius: 20, overflow: "hidden", maxWidth: 760, width: "100%", maxHeight: "90vh", overflowY: "auto", boxShadow: "0 32px 80px rgba(15,30,39,0.4)", animation: "slideUp 0.3s ease" }}
      >
        {/* Video or image */}
        {project.videoUrl ? (
          <video
            ref={videoRef}
            src={project.videoUrl}
            controls
            autoPlay
            style={{ width: "100%", display: "block", maxHeight: 400, objectFit: "cover", background: "#243C4C" }}
          />
        ) : (
          <div style={{ position: "relative", paddingBottom: "52%" }}>
            <img src={project.thumb} alt={project.title} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
        )}

        {/* Content */}
        <div style={{ padding: 36 }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16, marginBottom: 20 }}>
            <div>
              <span style={{ background: "#5289AD", color: "#F4FCFB", borderRadius: 100, padding: "4px 12px", fontFamily: "'Roboto', sans-serif", fontSize: 12, fontWeight: 500 }}>{project.category}</span>
              <h2 style={{ fontFamily: "'Montserrat', serif", fontSize: "clamp(1.4rem,3vw,2rem)", fontWeight: 700, color: "#243C4C", marginTop: 12 }}>{project.title}</h2>
            </div>
            <button
              onClick={onClose}
              style={{ background: "rgba(36,60,76,0.08)", border: "none", borderRadius: "50%", width: 40, height: 40, cursor: "pointer", fontSize: 18, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", color: "#243C4C" }}
            >✕</button>
          </div>

          <p style={{ fontFamily: "'Roboto', sans-serif", fontSize: 15, color: "#5e7a85", lineHeight: 1.8, marginBottom: 24 }}>{project.desc}</p>

          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {project.tags.map(t => (
              <span key={t} style={{ background: "rgba(82,137,173,0.12)", color: "#5289AD", borderRadius: 6, padding: "5px 12px", fontFamily: "'Roboto', sans-serif", fontSize: 12, fontWeight: 500 }}>{t}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
