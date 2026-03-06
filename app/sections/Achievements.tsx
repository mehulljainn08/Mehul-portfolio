"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import FadeIn from "../components/FadeIn";

const achievements = [
  {
    icon: "🏆",
    title: "99.22 Percentile — JEE Mains 2023",
    desc: "Ranked in the top 1% nationally out of over 1.1 million candidates, demonstrating exceptional aptitude in Mathematics, Physics, and Chemistry.",
  },
  {
    icon: "🧩",
    title: "500+ DSA Problems Solved",
    desc: "Consistent problem-solving across LeetCode and GeeksForGeeks, covering DP, graphs, backtracking, heaps and more — all in Java.",
  },
  {
    icon: "🎓",
    title: "Technical Lead — Nexus, NIT Surat",
    desc: "Led backend engineering for the department platform serving 800+ users, driving performance, reliability and CI/CD improvements.",
  },
  {
    icon: "⚡",
    title: "Backend Lead at 3rd Year",
    desc: "Architecting production systems with Kafka, gRPC, Redis and microservices while still in undergrad — bridging academic learning with real engineering.",
  },
];

export default function Achievements() {
  return (
    <section id="achievements" className="relative z-10 py-24 px-8 md:px-16">
      <FadeIn>
        <div className="section-num">05 — Achievements</div>
        <h2 className="section-title mb-12">
          Moments that<br /><em>mattered</em>
        </h2>
      </FadeIn>

      <div className="grid md:grid-cols-2 gap-4">
        {achievements.map((a, i) => (
          <FadeIn key={a.title} delay={0.1 + i * 0.1}>
            <motion.div
              whileHover={{ x: 6, borderColor: "rgba(245,166,35,0.5)" }}
              className="bg-[#12121a] border border-[rgba(245,166,35,0.15)] p-7 flex gap-5 items-start transition-colors duration-300"
            >
              <div className="text-3xl leading-none flex-shrink-0">{a.icon}</div>
              <div>
                <div className="font-playfair text-[1rem] font-bold text-[#f0ede8] mb-2">{a.title}</div>
                <div className="text-[0.88rem] text-[rgba(240,237,232,0.6)] leading-relaxed">{a.desc}</div>
              </div>
            </motion.div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
