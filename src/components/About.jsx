import { useEffect, useRef } from "react";

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active"); 
          observer.unobserve(entry.target); 
        }
      },
      { threshold: 0.4 } 
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }


    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="reveal" id="about" style={{ background: "#F4FCFB", padding: "60px 24px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", textAlign: "center" }}> 
        
        <div style={{ maxWidth: 700, margin: "0 auto" }}> 
          
          {/* Label "About Studio" */}
          <div style={{ display: "inline-block", background: "rgba(82,137,173,0.1)", borderRadius: 4, padding: "4px 12px", marginBottom: 20 }}>
            <span style={{ color: "#5289AD", fontFamily: "'Roboto', sans-serif", fontSize: 12, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase" }}>
              About Studio
            </span>
          </div>

          {/* Heading */}
          <h2 style={{ fontFamily: "'Montserrat', serif", fontSize: "clamp(1.8rem,3.5vw,2.8rem)", fontWeight: 700, color: "#243C4C", lineHeight: 1.2, marginBottom: 20 }}>
            Built on Vision.<br />Driven by Innovation.
          </h2>

          {/* Paragraf 1 */}
          <p style={{ fontFamily: "'Roboto', sans-serif", fontSize: 15, color: "#5e7a85", lineHeight: 1.8, marginBottom: 16 }}>
           Founded in 2025, Warwoks Productions is a multidisciplinary creative studio based in Jakarta. We believe the most impactful digital experiences emerge at the intersection of stunning visuals, motion aesthetics, and functional technology.
          </p>

          {/* Paragraf 2 */}
          <p style={{ fontFamily: "'Roboto', sans-serif", fontSize: 15, color: "#5e7a85", lineHeight: 1.8, marginBottom: 32 }}>
            Our versatile team of photographers, filmmakers, animators, and web  to transform bold ideas into reality through comprehensive digital solutions.
          </p>

          {/* Tags - Tambahkan justifyContent: center */}
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
            {["User-Centered", "Detail-Obsessed", "Always Iterating"].map((tag) => (
              <span key={tag} style={{ background: "#243C4C", color: "#ACBCBF", borderRadius: 100, padding: "6px 14px", fontFamily: "'Roboto', sans-serif", fontSize: 12, fontWeight: 500 }}>
                {tag}
              </span>
            ))}
          </div>
          
        </div>
      </div>
    </section>
  );
}