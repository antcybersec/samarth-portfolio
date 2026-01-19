"use client";

import { motion } from "framer-motion";
import { Zap, Brain, ClipboardCheck, ShieldCheck } from "lucide-react";

const items = [
  {
    title: "Autonomous execution",
    description: "I adapt as systems change. My model and test techniques update, and the work continues; without restarting from scratch.",
    icon: Zap,
  },
  {
    title: "Security reasoning grounded in behavior",
    description: "I model how applications authenticate, authorize, and behave from real inputs, then tests hypotheses like a security engineer would.",
    icon: ShieldCheck,
  },
  {
    title: "Persistent memory across runs",
    description: "Architecture decisions, prior findings, and accepted risk persist across workflows, so new work builds on what's already known.",
    icon: Brain,
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-32 bg-black border-t border-white/5 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
          {/* Header Column */}
          <div className="lg:col-span-5">
            <div className="sticky top-32">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-5xl md:text-[4rem] font-bold mb-8 tracking-tighter leading-[1.1] text-white"
              >
                Better research. <br />
                Faster outcomes. <br />
                <span className="text-zinc-500 font-bold">Not more findings.</span>
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-zinc-500 text-xl leading-relaxed mb-12 font-medium max-w-md"
              >
                Samarth AI is built to run security in production: long-running agents with memory, sandboxed execution, and deterministic workflows you can audit.
              </motion.p>
              
              {/* Optional: Add a subtle graphic or leave clean as per screenshot */}
            </div>
          </div>

          {/* Cards Column */}
          <div className="lg:col-span-7 space-y-4">
            {items.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="rounded-[2rem] border border-white/5 bg-[#09090b] p-12 transition-all duration-300"
              >
                <div className="flex items-start gap-8">
                  <div className="shrink-0 w-10 h-10 rounded-lg bg-zinc-900 border border-white/10 flex items-center justify-center text-white">
                    <item.icon size={20} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-4 text-white tracking-tight">{item.title}</h3>
                    <p className="text-zinc-500 text-lg leading-relaxed font-medium">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
