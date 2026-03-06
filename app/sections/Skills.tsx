"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import FadeIn from "../components/FadeIn";

const skillGroups = [
  {
    title: "Languages",
    skills: [
      { name: "Java", level: 0.95 },
      { name: "C++", level: 0.72 },
      { name: "JavaScript", level: 0.68 },
      { name: "Go", level: 0.55 },
      { name: "Python", level: 0.60 },
    ],
  },
  {
    title: "Backend & Infra",
    skills: [
      { name: "Spring Boot", level: 0.92 },
      { name: "Kafka", level: 0.82 },
      { name: "gRPC", level: 0.78 },
      { name: "Redis", level: 0.84 },
      { name: "Microservices", level: 0.87 },
    ],
  },
  {
    title: "DevOps & Databases",
    skills: [
      { name: "Docker", level: 0.84 },
      { name: "CI/CD", level: 0.78 },
      { name: "Kubernetes", level: 0.60 },
      { name: "PostgreSQL", level: 0.80 },
      { name: "MongoDB", level: 0.82 },
    ],
  },
];

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="flex items-center justify-between py-2 border-b border-[rgba(245,166,35,0.05)]">
      <span className="font-mono text-[0.72rem] text-[rgba(240,237,232,0.72)]">{name}</span>
      <div className="w-20 h-0.5 bg-[rgba(255,255,255,0.06)] rounded-full overflow-hidden">
        <motion.div
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: level } : {}}
          transition={{ delay, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: "left" }}
          className="h-full bg-[#f5a623] rounded-full"
        />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="bg-[#0f0f16] relative z-10 py-24 px-8 md:px-16">
      <FadeIn>
        <div className="section-num">04 — Skills</div>
        <h2 className="section-title mb-12">
          Tools of the<br /><em>trade</em>
        </h2>
      </FadeIn>

      <div className="grid md:grid-cols-3 gap-10">
        {skillGroups.map((group, gi) => (
          <FadeIn key={group.title} delay={0.1 + gi * 0.1}>
            <div>
              <div className="font-mono text-[0.65rem] tracking-[0.2em] uppercase text-[#f5a623] mb-4 pb-3 border-b border-[rgba(245,166,35,0.15)]">
                {group.title}
              </div>
              {group.skills.map((s, si) => (
                <SkillBar key={s.name} name={s.name} level={s.level} delay={0.2 + gi * 0.1 + si * 0.08} />
              ))}
            </div>
          </FadeIn>
        ))}
      </div>

      {/* Tech cloud */}
      <FadeIn delay={0.3}>
        <div className="mt-16 pt-10 border-t border-[rgba(245,166,35,0.1)]">
          <div className="font-mono text-[0.62rem] tracking-[0.2em] uppercase text-[#7a7570] mb-5 text-center">
            Also familiar with
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {["Git", "GitHub Actions", "Jenkins", "Linux CLI", "Postman", "IntelliJ", "Maven", "LangChain4j", "JWT", "REST APIs", "gRPC", "Protobuf"].map((t, i) => (
              <motion.span
                key={t}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                className="tag"
              >
                {t}
              </motion.span>
            ))}
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
