import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import CustomCursor from "@/components/CustomCursor";
import SoundToggle from "@/components/SoundToggle";
import { AnimatedReveal } from "../AnimatedReveal";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About the Author — James Pithouse",
  description: "James Pithouse writes about grief, memory, and the difficult choices that shape our lives.",
};

const C = { accent:"#5DB8D4", silver:"#EAECEE", muted:"#6A7A8A", bg:"#080C11", surface:"#0F1822", surface2:"#162030" };
const PX = "clamp(2rem, 8vw, 7rem)";
const PY = "6rem";

export default function AboutPage() {
  return (
    <div style={{ background: C.bg }}>
      <CustomCursor />
      <Navbar />

      {/* HEADER */}
      <section style={{ position:"relative", minHeight:"55vh", display:"flex", alignItems:"flex-end", paddingLeft:PX, paddingRight:PX, paddingTop:"10rem", paddingBottom:"5rem", overflow:"hidden" }}>
        <div style={{ position:"absolute", inset:0, background:"linear-gradient(180deg,#020408 0%,#080C11 50%,#0F1822 100%)" }} />
        <div style={{ position:"absolute", inset:0, background:"radial-gradient(ellipse 60% 60% at 20% 50%, rgba(22,44,70,0.4) 0%, transparent 70%)" }} />
        <div style={{ position:"relative", zIndex:1 }}>
          <AnimatedReveal>
            <p style={{ fontFamily:"'Jost',sans-serif", fontSize:"10px", letterSpacing:"0.35em", textTransform:"uppercase", color:C.accent, marginBottom:"1rem" }}>The Author</p>
          </AnimatedReveal>
          <AnimatedReveal delay={0.1}>
            <h1 style={{ fontFamily:"'Cinzel',serif", fontWeight:700, fontSize:"clamp(3.5rem,9vw,7rem)", letterSpacing:"0.04em", textTransform:"uppercase", color:C.silver, lineHeight:1, margin:0 }}>
              James<br />Pithouse
            </h1>
          </AnimatedReveal>
          <AnimatedReveal delay={0.2}>
            <div style={{ height:"1px", width:"6rem", background:"linear-gradient(to right,rgba(93,184,212,0.6),transparent)", marginTop:"2rem" }} />
          </AnimatedReveal>
        </div>
      </section>

      {/* BIO */}
      <section style={{ position:"relative", paddingLeft:PX, paddingRight:PX, paddingTop:PY, paddingBottom:PY, background:C.surface, overflow:"hidden" }}>
        <div style={{ position:"absolute", top:0, left:0, right:0, height:"1px", background:"linear-gradient(to right,transparent,rgba(93,184,212,0.18),transparent)" }} />
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))", gap:"4rem", maxWidth:"72rem", margin:"0 auto" }}>
          <AnimatedReveal>
            <div style={{ display:"flex", flexDirection:"column", gap:"1.5rem" }}>
              {[
                "James Pithouse writes about the things we carry and the silences we keep. His work explores grief, memory, and the difficult choices that shape our lives.",
                "He believes in honest storytelling that doesn't shy away from darkness or complexity. He's drawn to characters who exist in the spaces between right and wrong — who struggle with their past and the weight of their decisions.",
                "His stories aim to unsettle as much as they comfort.",
              ].map((p, i) => (
                <p key={i} style={{ fontFamily:"'EB Garamond',serif", fontSize:"1.15rem", color:C.muted, lineHeight:1.9, fontStyle:i===2?"italic":"normal" }}>{p}</p>
              ))}
            </div>
          </AnimatedReveal>
          <AnimatedReveal delay={0.15}>
            <div style={{ display:"flex", flexDirection:"column", gap:"1.5rem" }}>
              {[
                "James approaches each narrative with care, believing that the best fiction lingers in the mind long after the book is closed. He writes to move readers — to make them feel the ache of absence and the burden of choice.",
                "The Mirror Girl reflects his commitment to truthful, emotional storytelling. It is a story about what we inherit — not just in property and possessions, but in guilt, silence, and the sins we refuse to name.",
                "He continues to write and explore the shadows that define us all.",
              ].map((p, i) => (
                <p key={i} style={{ fontFamily:"'EB Garamond',serif", fontSize:"1.15rem", color:C.muted, lineHeight:1.9 }}>{p}</p>
              ))}
            </div>
          </AnimatedReveal>
        </div>
      </section>

      {/* QUOTE */}
      <section style={{ position:"relative", paddingLeft:PX, paddingRight:PX, paddingTop:"9rem", paddingBottom:"9rem", background:C.bg, overflow:"hidden" }}>
        <div style={{ position:"absolute", inset:0, background:"radial-gradient(ellipse 60% 60% at 70% 50%, rgba(22,44,70,0.3) 0%, transparent 70%)" }} />
        <AnimatedReveal>
          <div style={{ maxWidth:"50rem", margin:"0 auto", position:"relative" }}>
            <div style={{ position:"absolute", top:"-2rem", right:0, fontFamily:"'Cinzel',serif", fontSize:"clamp(5rem,10vw,9rem)", lineHeight:1, color:"transparent", WebkitTextStroke:"1px rgba(93,184,212,0.06)", pointerEvents:"none", userSelect:"none" }}>"</div>
            <blockquote style={{ position:"relative", zIndex:1 }}>
              <p style={{ fontFamily:"'EB Garamond',serif", fontStyle:"italic", fontSize:"clamp(1.3rem,2.8vw,2.1rem)", color:"rgba(234,236,238,0.75)", lineHeight:1.8, marginBottom:"2rem" }}>
                Writing has always been my way of making sense of loss and the human condition. The best fiction lingers in the mind long after the book is closed.
              </p>
              <footer style={{ display:"flex", alignItems:"center", gap:"1rem" }}>
                <div style={{ height:"1px", width:"3rem", background:"rgba(93,184,212,0.4)", flexShrink:0 }} />
                <cite style={{ fontFamily:"'Jost',sans-serif", fontStyle:"normal", fontSize:"10px", letterSpacing:"0.25em", textTransform:"uppercase", color:C.muted }}>James Pithouse</cite>
              </footer>
            </blockquote>
          </div>
        </AnimatedReveal>
      </section>

      {/* THEMES */}
      <section style={{ position:"relative", paddingLeft:PX, paddingRight:PX, paddingTop:PY, paddingBottom:PY, background:C.surface2, overflow:"hidden" }}>
        <div style={{ position:"absolute", top:0, left:0, right:0, height:"1px", background:"linear-gradient(to right,transparent,rgba(93,184,212,0.15),transparent)" }} />
        <div style={{ maxWidth:"72rem", margin:"0 auto" }}>
          <AnimatedReveal>
            <p style={{ fontFamily:"'Jost',sans-serif", fontSize:"10px", letterSpacing:"0.35em", textTransform:"uppercase", color:C.accent, marginBottom:"3rem" }}>Recurring Themes</p>
          </AnimatedReveal>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))", gap:"1px", background:"rgba(255,255,255,0.05)" }}>
            {[
              { theme:"Memory & Loss",       desc:"The way the past refuses to stay buried — and what happens when it surfaces uninvited." },
              { theme:"Guilt & Consequence", desc:"Every choice leaves a mark. His characters live in the aftermath of decisions they cannot undo." },
              { theme:"Hidden Truths",       desc:"Secrets passed between generations like heirlooms — only these destroy instead of endure." },
              { theme:"Moral Ambiguity",     desc:"Good people do terrible things. Terrible people seek redemption. Nothing is clean." },
            ].map((item, i) => (
              <AnimatedReveal key={i} delay={i * 0.08}>
                <div style={{ background:C.surface, padding:"2.5rem 2rem" }}>
                  <h3 style={{ fontFamily:"'Cinzel',serif", fontSize:"0.82rem", letterSpacing:"0.15em", textTransform:"uppercase", color:C.silver, marginBottom:"1rem" }}>{item.theme}</h3>
                  <p style={{ fontFamily:"'EB Garamond',serif", fontSize:"1.05rem", color:C.muted, lineHeight:1.8 }}>{item.desc}</p>
                </div>
              </AnimatedReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ position:"relative", paddingLeft:PX, paddingRight:PX, paddingTop:"9rem", paddingBottom:"9rem", background:C.bg, textAlign:"center", overflow:"hidden" }}>
        <div style={{ position:"absolute", inset:0, background:"radial-gradient(ellipse 50% 60% at 50% 50%, rgba(22,44,70,0.3) 0%, transparent 70%)" }} />
        <div style={{ position:"relative", zIndex:1 }}>
          <AnimatedReveal>
            <p style={{ fontFamily:"'EB Garamond',serif", fontStyle:"italic", fontSize:"1.2rem", color:C.muted, marginBottom:"2.5rem" }}>Read his debut psychological thriller today.</p>
            <div style={{ display:"flex", flexWrap:"wrap", alignItems:"center", justifyContent:"center", gap:"1.25rem" }}>
              <CTA href="/book" label="Explore the Book" size="lg" />
              <CTA href="/contact" label="Get in Touch" variant="outline" size="lg" />
            </div>
          </AnimatedReveal>
        </div>
      </section>

      <Footer />
      <SoundToggle />
    </div>
  );
}