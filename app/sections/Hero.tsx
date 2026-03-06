"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const phrases = [
  "Scalable Systems & Distributed Architectures",
  "Spring Boot · Kafka · gRPC · Redis",
  "AI Agents & Intelligent Pipelines",
  "Backend Engineering at Scale",
];

function TypedText() {
  const [idx, setIdx] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [charIdx, setCharIdx] = useState(0);

  useEffect(() => {
    const phrase = phrases[idx];
    const timeout = setTimeout(() => {
      if (!deleting) {
        setText(phrase.substring(0, charIdx + 1));
        setCharIdx(c => c + 1);
        if (charIdx + 1 === phrase.length) {
          setTimeout(() => setDeleting(true), 2000);
        }
      } else {
        setText(phrase.substring(0, charIdx - 1));
        setCharIdx(c => c - 1);
        if (charIdx - 1 === 0) {
          setDeleting(false);
          setIdx(i => (i + 1) % phrases.length);
        }
      }
    }, deleting ? 35 : 55);
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, idx]);

  return (
    <span className="font-mono text-[0.8rem] tracking-[0.08em] text-[#7a7570]">
      {text}
      <span className="inline-block w-0.5 h-[1em] bg-[#f5a623] ml-0.5 animate-blink align-middle" />
    </span>
  );
}

const termLines = [
  { prompt: true, cmd: "cat profile.json" },
  { key: "name", val: '"Mehul Jain"', type: "str" },
  { key: "role", val: '"Backend Engineer"', type: "str" },
  { key: "location", val: '"Surat / Jaipur, IN"', type: "str" },
  { key: "stack", val: '["Java","Spring Boot","Kafka","gRPC","Redis"]', type: "arr" },
  { key: "dsa_solved", val: "500", type: "num" },
  { key: "jee_percentile", val: "99.22", type: "num" },
  { key: "status", val: '"open_to_opportunities"', type: "green" },
];

export default function Hero() {
  return (
    <section id="hero" className="min-h-screen grid md:grid-cols-2 items-center px-8 md:px-16 gap-16 pt-24 pb-12 relative z-10">
      {/* Left */}
      <div>
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex items-center gap-3 mb-6"
        >
          <div className="w-8 h-px bg-[#f5a623]" />
          <span className="font-mono text-[0.68rem] tracking-[0.2em] uppercase text-[#f5a623]">
            Backend Engineer · NIT Surat
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="font-playfair font-black leading-[1.02] tracking-tight mb-3"
          style={{ fontSize: "clamp(3.5rem,7vw,5.5rem)" }}
        >
          Mehul<br />
          <em className="italic text-[#f5a623]">Jain</em>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ delay: 0.45 }}
          className="mb-6"
        >
          <TypedText />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="text-[1.05rem] text-[rgba(240,237,232,0.68)] leading-[1.85] font-light mb-8 max-w-md"
        >
          I build systems that scale — from microservices and AI agents to
          distributed pipelines. Focused on high-throughput backends, observability,
          and the craft of engineering.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="flex flex-wrap gap-4"
        >
          <a
            href="https://github.com/mehulljainn08"
            target="_blank"
            rel="noreferrer"
            className="btn-primary"
          >
            View Projects
          </a>
          <a href="mailto:mehul.jain0805@gmail.com" className="btn-ghost">
            Get in Touch
          </a>
        </motion.div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="flex gap-6 mt-8"
        >
          {[
            { href: "https://github.com/mehulljainn08", label: "GitHub" },
            { href: "https://www.linkedin.com/in/mehul-jain-/", label: "LinkedIn" },
            { href: "mailto:mehul.jain0805@gmail.com", label: "Email" },
          ].map(l => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-[0.62rem] tracking-[0.15em] uppercase text-[#7a7570] hover:text-[#f5a623] transition-colors"
            >
              {l.label}
            </a>
          ))}
        </motion.div>
      </div>

      {/* Right – Terminal */}
      <motion.div
        initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="hidden md:block animate-float"
      >
        <div className="bg-[#12121a] border border-[rgba(245,166,35,0.15)] rounded-md overflow-hidden shadow-[0_0_60px_rgba(245,166,35,0.06),0_24px_64px_rgba(0,0,0,0.5)]">
          {/* Terminal bar */}
          <div className="bg-[#1a1a24] px-5 py-3 flex items-center gap-2 border-b border-[rgba(245,166,35,0.1)]">
            <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
            <span className="font-mono text-[0.62rem] text-[#7a7570] ml-2 tracking-wide">mehul@svnit ~ profile.json</span>
          </div>
          {/* Terminal body */}
          <div className="p-6 font-mono text-[0.76rem] leading-[2] space-y-0">
            <div><span className="text-[#3ae8b0]">$ </span><span className="text-[#f0ede8]">cat profile.json</span></div>
            <div className="text-[#7a7570]">{"{"}</div>
            {[
              { k: "name", v: '"Mehul Jain"', c: "text-[#a8d8a8]" },
              { k: "role", v: '"Backend Engineer"', c: "text-[#a8d8a8]" },
              { k: "location", v: '"Surat / Jaipur, IN"', c: "text-[#a8d8a8]" },
              { k: "stack", v: '["Java","Spring Boot","Kafka","gRPC"]', c: "text-[rgba(240,237,232,0.75)]" },
              { k: "dsa_solved", v: "500", c: "text-[rgba(240,237,232,0.75)]" },
              { k: "jee_percentile", v: "99.22", c: "text-[rgba(240,237,232,0.75)]" },
              { k: "status", v: '"open_to_opportunities"', c: "text-[#3ae8b0]" },
            ].map(({ k, v, c }) => (
              <div key={k}>
                &nbsp;&nbsp;<span className="text-[#f5a623]">&quot;{k}&quot;</span>
                <span className="text-[#7a7570]">: </span>
                <span className={c}>{v}</span>
                <span className="text-[#7a7570]">,</span>
              </div>
            ))}
            <div className="text-[#7a7570]">{"}"}</div>
            <div><span className="text-[#3ae8b0]">$ </span><span className="inline-block w-0.5 h-[1em] bg-[#f5a623] animate-blink align-middle" /></div>
          </div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-mono text-[0.58rem] tracking-[0.2em] uppercase text-[#7a7570]">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-8 bg-gradient-to-b from-[#f5a623] to-transparent"
        />
      </motion.div>
    </section>
  );
}
