import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import CustomCursor from "@/components/CustomCursor";
import SoundToggle from "@/components/SoundToggle";
import { AnimatedReveal } from "../AnimatedReveal";
import Image from "next/image";
import { Eye, Brain, Layers, Zap, BookOpen, Users } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The Book — The Mirror Girl by James Pithouse",
  description: "A psychological thriller about a ghost, a car, and a fifty-year-old secret.",
};

const C = { accent:"#5DB8D4", silver:"#EAECEE", muted:"#6A7A8A", bg:"#080C11", surface:"#0F1822", surface2:"#162030" };
const PX = "clamp(2rem, 8vw, 7rem)";
const PY = "6rem";

const features = [
  { icon:Brain,    title:"Psychological Depth",     body:"A slow-burn unravelling of identity, guilt, and inherited trauma." },
  { icon:Eye,      title:"Unreliable Reality",       body:"What's real and what's haunted blurs with each passing chapter." },
  { icon:Zap,      title:"Relentless Suspense",      body:"The tension never lets up — it only shifts and deepens." },
  { icon:Layers,   title:"Layered Mystery",          body:"Every answer surfaces a darker, older question beneath it." },
  { icon:BookOpen, title:"Compelling Narrative",     body:"Told with restraint, precision, and devastating effect." },
  { icon:Users,    title:"Unforgettable Characters", body:"Ordinary people caught in extraordinary shadows." },
];

