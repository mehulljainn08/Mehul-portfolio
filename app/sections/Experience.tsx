"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import FadeIn from "../components/FadeIn";

const experiences = [
  {
    period: "Jul 2025 — Present",
    company: "Nexus, NIT Surat",
    role: "Technical Lead & Backend Lead",
    bullets: [
      <>Led backend for the <strong className="text-[#f0ede8]">Student Resources Hub</strong>, serving structured data to <span className="text-[#f5a623] font-semibold">800+ active users</span>.</>,
      <>Implemented <strong className="text-[#f0ede8]">Redis caching</strong> strategies reducing average API latency by <span className="text-[#f5a623] font-semibold">120ms</span> on high-traffic endpoints.</>,
      <>Automated CI/CD pipelines via <strong className="text-[#f0ede8]">GitHub Actions</strong>, cutting deployment time by <span className="text-[#f5a623] font-semibold">20%</span> with zero-downtime updates.</>,
      <>Collaborated with stakeholders to translate requirements into scalable, maintainable architecture.</>,
    ],
  },
  {
    period: "May 2025 — Jul 2025",
    company: "Aryaka Networks",
    role: "Software Engineering Intern",
    bullets: [
      <>Upcoming internship at a leading <strong className="text-[#f0ede8]">SD-WAN / SASE</strong> company managing global network infrastructure.</>,
      <>Will work on <strong className="text-[#f0ede8]">Node.js</strong> production codebases, focusing on performance, reliability, and scalable APIs.</>,
      <>Building on expertise in caching layers, cloud-native deployments, and distributed systems.</>,
    ],
  },
];

function ExpCard({ exp, delay }: { exp: typeof experiences[0]; delay: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ boxShadow: "0 0 40px rgba(245,166,35,0.08)" }}
      className="bg-[#12121a] border border-[rgba(245,166,35,0.15)] p-8 grid md:grid-cols-[200px_1fr] gap-8 relative overflow-hidden group"
    >
      {/* Top accent line */}
      <div className="absolute top-0 left-0 w-0 h-0.5 bg-gradient-to-r from-[#f5a623] to-transparent group-hover:w-full transition-all duration-500" />

      <div className="md:border-r md:border-[rgba(245,166,35,0.12)] md:pr-8">
        <div className="font-mono text-[0.65rem] tracking-[0.1em] text-[#f5a623] mb-2">{exp.period}</div>
        <div className="font-playfair text-[1.15rem] font-bold text-[#f0ede8] mb-1 leading-tight">{exp.company}</div>
        <div className="font-mono text-[0.65rem] tracking-[0.08em] text-[#7a7570] uppercase">{exp.role}</div>
      </div>

      <ul className="space-y-2">
        {exp.bullets.map((b, i) => (
          <li key={i} className="flex gap-3 text-[0.92rem] text-[rgba(240,237,232,0.65)] leading-relaxed">
            <span className="text-[#f5a623] text-[0.65rem] mt-1.5 flex-shrink-0">▸</span>
            <span>{b}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="bg-[#0f0f16] relative z-10 py-24 px-8 md:px-16">
      <FadeIn>
        <div className="section-num">02 — Experience</div>
        <h2 className="section-title mb-12">
          Where I&apos;ve built<br /><em>real things</em>
        </h2>
      </FadeIn>
      <div className="space-y-4">
        {experiences.map((exp, i) => (
          <ExpCard key={exp.company} exp={exp} delay={0.1 + i * 0.15} />
        ))}
      </div>
    </section>
  );
}
