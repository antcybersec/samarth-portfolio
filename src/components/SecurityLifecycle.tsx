"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const tabs = [
  {
    id: "design",
    label: "Design & Threat Modeling",
    title: "Design & Threat Modeling",
    description: "Continuously model risk as systems and features evolve.",
    points: [
      "Observes services, APIs, auth flows, and trust boundaries as they're designed",
      "Reasons about how new features change the attack surface",
      "Preserves architectural decisions, accepted risks, and prior threats as memory"
    ],
    mockUI: {
      header: "Review security risks for this new payment integration",
      files: ["payments-prd.pdf", "Design Doc: Stripe Integration"],
      findings: [
        {
          title: "Storing card tokens in local database increases PCI scope",
          desc: "Section 3.2 mentions storing payment_method IDs in your PostgreSQL instance. While these aren't raw card numbers, this still brings your database into PCI DSS scope and requires annual audits.",
          recommendation: "Use Stripe Customer objects and store only the Stripe customer ID (cus_xxxxx). Let Stripe manage payment method associations."
        },
        {
          title: "Webhook endpoint accepts unsigned payloads",
          desc: "The design shows /api/webhooks/stripe receiving POST requests but doesn't mention signature verification. An attacker could forge webhook events to mark orders as paid without actual payment.",
          recommendation: "Verify signatures using stripe.webhooks.constructEvent(body, sig, endpointSecret). Store STRIPE_WEBHOOK_SECRET in your secrets manager, not .env"
        }
      ]
    }
  },
  {
    id: "code",
    label: "Code & PR Security Review",
    title: "Code & PR Security Review",
    description: "Automated security reviews that understand logic, not just patterns.",
    points: [
      "Analyzes code changes in real-time within the PR workflow",
      "Identifies business logic flaws and authorization bypasses",
      "Provides remediation guidance directly in the developer's environment"
    ],
    mockUI: {
      header: "Security Review: PR #1284 - Add Multi-tenant Auth",
      files: ["auth_service.go", "middleware.go"],
      findings: [
        {
          title: "Potential IDOR in user profile update",
          desc: "The update endpoint uses user_id from the request body instead of the authenticated session context. This allows any authenticated user to update any other user's profile.",
          recommendation: "Retrieve the user_id from the verified JWT claims rather than the request payload."
        }
      ]
    }
  },
  {
    id: "runtime",
    label: "Runtime Validation",
    title: "Runtime Validation",
    description: "Validate security controls against live, running applications.",
    points: [
      "Tests live endpoints for injection and broken access control",
      "Correlates runtime behavior with architectural design docs",
      "Verifies that security guardrails are active and effective"
    ],
    mockUI: {
      header: "Runtime Scan: Staging Environment",
      files: ["https://api.staging.internal/v1"],
      findings: [
        {
          title: "Missing Rate Limiting on Login Endpoint",
          desc: "Brute force attempts were successful against the /v1/auth/login endpoint. No rate limiting headers or backoff detected.",
          recommendation: "Implement exponential backoff and IP-based rate limiting on all authentication endpoints."
        }
      ]
    }
  },
  {
    id: "exposure",
    label: "Exposure Analysis",
    title: "Exposure Analysis",
    description: "Understand your attack surface from an external perspective.",
    points: [
      "Discovers shadow IT and forgotten subdomains",
      "Maps dependencies and their associated vulnerabilities",
      "Prioritizes risks based on exploitability and business impact"
    ],
    mockUI: {
      header: "Exposure Map: Infrastructure Audit",
      files: ["AWS-Prod", "GCP-Dev"],
      findings: [
        {
          title: "Exposed S3 Bucket with Public Access",
          desc: "A bucket named 'internal-reports-backup' was found with public READ permissions enabled.",
          recommendation: "Enable 'Block Public Access' at the account level and restrict bucket policy to specific IAM roles."
        }
      ]
    }
  },
  {
    id: "remediation",
    label: "Remediation Tracking",
    title: "Remediation Tracking",
    description: "Bridge the gap between discovery and resolution.",
    points: [
      "Automates ticket creation and assignment for security findings",
      "Tracks time-to-remediate for critical vulnerabilities",
      "Verifies fixes automatically through regression testing"
    ],
    mockUI: {
      header: "Remediation Dashboard",
      files: ["Jira-Sync", "GitHub-Issues"],
      findings: [
        {
          title: "Fix Verified: CVE-2024-1234 in Auth Module",
          desc: "The previous vulnerability has been successfully patched and verified through automated regression tests.",
          recommendation: "No further action required. Monitoring for regressions."
        }
      ]
    }
  }
];

