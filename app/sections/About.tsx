"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import FadeIn from "../components/FadeIn";

const stats = [
  { num: "500+", label: "DSA Problems Solved" },
  { num: "99.22", label: "JEE Mains Percentile" },
  { num: "3rd", label: "Year @ NIT Surat" },
  { num: "7.75", label: "CGPA (5 Semesters)" },
];

function StatCard({ num, label, delay }: { num: string; label: string; delay: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4, borderColor: "rgba(245,166,35,0.7)" }}
      className="bg-[#12121a] border border-[rgba(245,166,35,0.15)] p-6 relative overflow-hidden group"
    >
      <div className="absolute top-0 left-0 w-0.5 h-full bg-[#f5a623] opacity-80" />
      <div className="font-playfair text-[2.2rem] font-black text-[#f5a623] leading-none">{num}</div>
      <div className="font-mono text-[0.62rem] tracking-[0.1em] uppercase text-[#7a7570] mt-1.5">{label}</div>
    </motion.div>
  );
}

export default function About() {
  return (
    <section id="about" className="relative z-10 py-24 px-8 md:px-16">
      <FadeIn>
        <div className="section-num">01 — About</div>
        <h2 className="section-title mb-12">
          The person behind<br />the <em>terminal</em>
        </h2>
      </FadeIn>

      <div className="grid md:grid-cols-2 gap-16 items-start">
        <div>
          {[
            <>I&apos;m a <strong className="text-[#f5a623] font-semibold">3rd-year CSE student at NIT Surat</strong> with a deep obsession for backend systems — the kind that don&apos;t break when a million requests hit them at once.</>,
            <>My work spans <strong className="text-[#f5a623] font-semibold">distributed microservices</strong>, <strong className="text-[#f5a623] font-semibold">AI-powered pipelines</strong>, and production-grade APIs. I find equal joy in designing a clean Kafka topic topology and solving a hard DP problem at midnight.</>,
            <>Outside of code, I&apos;m drawn to <strong className="text-[#f5a623] font-semibold">history, geopolitics</strong>, and the lyrical depth of Hindi literature. You&apos;ll often find me listening to Lucky Ali while debugging a gnarly concurrency issue.</>,
            <>Currently interning at <strong className="text-[#f5a623] font-semibold">Aryaka Networks</strong> (May–July) and targeting backend engineering roles at product and fintech companies.</>,
          ].map((p, i) => (
            <FadeIn key={i} delay={0.1 + i * 0.1}>
              <p className="text-[1.05rem] text-[rgba(240,237,232,0.7)] leading-[1.85] font-light mb-4">{p}</p>
            </FadeIn>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4">
          {stats.map((s, i) => (
            <StatCard key={s.label} {...s} delay={0.15 + i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
}
