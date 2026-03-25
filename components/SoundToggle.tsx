"use client";

import { useState, useRef } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { motion } from "framer-motion";

export default function SoundToggle() {
  const [playing, setPlaying] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const oscsRef = useRef<OscillatorNode[]>([]);

  const start = () => {
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    ctxRef.current = ctx;
    const master = ctx.createGain();
    master.gain.setValueAtTime(0, ctx.currentTime);
    master.gain.linearRampToValueAtTime(0.07, ctx.currentTime + 3);
    master.connect(ctx.destination);
    gainRef.current = master;

    [55, 82.5, 110, 137].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const g   = ctx.createGain();
      const lfo = ctx.createOscillator();
      const lg  = ctx.createGain();
      osc.type = "sine"; osc.frequency.value = freq;
      lfo.type = "sine"; lfo.frequency.value = 0.04 + i * 0.015;
      lg.gain.value = 1.5;
      lfo.connect(lg); lg.connect(osc.frequency);
      g.gain.value = i === 0 ? 0.035 : 0.012;
      osc.connect(g); g.connect(master);
      osc.start(); lfo.start();
      oscsRef.current.push(osc, lfo);
    });

    const buf  = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * 0.01;
    const noise  = ctx.createBufferSource();
    const filter = ctx.createBiquadFilter();
    noise.buffer = buf; noise.loop = true;
    filter.type = "lowpass"; filter.frequency.value = 280;
    noise.connect(filter); filter.connect(master);
    noise.start();
  };

  const stop = () => {
    const ctx = ctxRef.current, master = gainRef.current;
    if (!ctx || !master) return;
    master.gain.linearRampToValueAtTime(0, ctx.currentTime + 2);
    setTimeout(() => {
      oscsRef.current.forEach(o => { try { o.stop(); } catch {} });
      oscsRef.current = [];
      ctx.close();
      ctxRef.current = null;
    }, 2200);
  };

  const toggle = () => { playing ? stop() : start(); setPlaying(p => !p); };

  return (
    <motion.button
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 3, duration: 1 }}
      onClick={toggle}
      aria-label="Toggle ambient sound"
      style={{
        position: "fixed",
        bottom: "1.5rem",
        right: "1.5rem",
        zIndex: 50,
        display: "flex",
        alignItems: "center",
        gap: "0.5rem",
        fontFamily: "'Jost', sans-serif",
        fontSize: "10px",
        letterSpacing: "0.18em",
        textTransform: "uppercase",
        paddingTop: "0.5rem",
        paddingBottom: "0.5rem",
        paddingLeft: "1rem",
        paddingRight: "1rem",
        background: playing ? "rgba(93,184,212,0.08)" : "rgba(8,12,17,0.85)",
        border: playing
          ? "1px solid rgba(93,184,212,0.5)"
          : "1px solid rgba(255,255,255,0.1)",
        color: playing ? "#5DB8D4" : "#6A7A8A",
        backdropFilter: "blur(10px)",
        cursor: "none",
        transition: "all 0.4s",
        boxShadow: playing ? "0 0 14px rgba(93,184,212,0.18)" : "none",
      }}
    >
      {playing ? <Volume2 size={11} /> : <VolumeX size={11} />}
      Ambience {playing ? "On" : "Off"}
    </motion.button>
  );
}