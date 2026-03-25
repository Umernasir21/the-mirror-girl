import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import SuspenseSection from "@/components/SuspenseSection";
import CTA from "@/components/CTA";
import CustomCursor from "@/components/CustomCursor";
import SoundToggle from "@/components/SoundToggle";
import { AnimatedReveal } from "./AnimatedReveal";

const C = { accent:"#5DB8D4", silver:"#EAECEE", muted:"#6A7A8A", bg:"#080C11", surface:"#0F1822", surface2:"#162030" };
const PX = "clamp(2rem, 8vw, 7rem)";
const PY = "7rem";

export default function HomePage() {
  return (
    <div style={{ background: C.bg }}>
      <CustomCursor />
      <Navbar />
      <Hero />

      {/* TEASER */}
      <section style={{ position:"relative", paddingLeft:PX, paddingRight:PX, paddingTop:PY, paddingBottom:PY, background:C.surface, overflow:"hidden" }}>
        <div style={{ position:"absolute", inset:0, background:"radial-gradient(ellipse 60% 50% at 50% 0%, rgba(93,184,212,0.04) 0%, transparent 70%)", pointerEvents:"none" }} />
        <div style={{ position:"absolute", top:0, left:0, right:0, height:"1px", background:"linear-gradient(to right,transparent,rgba(93,184,212,0.22),transparent)" }} />
        <div style={{ position:"absolute", bottom:0, left:0, right:0, height:"1px", background:"linear-gradient(to right,transparent,rgba(93,184,212,0.1),transparent)" }} />
        <div style={{ maxWidth:"52rem", margin:"0 auto", position:"relative", zIndex:1 }}>
          <SuspenseSection
            eyebrow="The Story Begins"
            heading="She Was Never Alone"
            body="Thomas and Diane set out on an ordinary road trip. But from the moment Thomas glimpses a child's face in the rear-view mirror — a face that shouldn't be there — nothing will ever be ordinary again. Who is she? Why does she follow them? And what secret has been buried for fifty years inside the walls of a car inherited from across the ocean?"
            align="center"
            quote="She's watching… from the other side."
          />
        </div>
      </section>

      {/* THREE PILLARS */}
      <section style={{ position:"relative", paddingLeft:PX, paddingRight:PX, paddingTop:PY, paddingBottom:PY, background:C.bg, overflow:"hidden" }}>
        <div style={{ maxWidth:"72rem", margin:"0 auto" }}>
          <AnimatedReveal style={{ textAlign:"center", marginBottom:"3.5rem" }}>
            <p style={{ fontFamily:"'Jost',sans-serif", fontSize:"10px", letterSpacing:"0.35em", textTransform:"uppercase", color:C.accent }}>
              Why You'll Be Gripped
            </p>
          </AnimatedReveal>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))", gap:"1px", background:"rgba(255,255,255,0.05)" }}>
            {[
              { n:"01", title:"Unreliable Reality",   body:"Nothing is what it seems. Every sighting warps the world they thought they knew." },
              { n:"02", title:"Psychological Twists", body:"Each chapter peels back another layer of a decades-old conspiracy hiding in plain sight." },
              { n:"03", title:"Suspense-Driven",      body:"The dread builds slowly, relentlessly — until the truth tears through the silence." },
            ].map((item, i) => (
              <AnimatedReveal key={i} delay={i * 0.12}>
                <div style={{ background:C.surface, padding:"clamp(2rem,4vw,3.5rem)", height:"100%" }}>
                  <p style={{ fontFamily:"'Cinzel',serif", fontSize:"clamp(3.5rem,7vw,5.5rem)", fontWeight:700, color:"transparent", WebkitTextStroke:"1px rgba(93,184,212,0.12)", lineHeight:1, marginBottom:"1.5rem", userSelect:"none" }}>{item.n}</p>
                  <h3 style={{ fontFamily:"'Cinzel',serif", fontSize:"0.85rem", letterSpacing:"0.15em", textTransform:"uppercase", color:C.silver, marginBottom:"0.9rem" }}>{item.title}</h3>
                  <p style={{ fontFamily:"'EB Garamond',serif", color:C.muted, lineHeight:1.85, fontSize:"1rem" }}>{item.body}</p>
                </div>
              </AnimatedReveal>
            ))}
          </div>
        </div>
      </section>

      {/* PULL QUOTE */}
      <section style={{ position:"relative", paddingLeft:PX, paddingRight:PX, paddingTop:"9rem", paddingBottom:"9rem", background:C.surface2, overflow:"hidden" }}>
        <div style={{ position:"absolute", top:0, left:0, right:0, height:"1px", background:"linear-gradient(to right,transparent,rgba(93,184,212,0.16),transparent)" }} />
        <div style={{ position:"absolute", inset:0, background:"radial-gradient(ellipse 60% 60% at 30% 50%, rgba(22,44,70,0.4) 0%, transparent 70%)", pointerEvents:"none" }} />
        <AnimatedReveal>
          <div style={{ maxWidth:"50rem", margin:"0 auto", position:"relative" }}>
            <div style={{ position:"absolute", top:"-2rem", left:"-1rem", fontFamily:"'Cinzel',serif", fontSize:"clamp(5rem,10vw,9rem)", lineHeight:1, color:"transparent", WebkitTextStroke:"1px rgba(93,184,212,0.07)", pointerEvents:"none", userSelect:"none" }}>"</div>
            <blockquote style={{ position:"relative", zIndex:1 }}>
              <p style={{ fontFamily:"'EB Garamond',serif", fontStyle:"italic", fontSize:"clamp(1.2rem,2.8vw,2rem)", color:"rgba(234,236,238,0.8)", lineHeight:1.8, marginBottom:"2rem" }}>
                Back in the car, halfway through the remainder of the journey, Thomas happened to glance into the rear-view mirror — and there, staring back at him, was the face of a little girl.
              </p>
              <footer style={{ display:"flex", alignItems:"center", gap:"1rem" }}>
                <div style={{ height:"1px", width:"3rem", background:"rgba(93,184,212,0.4)", flexShrink:0 }} />
                <cite style={{ fontFamily:"'Jost',sans-serif", fontStyle:"normal", fontSize:"10px", letterSpacing:"0.25em", textTransform:"uppercase", color:C.muted }}>
                  Chapter One — The Mirror Girl
                </cite>
              </footer>
            </blockquote>
          </div>
        </AnimatedReveal>
      </section>

      {/* CTA BANNER */}
      <section style={{ position:"relative", paddingLeft:PX, paddingRight:PX, paddingTop:"10rem", paddingBottom:"10rem", background:C.bg, textAlign:"center", overflow:"hidden" }}>
        <div style={{ position:"absolute", inset:0, background:"radial-gradient(ellipse 55% 70% at 50% 50%, rgba(22,44,70,0.35) 0%, transparent 70%)", pointerEvents:"none" }} />
        <div style={{ position:"relative", zIndex:1 }}>
          <AnimatedReveal>
            <p style={{ fontFamily:"'Jost',sans-serif", fontSize:"10px", letterSpacing:"0.35em", textTransform:"uppercase", color:C.muted, marginBottom:"1.5rem" }}>Available Now</p>
            <h2 style={{ fontFamily:"'Cinzel',serif", fontSize:"clamp(2.5rem,7vw,5rem)", letterSpacing:"0.06em", textTransform:"uppercase", color:C.silver, marginBottom:"1.25rem" }}>The Mirror Girl</h2>
            <p style={{ fontFamily:"'EB Garamond',serif", fontStyle:"italic", color:C.muted, fontSize:"clamp(1rem,2vw,1.25rem)", maxWidth:"30rem", margin:"0 auto 3.5rem", lineHeight:1.75 }}>
              Begin reading today. You'll never look in a mirror the same way again.
            </p>
            <div style={{ display:"flex", flexWrap:"wrap", alignItems:"center", justifyContent:"center", gap:"1.25rem" }}>
              <CTA href="https://amazon.com" label="Buy on Amazon" external size="lg" />
              <CTA href="/book" label="Learn More" variant="outline" size="lg" />
            </div>
          </AnimatedReveal>
        </div>
      </section>

      <Footer />
      <SoundToggle />
    </div>
  );
}