export default function BookPage() {
  return (
    <div style={{ background: C.bg }}>
      <CustomCursor />
      <Navbar />

      {/* HERO */}
      <section style={{ position:"relative", minHeight:"80vh", display:"flex", alignItems:"center", paddingLeft:PX, paddingRight:PX, paddingTop:"10rem", paddingBottom:"6rem", overflow:"hidden" }}>
        <div style={{ position:"absolute", inset:0, background:"linear-gradient(180deg,#020408 0%,#080C11 60%,#0F1822 100%)" }} />
        <div style={{ position:"absolute", inset:0, background:"radial-gradient(ellipse 60% 60% at 50% 40%, rgba(22,44,70,0.5) 0%, transparent 70%)" }} />
        <div style={{ maxWidth:"72rem", margin:"0 auto", width:"100%", display:"flex", flexWrap:"wrap", alignItems:"center", gap:"4rem", position:"relative", zIndex:1 }}>

          {/* Cover */}
          <AnimatedReveal>
            <div style={{ position:"relative", flexShrink:0 }}>
              <div style={{ position:"absolute", inset:"-2rem", background:"radial-gradient(ellipse 60% 60% at 50% 50%, rgba(93,184,212,0.1) 0%, transparent 70%)", filter:"blur(20px)" }} />
              <Image
                src="/images/book-cover.webp"
                alt="The Mirror Girl" width={296} height={445} priority
                style={{ display:"block", position:"relative", zIndex:1, width:"clamp(160px,20vw,260px)", height:"auto", boxShadow:"0 60px 100px rgba(0,0,0,0.85), 0 0 0 1px rgba(93,184,212,0.12)" }}
              />
            </div>
          </AnimatedReveal>

          {/* Info */}
          <div style={{ flex:1, minWidth:"260px" }}>
            <AnimatedReveal>
              <p style={{ fontFamily:"'Jost',sans-serif", fontSize:"10px", letterSpacing:"0.35em", textTransform:"uppercase", color:C.accent, marginBottom:"1rem" }}>Psychological Thriller</p>
            </AnimatedReveal>
            <AnimatedReveal delay={0.1}>
              <h1 style={{ fontFamily:"'Cinzel',serif", fontWeight:700, fontSize:"clamp(2.8rem,6vw,5rem)", letterSpacing:"0.04em", textTransform:"uppercase", color:C.silver, lineHeight:1, margin:"0 0 1rem" }}>
                The Mirror<br />Girl
              </h1>
            </AnimatedReveal>
            <AnimatedReveal delay={0.2}>
              <p style={{ fontFamily:"'Jost',sans-serif", fontSize:"10px", letterSpacing:"0.2em", textTransform:"uppercase", color:C.muted, marginBottom:"2rem" }}>By James Pithouse</p>
            </AnimatedReveal>
            <AnimatedReveal delay={0.3}>
              <div style={{ height:"1px", width:"5rem", background:"linear-gradient(to right,rgba(93,184,212,0.6),transparent)", marginBottom:"2rem" }} />
            </AnimatedReveal>
            <AnimatedReveal delay={0.4}>
              <p style={{ fontFamily:"'EB Garamond',serif", fontSize:"1.15rem", color:C.muted, lineHeight:1.85, marginBottom:"2.5rem", maxWidth:"30rem" }}>
                An inheritance from a great-uncle in Maine. A vintage 1977 Plymouth Volare Wagon. And a little girl in white, reflected in the mirror — who was never really there. Or was she?
              </p>
            </AnimatedReveal>
            <AnimatedReveal delay={0.5}>
              <div style={{ display:"flex", flexWrap:"wrap", gap:"1rem" }}>
                <CTA href="https://amazon.com" label="Buy on Amazon" external size="lg" />
                <CTA href="/contact" label="Press Enquiries" variant="outline" size="lg" />
              </div>
            </AnimatedReveal>
          </div>
        </div>
      </section>

      {/* SYNOPSIS */}
      <section style={{ position:"relative", paddingLeft:PX, paddingRight:PX, paddingTop:PY, paddingBottom:PY, background:C.surface, overflow:"hidden" }}>
        <div style={{ position:"absolute", top:0, left:0, right:0, height:"1px", background:"linear-gradient(to right,transparent,rgba(93,184,212,0.18),transparent)" }} />
        <div style={{ maxWidth:"72rem", margin:"0 auto", display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))", gap:"5rem", alignItems:"center" }}>
          <AnimatedReveal>
            <div>
              <p style={{ fontFamily:"'Jost',sans-serif", fontSize:"10px", letterSpacing:"0.35em", textTransform:"uppercase", color:C.accent, marginBottom:"1.5rem" }}>The Story</p>
              <h2 style={{ fontFamily:"'Cinzel',serif", fontSize:"clamp(1.8rem,3.5vw,3rem)", letterSpacing:"0.06em", textTransform:"uppercase", color:C.silver, marginBottom:"2rem", lineHeight:1.2 }}>
                What Begins<br />As a Road Trip
              </h2>
              <div style={{ height:"1px", width:"5rem", background:"linear-gradient(to right,rgba(93,184,212,0.6),transparent)", marginBottom:"2rem" }} />
              {[
                "Thomas and Diane Watts are heading to Cornwall for a holiday. The radio is playing. The sun is shining. Then Thomas glances into the rear-view mirror — and sees a face staring back at him. A child. Seven years old at most. Pale. Unblinking.",
                "She is not in the car. She cannot be. And yet she is always there.",
                "As strange letters begin appearing — anonymous, unsigned, demanding they sell the car — Tom and Di are pulled into a mystery spanning fifty years, two continents, and one unforgivable act buried deep inside the vehicle they inherited.",
                "A confession hidden in the door panel. A murdered woman. A seven-year-old witness. And a little girl in white who refuses to rest until the truth is heard.",
              ].map((p, i) => (
                <p key={i} style={{ fontFamily:"'EB Garamond',serif", fontSize:"1.1rem", color:C.muted, lineHeight:1.85, marginBottom:"1.25rem", fontStyle:i===1?"italic":"normal" }}>{p}</p>
              ))}
            </div>
          </AnimatedReveal>
          <AnimatedReveal delay={0.2}>
            <div style={{ position:"relative" }}>
              <div style={{ position:"absolute", inset:"-2rem", background:"radial-gradient(ellipse 60% 60% at 50% 50%, rgba(93,184,212,0.06) 0%, transparent 70%)", filter:"blur(20px)" }} />
              <Image
                src="/images/book-back.jpg"
                alt="The Mirror Girl back cover" width={311} height={466}
                style={{ display:"block", width:"100%", maxWidth:"22rem", margin:"0 auto", position:"relative", zIndex:1, boxShadow:"0 40px 80px rgba(0,0,0,0.8), 0 0 0 1px rgba(93,184,212,0.1)" }}
              />
            </div>
          </AnimatedReveal>
        </div>
      </section>

      {/* FEATURES */}
      <section style={{ position:"relative", paddingLeft:PX, paddingRight:PX, paddingTop:PY, paddingBottom:PY, background:C.bg }}>
        <div style={{ maxWidth:"72rem", margin:"0 auto" }}>
          <AnimatedReveal style={{ textAlign:"center", marginBottom:"4rem" }}>
            <p style={{ fontFamily:"'Jost',sans-serif", fontSize:"10px", letterSpacing:"0.35em", textTransform:"uppercase", color:C.accent, marginBottom:"1.25rem" }}>Why Readers Love It</p>
            <h2 style={{ fontFamily:"'Cinzel',serif", fontSize:"clamp(1.8rem,3.5vw,3rem)", letterSpacing:"0.06em", textTransform:"uppercase", color:C.silver }}>A Novel That Haunts</h2>
          </AnimatedReveal>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))", gap:"1px", background:"rgba(255,255,255,0.05)" }}>
            {features.map((f, i) => (
              <AnimatedReveal key={i} delay={i * 0.07}>
                <div style={{ background:C.surface, padding:"2.5rem 2rem" }}>
                  <f.icon size={18} style={{ color:"rgba(93,184,212,0.55)", marginBottom:"1.25rem" }} />
                  <h3 style={{ fontFamily:"'Cinzel',serif", fontSize:"0.82rem", letterSpacing:"0.15em", textTransform:"uppercase", color:C.silver, marginBottom:"0.75rem" }}>{f.title}</h3>
                  <p style={{ fontFamily:"'EB Garamond',serif", color:C.muted, fontSize:"1rem", lineHeight:1.8 }}>{f.body}</p>
                </div>
              </AnimatedReveal>
            ))}
          </div>
        </div>
      </section>

      {/* BUY CTA */}
      <section style={{ position:"relative", paddingLeft:PX, paddingRight:PX, paddingTop:"9rem", paddingBottom:"9rem", textAlign:"center", background:C.surface2, overflow:"hidden" }}>
        <div style={{ position:"absolute", top:0, left:0, right:0, height:"1px", background:"linear-gradient(to right,transparent,rgba(93,184,212,0.18),transparent)" }} />
        <div style={{ position:"absolute", inset:0, background:"radial-gradient(ellipse 50% 60% at 50% 50%, rgba(22,44,70,0.35) 0%, transparent 70%)" }} />
        <AnimatedReveal>
          <p style={{ fontFamily:"'EB Garamond',serif", fontStyle:"italic", fontSize:"1.4rem", color:C.muted, marginBottom:"1.5rem", position:"relative", zIndex:1 }}>
            "She was seven. She saw something no child should."
          </p>
          <p style={{ fontFamily:"'Jost',sans-serif", fontSize:"10px", letterSpacing:"0.3em", textTransform:"uppercase", color:"rgba(106,122,138,0.45)", marginBottom:"3.5rem", position:"relative", zIndex:1 }}>
            — Chapter Eleven, The Mirror Girl
          </p>
          <div style={{ position:"relative", zIndex:1 }}>
            <CTA href="https://amazon.com" label="Order Your Copy" external size="lg" />
          </div>
        </AnimatedReveal>
      </section>

      <Footer />
      <SoundToggle />
    </div>
  );
}