export default function SecurityLifecycle() {
  const [activeTab, setActiveTab] = useState("design");

  return (
    <section className="py-32 bg-black border-t border-white/5 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-white tracking-tight mb-4">
            Security lifecycle, end to end
          </h2>
          <p className="text-zinc-500 text-lg font-medium max-w-4xl">
            Samarth connects inventory, modeling, testing, triage, and remediation into one continuous workflow—so teams ship faster with confidence.
          </p>
        </div>

        {/* Custom Tab Navigation with Dashed Line */}
        <div className="relative mb-16 flex items-center">
          {/* Dashed background line */}
          <div className="absolute left-0 right-0 h-[1px] border-b border-dashed border-zinc-800 z-0" />
          
          <div className="relative z-10 flex flex-wrap gap-4">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-2.5 rounded-full border transition-all duration-300 text-[13px] font-bold tracking-tight ${
                  activeTab === tab.id
                    ? "bg-white text-black border-white"
                    : "bg-black text-white border-white/20 hover:border-white/40"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content Box */}
        <div className="bg-[#0c0c0e] border border-white/10 rounded-2xl p-10 md:p-12 min-h-[600px] flex flex-col lg:flex-row gap-12">
          <AnimatePresence mode="wait">
            {tabs.map((tab) => (
              activeTab === tab.id && (
                <motion.div
                  key={tab.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="w-full flex flex-col lg:flex-row gap-12"
                >
                  {/* Text Content */}
                  <div className="lg:w-2/5">
                    <h3 className="text-2xl font-bold text-white mb-6 tracking-tight">
                      {tab.title}
                    </h3>
                    <p className="text-zinc-400 text-lg leading-relaxed mb-12">
                      {tab.description}
                    </p>

                    <div className="pt-12 border-t border-white/5">
                      <h4 className="text-white font-bold mb-8 text-lg">How Samarth Helps</h4>
                      <ul className="space-y-6">
                        {tab.points.map((point, i) => (
                          <li key={i} className="flex gap-4 text-zinc-400 text-[17px] leading-relaxed">
                            <span className="text-zinc-600 mt-1.5 flex-shrink-0">•</span>
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Mock UI Content */}
                  <div className="lg:w-3/5 bg-[#09090b] rounded-xl border border-white/5 p-8 flex flex-col shadow-2xl">
                    <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/5">
                      <div className="flex flex-col gap-1">
                        <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest">
                          {tab.mockUI.header}
                        </p>
                        <div className="flex gap-3">
                          {tab.mockUI.files.map(file => (
                            <span key={file} className="text-zinc-400 text-xs py-1 px-3 bg-zinc-900 border border-white/5 rounded flex items-center gap-2">
                              <span className="w-2 h-2 rounded-full bg-zinc-700" /> {file}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-6 overflow-y-auto max-h-[400px] pr-2 custom-scrollbar">
                      <div className="flex items-center gap-3 text-zinc-400 text-xs mb-6">
                        <span className="w-4 h-4 rounded-full border border-zinc-700 flex items-center justify-center text-[10px]">✓</span>
                        Threat model complete
                        <span className="ml-auto text-zinc-600">4.1s</span>
                      </div>

                      {tab.mockUI.findings.map((finding, idx) => (
                        <div key={idx} className="bg-zinc-900/30 border border-white/5 rounded-lg p-6 space-y-4">
                          <div className="flex gap-3">
                             <span className="text-orange-500 mt-1">⚠️</span>
                             <h5 className="text-white font-bold text-[15px]">{finding.title}</h5>
                          </div>
                          <p className="text-zinc-500 text-sm leading-relaxed pl-7">
                            {finding.desc}
                          </p>
                          <div className="bg-zinc-900/50 p-4 rounded border border-white/5 pl-7 mt-4">
                            <p className="text-xs leading-relaxed">
                              <span className="text-emerald-500 font-bold uppercase tracking-wider mr-2">Recommendation:</span>
                              <span className="text-zinc-400">{finding.recommendation}</span>
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
