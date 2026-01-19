"use client";

import { motion } from "framer-motion";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-black pt-32 pb-16 border-t border-white/5 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-24">
          {/* Logo Section */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-10 h-10 rounded-full border-2 border-white flex items-center justify-center">
                <div className="w-5 h-5 rounded-full border border-white" />
              </div>
              <span className="text-2xl font-bold tracking-tight text-white">Samarth Siddh</span>
            </div>
          </div>

          {/* Links Grid */}
          <div className="md:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-12">
            <div>
              <h4 className="text-zinc-500 text-[11px] font-black uppercase tracking-[0.2em] mb-8">Open Source</h4>
              <ul className="space-y-4">
                <li><a href="#" className="text-zinc-400 hover:text-white transition-colors text-[15px] font-medium">SIEM Investigation</a></li>
                <li><a href="#" className="text-zinc-400 hover:text-white transition-colors text-[15px] font-medium">Honeypots</a></li>
                <li><a href="#" className="text-zinc-400 hover:text-white transition-colors text-[15px] font-medium">Zero Trust</a></li>
                <li><a href="#" className="text-zinc-400 hover:text-white transition-colors text-[15px] font-medium">Vulnerability Research</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-zinc-500 text-[11px] font-black uppercase tracking-[0.2em] mb-8">Resources</h4>
              <ul className="space-y-4">
                <li><a href="#" className="text-zinc-400 hover:text-white transition-colors text-[15px] font-medium">Research Blog</a></li>
                <li><a href="#" className="text-zinc-400 hover:text-white transition-colors text-[15px] font-medium">GitHub Repos</a></li>
                <li><a href="#" className="text-zinc-400 hover:text-white transition-colors text-[15px] font-medium">Certifications</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-zinc-500 text-[11px] font-black uppercase tracking-[0.2em] mb-8">Company</h4>
              <ul className="space-y-4">
                <li><a href="#" className="text-zinc-400 hover:text-white transition-colors text-[15px] font-medium">Security</a></li>
                <li><a href="#" className="text-zinc-400 hover:text-white transition-colors text-[15px] font-medium">Privacy</a></li>
                <li><a href="#" className="text-zinc-400 hover:text-white transition-colors text-[15px] font-medium">Terms</a></li>
                <li><a href="#" className="text-zinc-400 hover:text-white transition-colors text-[15px] font-medium">Contact</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:row items-center justify-between gap-6">
          <p className="text-zinc-600 text-sm font-medium">
            © {currentYear} Samarth Siddh. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
