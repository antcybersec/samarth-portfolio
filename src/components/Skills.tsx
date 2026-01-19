"use client";

import { motion } from "framer-motion";
import { Lock, ShieldCheck, Cpu, Terminal } from "lucide-react";

const skillGrid = [
  {
    title: "Privacy-first research",
    description: "My research does not compromise data integrity. I use sandboxed environments and isolated tenant logic for all security testing.",
    icon: Lock,
  },
  {
    title: "Least-privilege execution",
    description: "Architecting security workflows that only use the exact endpoints and secrets required, reducing accidental cross-task data exposure.",
    icon: ShieldCheck,
  },
  {
    title: "Isolated environments",
    description: "Every security test runs in fresh, disposable containers with strict resource usage controls and forensic-grade log capture.",
    icon: Cpu,
  },
  {
    title: "Audit-grade reporting",
    description: "Producing actionable proof-of-concepts and evidence-backed remediation paths that hold up under strict enterprise security audits.",
    icon: Terminal,
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-black border-t border-white/5 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillGrid.map((skill, index) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="pd-card p-12 hover:border-white/10 group"
            >
              <div className="flex items-center gap-5 mb-8">
                <div className="pd-icon-box !bg-transparent !border-white/5 !w-8 !h-8 group-hover:scale-110 transition-transform">
                  <skill.icon size={16} className="text-zinc-400 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-2xl font-bold tracking-tight text-white">{skill.title}</h3>
              </div>
              <p className="text-zinc-500 text-[17px] leading-relaxed font-medium">
                {skill.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
