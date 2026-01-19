"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "20+", label: "Open Source Tools" },
  { value: "12k+", label: "Commits & Contribs" },
  { value: "117k+", label: "Lines of Code" },
  { value: "100k+", label: "Security Analysts Impacted" },
];

export default function GitHubImpact() {
  return (
    <section className="py-32 bg-[#09090b] relative overflow-hidden">
      {/* PD Style Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10 flex flex-col items-center text-center">
        <h2 className="text-xl md:text-2xl font-bold text-white mb-12 max-w-2xl tracking-tight leading-snug">
          From Research to Engineering: <br />
          <span className="text-zinc-500">open-source velocity, research-grade precision</span>
        </h2>
        
        <p className="text-zinc-500 text-lg max-w-3xl mb-24 leading-relaxed">
          The cybersecurity community delivers attacker-realistic coverage at open-source speed. I turn that momentum into governed AI security workflows, so results are consistent, repeatable, and auditable from design through production.
        </p>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-24 w-full mb-32">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center gap-4"
            >
              <span className="text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tighter">
                {stat.value}
              </span>
              <span className="text-xs md:text-sm font-black text-zinc-500 uppercase tracking-[0.2em] border-t border-zinc-800 pt-4 w-full">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>

        <button className="px-8 py-3 rounded-full border border-zinc-800 text-white font-bold text-sm hover:bg-zinc-900 transition-all flex items-center gap-2">
          Learn more on GitHub 
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.02-1.04-.032-2.037-3.363.731-4.072-1.622-4.072-1.622-.55-1.397-1.34-1.769-1.34-1.769-1.097-.75.083-.735.083-.735 1.213.085 1.853 1.245 1.853 1.245 1.078 1.846 3.098 1.313 3.853 1.004.108-.781.433-1.313.791-1.615-2.688-.306-5.513-1.344-5.513-5.98 0-1.323.473-2.403 1.25-3.255-.125-.306-.542-1.538.118-3.208 0 0 1.018-.326 3.338 1.241.967-.268 2.004-.403 3.036-.408 1.033.005 2.07.14 3.038.408 2.318-1.567 3.335-1.241 3.335-1.241.662 1.67.245 2.902.12 3.208.778.852 1.248 1.932 1.248 3.255 0 4.648-2.83 5.67-5.528 5.97.434.374.818 1.11.818 2.238 0 1.616-.015 2.918-.015 3.314 0 .323.216.698.83.577 4.762-1.59 8.2-6.082 8.2-11.385 0-6.627-5.373-12-12-12"/></svg>
        </button>
      </div>
    </section>
  );
}
