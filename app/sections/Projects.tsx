"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import FadeIn from "../components/FadeIn";

const projects = [
  {
    num: "01",
    name: "JobPulse — AI Job Aggregator",
    desc: "An autonomous AI agent that parses unstructured job data using Google Gemini, reducing manual processing by 70%. Features fault-tolerant ingestion with exponential backoff and a thread-safe batch notification system using CopyOnWriteArrayList.",
    stack: ["Spring Boot", "LangChain4j", "Gemini AI", "PostgreSQL", "Docker"],
    link: "https://github.com/mehulljainn08",
    type: "GitHub",
  },
  {
    num: "02",
    name: "Healthcare Microservices Architecture",
    desc: "A distributed ecosystem with gRPC inter-service communication — Protobuf cuts payload ~40% vs JSON. Unified API Gateway with custom JWT filters, event-driven flows via Kafka, full containerization.",
    stack: ["Spring Boot", "Kafka", "gRPC", "JWT", "Docker"],
    link: "https://github.com/mehulljainn08",
    type: "GitHub",
  },
  {
    num: "03",
    name: "Production-Grade URL Shortener",
    desc: "Full-stack application handling 10K+ monthly requests, optimised with Redis caching. Modular REST APIs, full auth, automated deployment on Render & Netlify.",
    stack: ["Spring Boot", "React", "Redis", "MongoDB", "JWT"],
    link: "#",
    type: "Live Demo",
  },
];

function ProjectCard({ project, delay }: { project: typeof projects[0]; delay: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8, borderColor: "rgba(245,166,35,0.5)" }}
      className="bg-[#12121a] border border-[rgba(245,166,35,0.15)] p-7 flex flex-col relative overflow-hidden group cursor-pointer transition-colors duration-300"
    >
      {/* Glow background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[rgba(245,166,35,0.04)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

      <div className="font-mono text-[0.6rem] tracking-[0.15em] text-[#7a7570] mb-4 relative z-10">
        Project · {project.num}
      </div>

      <h3 className="font-playfair text-[1.2rem] font-bold text-[#f0ede8] mb-3 leading-snug relative z-10">
        {project.name}
      </h3>

      <p className="text-[0.88rem] text-[rgba(240,237,232,0.6)] leading-relaxed flex-1 mb-5 relative z-10">
        {project.desc}
      </p>

      <div className="flex flex-wrap gap-1.5 mb-5 relative z-10">
        {project.stack.map(t => <span key={t} className="tag">{t}</span>)}
      </div>

      <motion.a
        href={project.link}
        target="_blank"
        rel="noreferrer"
        className="font-mono text-[0.65rem] tracking-[0.1em] uppercase text-[#7a7570] hover:text-[#f5a623] transition-colors flex items-center gap-1.5 relative z-10 w-fit"
        whileHover={{ x: 3 }}
      >
        {project.type}
        <motion.span
          initial={{ x: 0, y: 0 }}
          whileHover={{ x: 3, y: -3 }}
          className="inline-block"
        >
          ↗
        </motion.span>
      </motion.a>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative z-10 py-24 px-8 md:px-16">
      <FadeIn>
        <div className="section-num">03 — Projects</div>
        <h2 className="section-title mb-12">
          Systems I&apos;ve<br /><em>architected</em>
        </h2>
      </FadeIn>
      <div className="grid md:grid-cols-3 gap-5">
        {projects.map((p, i) => (
          <ProjectCard key={p.num} project={p} delay={0.05 + i * 0.12} />
        ))}
      </div>
    </section>
  );
}
