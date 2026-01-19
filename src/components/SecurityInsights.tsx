"use client";

import { motion } from "framer-motion";
import { Brain, Code, Shield } from "lucide-react";

const insights = [
  {
    title: "AI multiplied code output, not security understanding",
    description: "AI coding tools scale whatever patterns exist - including insecure ones - increasing attack surface faster than signal.",
    icon: Brain,
  },
  {
    title: "Applications are now logic-heavy and constantly changing",
    description: "Authorization and business logic break, and PR reviews + threat models can't keep up with continuous delivery.",
    icon: Code,
  },
  {
    title: "Scan-and-report tools hit an architectural ceiling",
    description: "They detect patterns, not behavior, and cannot reason about intent, exploitability, or context.",
    icon: Shield,
    highlight: true,
  },
];

export default function SecurityInsights() {
  return (
    <section className="py-32 bg-black border-t border-white/5 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-24">
          <p className="text-zinc-500 text-lg font-medium">
            Security architecture didn't change with it.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {insights.map((insight, index) => (
            <motion.div
              key={insight.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`rounded-[2.5rem] p-12 flex flex-col h-full border transition-all duration-500 ${
                insight.highlight 
                  ? "bg-[#0c111d] border-blue-500/20 shadow-[inset_0_0_40px_rgba(59,130,246,0.05)]" 
                  : "bg-[#09090b] border-white/5"
              }`}
            >
              <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-white/10 flex items-center justify-center text-white mb-12">
                <insight.icon size={20} />
              </div>
              
              <h3 className="text-white text-3xl font-bold mb-8 tracking-tighter leading-tight">
                {insight.title}
              </h3>
              
              <p className="text-zinc-500 text-lg leading-relaxed font-medium">
                {insight.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
