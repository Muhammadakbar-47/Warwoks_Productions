import { STATS } from "../data";

export default function Hero() {
  return (
    <section
      id="home"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(160deg, #243C4C 0%, #1a2d39 60%, #0f1e27 100%)",
        display: "flex", alignItems: "center", justifyContent: "center",
        paddingTop: "100px",
        position: "relative", overflow: "hidden",
      }}
    >
      {/* Decorative circles */}
      <div style={{ position: "absolute", top: -120, right: -120, width: 480, height: 480, borderRadius: "50%", background: "radial-gradient(circle, rgba(82,137,173,0.18) 0%, transparent 70%)" }} />
      <div style={{ position: "absolute", bottom: -80, left: -80, width: 320, height: 320, borderRadius: "50%", background: "radial-gradient(circle, rgba(82,137,173,0.10) 0%, transparent 70%)" }} />
      <div style={{ position: "absolute", top: "30%", left: "5%", width: 1, height: 200, background: "linear-gradient(to bottom, transparent, #5289AD, transparent)", opacity: 0.4 }} />

      <div style={{ maxWidth: 900, textAlign: "center", padding: "0 25px", position: "relative", zIndex: 2 }}>
       

        <h1 className="animate-load"  style={{ fontFamily: "'Montserrat', serif", fontSize: "clamp(2.4rem,6vw,5rem)", fontWeight: 700, color: "#F4FCFB", lineHeight: 1.1, marginBottom: 24 }}>
          We Craft Digital<br />
          <span style={{ color: "#5289AD", fontStyle: "italic" }}>Experiences</span> That<br />
          Leave an Impression.
        </h1>

        <p className="animate-load" style={{ fontFamily: "'Roboto', sans-serif", fontSize: "clamp(1rem,2vw,1.15rem)", color: "#ACBCBF", lineHeight: 1.7, maxWidth: 560, margin: "0 auto 40px" }}>
          From immersive animations to high-performance digital experiences Warwoks Production bridges the gap between creative vision and technology to elevate your brand.
        </p>

        <div className="animate-load"  style={{ animationDelay: "0.4s",display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          <button
            onClick={() => document.getElementById("portfolio")?.scrollIntoView({ behavior: "smooth" })}
            style={{ background: "#5289AD", border: "none", borderRadius: 8, padding: "14px 32px", color: "#F4FCFB", fontFamily: "'Roboto', sans-serif", fontWeight: 600, fontSize: 15, cursor: "pointer", transition: "all 0.2s", letterSpacing: 0.3 }}
            onMouseOver={e => { e.currentTarget.style.background = "#3d6e8f"; e.currentTarget.style.transform = "translateY(-2px)"; }}
            onMouseOut={e => { e.currentTarget.style.background = "#5289AD"; e.currentTarget.style.transform = "translateY(0)"; }}
          >View Our Work</button>
          <button
            onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
            style={{ background: "transparent", border: "1.5px solid rgba(172,188,191,0.4)", borderRadius: 8, padding: "14px 32px", color: "#ACBCBF", fontFamily: "'Roboto', sans-serif", fontWeight: 500, fontSize: 15, cursor: "pointer", transition: "all 0.2s" }}
            onMouseOver={e => { e.currentTarget.style.borderColor = "#5289AD"; e.currentTarget.style.color = "#F4FCFB"; }}
            onMouseOut={e => { e.currentTarget.style.borderColor = "rgba(172,188,191,0.4)"; e.currentTarget.style.color = "#ACBCBF"; }}
          >Learn About Us</button>
        </div>

        {/* Stats row */}
        <div style={{ display: "flex", gap: 48, justifyContent: "center", marginTop: 72,marginBottom:40, flexWrap: "wrap" }}>
          {STATS.map((s) => (
            <div key={s.label} style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "'Montserrat', serif", fontSize: "clamp(1.6rem,4vw,2.4rem)", fontWeight: 700, color: "#5289AD" }}>{s.value}</div>
              <div style={{ fontFamily: "'Roboto', sans-serif", fontSize: 13, color: "#ACBCBF", marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
