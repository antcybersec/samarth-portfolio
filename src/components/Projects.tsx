"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Solorigate Incident Response",
    subtitle: "AZURE SENTINEL SIEM",
    description: "Engineered end-to-end incident detection workflow. Utilized ASIM and KQL to normalize multi-source telemetry and streamline forensic handover.",
    link: "https://github.com/SiddhSamarth/SIEM-Investigation",
    tags: ["AZURE SENTINEL", "KQL", "ASIM", "THREAT HUNTING"],
  },
  {
    title: "Global Threat Visualization",
    subtitle: "HONEYPOT & AZURE SENTINEL",
    description: "Designed and deployed a honeypot to capture real-world attack data. Visualized 20,000+ malicious logon attempts on a world map.",
    link: "https://github.com/SiddhSamarth/SIEM-Honeypot",
    tags: ["AZURE SENTINEL", "HONEYPOT", "KQL", "VISUALIZATION"],
  },
  {
    title: "Zero Trust Architecture",
    subtitle: "ELK CONSULTING CASE STUDY",
    description: "Developed a consulting-level case study for a crypto exchange's network perimeter. Recommended and designed a Zero Trust model.",
    link: "https://github.com/SiddhSamarth/siem-zero-trust-deployment",
    tags: ["ZERO TRUST", "ELK STACK", "NETWORK DESIGN", "CONSULTING"],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-32 bg-black border-t border-white/5 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-[#09090b] border border-white/5 rounded-[2.5rem] p-12 flex flex-col h-full hover:border-white/10 transition-all duration-500 group"
            >
              <h3 className="text-white text-3xl font-bold mb-3 tracking-tighter">
                {project.title}
              </h3>
              <p className="text-[#3b82f6] text-[13px] mb-10 font-bold uppercase tracking-widest">
                {project.subtitle}
              </p>
              
              <p className="text-zinc-500 text-[17px] leading-relaxed mb-12 font-medium">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-12 mt-auto">
                {project.tags.map(tag => (
                  <span 
                    key={tag} 
                    className="px-4 py-2 bg-zinc-900/50 text-zinc-400 text-[10px] font-bold uppercase tracking-widest rounded-xl border border-white/5"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              
              <div className="flex items-center gap-10 pt-10 border-t border-white/5">
                <a 
                  href={project.link}
                  target="_blank"
                  className="flex items-center gap-2 text-white text-[13px] font-bold uppercase tracking-widest hover:text-[#3b82f6] transition-colors"
                >
                  GITHUB <Github size={16} />
                </a>
                <a 
                  href="#"
                  className="flex items-center gap-2 text-white text-[13px] font-bold uppercase tracking-widest hover:text-[#3b82f6] transition-colors"
                >
                  REPRO <ExternalLink size={16} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
