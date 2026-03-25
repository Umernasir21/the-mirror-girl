"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import SoundToggle from "@/components/SoundToggle";
import { AnimatedReveal } from "../AnimatedReveal";
import { Mail, BookOpen, Mic } from "lucide-react";

const C = { accent:"#5DB8D4", silver:"#EAECEE", muted:"#6A7A8A", bg:"#080C11", surface:"#0F1822", surface2:"#162030" };
const PX = "clamp(2rem, 8vw, 7rem)";
const PY = "6rem";

const inp: React.CSSProperties = {
  width:"100%", background:"transparent",
  border:"1px solid rgba(255,255,255,0.1)",
  color:C.silver, fontFamily:"'Jost',sans-serif",
  fontSize:"0.875rem", letterSpacing:"0.05em",
  padding:"0.9rem 1.1rem", outline:"none",
  transition:"border-color 0.4s",
};

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name:"", email:"", subject:"", message:"" });

  const onChange = (e: React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement|HTMLSelectElement>) =>
    setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1800));
    setLoading(false);
    setSent(true);
  };

  return (
    <div style={{ background: C.bg }}>
      <CustomCursor />
      <Navbar />

      {/* HEADER */}
      <section style={{ position:"relative", minHeight:"45vh", display:"flex", alignItems:"flex-end", paddingLeft:PX, paddingRight:PX, paddingTop:"10rem", paddingBottom:"5rem", overflow:"hidden" }}>
        <div style={{ position:"absolute", inset:0, background:"linear-gradient(180deg,#020408 0%,#080C11 50%,#0F1822 100%)" }} />
        <div style={{ position:"absolute", inset:0, background:"radial-gradient(ellipse 60% 60% at 80% 50%, rgba(22,44,70,0.4) 0%, transparent 70%)" }} />
        <div style={{ position:"relative", zIndex:1 }}>
          <AnimatedReveal>
            <p style={{ fontFamily:"'Jost',sans-serif", fontSize:"10px", letterSpacing:"0.35em", textTransform:"uppercase", color:C.accent, marginBottom:"1rem" }}>Reach Out</p>
          </AnimatedReveal>
          <AnimatedReveal delay={0.1}>
            <h1 style={{ fontFamily:"'Cinzel',serif", fontWeight:700, fontSize:"clamp(3.5rem,9vw,7rem)", letterSpacing:"0.04em", textTransform:"uppercase", color:C.silver, lineHeight:1, margin:0 }}>Contact</h1>
          </AnimatedReveal>
          <AnimatedReveal delay={0.2}>
            <div style={{ height:"1px", width:"6rem", background:"linear-gradient(to right,rgba(93,184,212,0.6),transparent)", marginTop:"2rem" }} />
          </AnimatedReveal>
        </div>
      </section>

      {/* INQUIRY TYPES */}
      <section style={{ position:"relative", paddingLeft:PX, paddingRight:PX, paddingTop:PY, paddingBottom:PY, background:C.surface, overflow:"hidden" }}>
        <div style={{ position:"absolute", top:0, left:0, right:0, height:"1px", background:"linear-gradient(to right,transparent,rgba(93,184,212,0.18),transparent)" }} />
        <div style={{ maxWidth:"72rem", margin:"0 auto", display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))", gap:"1px", background:"rgba(255,255,255,0.05)" }}>
          {[
            { Icon:Mail,     title:"General Enquiries", body:"Questions about the book, the story, or the author. James reads every message personally." },
            { Icon:Mic,      title:"Media & Press",     body:"Interviews, features, podcast appearances, and editorial requests from journalists." },
            { Icon:BookOpen, title:"Publishing & Rights",body:"Translation rights, adaptation enquiries, and partnership opportunities." },
          ].map(({ Icon, title, body }, i) => (
            <AnimatedReveal key={i} delay={i * 0.1}>
              <div style={{ background:C.surface, padding:"2.5rem 2rem" }}>
                <Icon size={18} style={{ color:"rgba(93,184,212,0.5)", marginBottom:"1.25rem" }} />
                <h3 style={{ fontFamily:"'Cinzel',serif", fontSize:"0.82rem", letterSpacing:"0.15em", textTransform:"uppercase", color:C.silver, marginBottom:"0.75rem" }}>{title}</h3>
                <p style={{ fontFamily:"'EB Garamond',serif", fontSize:"1rem", color:C.muted, lineHeight:1.8 }}>{body}</p>
              </div>
            </AnimatedReveal>
          ))}
        </div>
      </section>

      {/* FORM */}
      <section style={{ position:"relative", paddingLeft:PX, paddingRight:PX, paddingTop:"7rem", paddingBottom:"7rem", background:C.bg, overflow:"hidden" }}>
        <div style={{ position:"absolute", inset:0, background:"radial-gradient(ellipse 50% 60% at 50% 50%, rgba(22,44,70,0.22) 0%, transparent 70%)" }} />
        <div style={{ maxWidth:"38rem", margin:"0 auto", position:"relative", zIndex:1 }}>
          <AnimatedReveal style={{ textAlign:"center", marginBottom:"3rem" }}>
            <p style={{ fontFamily:"'Jost',sans-serif", fontSize:"10px", letterSpacing:"0.35em", textTransform:"uppercase", color:C.accent, marginBottom:"1rem" }}>Send a Message</p>
            <h2 style={{ fontFamily:"'Cinzel',serif", fontSize:"clamp(2rem,4vw,2.8rem)", letterSpacing:"0.06em", textTransform:"uppercase", color:C.silver, marginBottom:"0.75rem" }}>Get in Touch</h2>
            <p style={{ fontFamily:"'EB Garamond',serif", fontStyle:"italic", color:C.muted, fontSize:"1.1rem" }}>Every message is read. Most are answered within a few days.</p>
          </AnimatedReveal>

          {sent ? (
            <AnimatedReveal>
              <div style={{ textAlign:"center", padding:"4rem 2rem", border:"1px solid rgba(93,184,212,0.2)", background:"rgba(15,24,34,0.5)" }}>
                <motion.div initial={{ scale:0 }} animate={{ scale:1 }} transition={{ type:"spring", stiffness:200, damping:15 }}
                  style={{ width:"3.5rem", height:"3.5rem", border:"1px solid rgba(93,184,212,0.4)", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 1.5rem" }}>
                  <div style={{ width:"8px", height:"8px", background:C.accent, borderRadius:"50%" }} />
                </motion.div>
                <h3 style={{ fontFamily:"'Cinzel',serif", fontSize:"1.3rem", letterSpacing:"0.2em", textTransform:"uppercase", color:C.silver, marginBottom:"0.75rem" }}>Message Sent</h3>
                <p style={{ fontFamily:"'EB Garamond',serif", fontStyle:"italic", color:C.muted, fontSize:"1.05rem" }}>Thank you for reaching out. James will be in touch soon.</p>
              </div>
            </AnimatedReveal>
          ) : (
            <AnimatedReveal delay={0.1}>
              <form onSubmit={onSubmit} style={{ display:"flex", flexDirection:"column", gap:"1.1rem" }}>

                {/* Name + Email row */}
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"1.1rem" }}>
                  {[
                    { name:"name",  label:"Your Name",      placeholder:"Full name",           type:"text"  },
                    { name:"email", label:"Email Address",   placeholder:"you@example.com",     type:"email" },
                  ].map(f => (
                    <div key={f.name} style={{ display:"flex", flexDirection:"column", gap:"0.45rem" }}>
                      <label style={{ fontFamily:"'Jost',sans-serif", fontSize:"10px", letterSpacing:"0.25em", textTransform:"uppercase", color:C.muted }}>{f.label}</label>
                      <input name={f.name} type={f.type} value={form[f.name as keyof typeof form]} onChange={onChange} required placeholder={f.placeholder} style={inp} />
                    </div>
                  ))}
                </div>

                {/* Subject */}
                <div style={{ display:"flex", flexDirection:"column", gap:"0.45rem" }}>
                  <label style={{ fontFamily:"'Jost',sans-serif", fontSize:"10px", letterSpacing:"0.25em", textTransform:"uppercase", color:C.muted }}>Subject</label>
                  <select name="subject" value={form.subject} onChange={onChange} required style={{ ...inp, appearance:"none" }}>
                    <option value="" disabled>Select enquiry type…</option>
                    <option value="general">General Enquiry</option>
                    <option value="media">Media & Press</option>
                    <option value="publishing">Publishing & Rights</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                {/* Message */}
                <div style={{ display:"flex", flexDirection:"column", gap:"0.45rem" }}>
                  <label style={{ fontFamily:"'Jost',sans-serif", fontSize:"10px", letterSpacing:"0.25em", textTransform:"uppercase", color:C.muted }}>Message</label>
                  <textarea name="message" value={form.message} onChange={onChange} required rows={6} placeholder="Write your message here…" style={{ ...inp, resize:"none" }} />
                </div>

                {/* Submit */}
                <motion.button type="submit" disabled={loading}
                  whileHover={{ scale:1.005 }} whileTap={{ scale:0.997 }}
                  className="btn-shimmer"
                  style={{ position:"relative", overflow:"hidden", marginTop:"0.5rem", width:"100%", fontFamily:"'Jost',sans-serif", fontSize:"11px", letterSpacing:"0.3em", textTransform:"uppercase", color:"#080C11", background:"#5DB8D4", border:"none", padding:"1.1rem", cursor:"none", opacity:loading?0.7:1, transition:"box-shadow 0.4s" }}
                >
                  {loading ? "Sending…" : "Send Message"}
                </motion.button>

                <p style={{ fontFamily:"'Jost',sans-serif", fontSize:"10px", letterSpacing:"0.1em", color:"rgba(106,122,138,0.4)", textAlign:"center" }}>
                  Your details are never shared. No mailing lists. No spam.
                </p>
              </form>
            </AnimatedReveal>
          )}
        </div>
      </section>

      {/* BOTTOM QUOTE */}
      <section style={{ position:"relative", paddingLeft:PX, paddingRight:PX, paddingTop:"8rem", paddingBottom:"8rem", textAlign:"center", background:C.surface, overflow:"hidden" }}>
        <div style={{ position:"absolute", top:0, left:0, right:0, height:"1px", background:"linear-gradient(to right,transparent,rgba(93,184,212,0.15),transparent)" }} />
        <AnimatedReveal>
          <p style={{ fontFamily:"'EB Garamond',serif", fontStyle:"italic", fontSize:"clamp(1.1rem,2.5vw,1.6rem)", color:C.muted, maxWidth:"40rem", margin:"0 auto 1.5rem", lineHeight:1.75 }}>
            "Some reflections should never be seen — but every story deserves to be heard."
          </p>
          <p style={{ fontFamily:"'Jost',sans-serif", fontSize:"10px", letterSpacing:"0.3em", textTransform:"uppercase", color:"rgba(106,122,138,0.4)" }}>— James Pithouse</p>
        </AnimatedReveal>
      </section>

      <Footer />
      <SoundToggle />
    </div>
  );
}