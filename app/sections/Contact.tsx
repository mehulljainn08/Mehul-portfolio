"use client";
import { motion } from "framer-motion";
import FadeIn from "../components/FadeIn";

const links = [
  { href: "mailto:mehul.jain0805@gmail.com", label: "✉ Email Me", primary: true },
  { href: "https://www.linkedin.com/in/mehul-jain-/", label: "LinkedIn ↗", primary: false },
  { href: "https://github.com/mehulljainn08", label: "GitHub ↗", primary: false },
];

export default function Contact() {
  return (
    <section id="contact" className="bg-[#0f0f16] relative z-10 py-28 px-8 md:px-16">
      {/* Glowing line top */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-px glow-line opacity-60" />

      <div className="max-w-2xl mx-auto text-center">
        <FadeIn>
          <div className="font-mono text-[0.68rem] tracking-[0.2em] uppercase text-[#f5a623] mb-3">
            Let&apos;s connect
          </div>
          <h2
            className="font-playfair font-black text-[#f0ede8] leading-tight tracking-tight mb-5"
            style={{ fontSize: "clamp(2.5rem,5vw,3.5rem)" }}
          >
            Open to great<br /><em className="italic text-[#f5a623]">opportunities</em>
          </h2>
          <p className="text-[1.02rem] text-[rgba(240,237,232,0.6)] leading-relaxed mb-10 font-light">
            Whether it&apos;s a backend role, a system design conversation, or just a good engineering discussion — my inbox is always open.
          </p>
        </FadeIn>

        <FadeIn delay={0.15}>
          <div className="flex flex-wrap justify-center gap-4">
            {links.map(l => (
              <motion.a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noreferrer"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.97 }}
                className={
                  l.primary
                    ? "btn-primary"
                    : "btn-ghost"
                }
              >
                {l.label}
              </motion.a>
            ))}
          </div>
        </FadeIn>

        {/* Divider */}
        <FadeIn delay={0.25}>
          <div className="mt-16 pt-8 border-t border-[rgba(245,166,35,0.1)]">
            <p className="font-mono text-[0.6rem] tracking-[0.15em] text-[#7a7570] uppercase">
              mehul.jain0805@gmail.com · +91-8949747407
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
