import React from 'react';
import {
  Activity,
  BrainCircuit,
  Cpu,
  Database,
  Eye,
  FileCheck2,
  GitBranch,
  Layers,
  Lock,
  Radar,
  Scale,
  Server,
  Shield,
  ShieldAlert,
  ShieldCheck,
  TrendingUp,
  Workflow
} from 'lucide-react';

export default function ClientTrust() {
  const techLogos = [
    { name: 'Agentic AI & Autonomous Workflows', icon: Workflow },
    { name: 'Enterprise RAG & Vector Search Architecture', icon: Layers },
    { name: 'LLMOps, AI Gateways & Governance', icon: BrainCircuit },
    { name: 'Predictive Modeling & Forecasting', icon: TrendingUp },
    { name: 'Applied Machine Learning & MLOps', icon: Cpu },
    { name: 'Decision Intelligence & Experimentation', icon: Scale },
    { name: 'Cloud Data Lakehouse Architecture', icon: Database },
    { name: 'Real-Time Data Pipelines & Streaming', icon: Server },
    { name: 'Data Governance, Quality & Observability', icon: Eye },
    { name: 'ISO 27001', icon: ShieldCheck },
    { name: 'SOC2', icon: FileCheck2 },
    { name: 'Compliance Readiness', icon: Shield },
    { name: 'Information Security', icon: Lock },
    { name: 'Security Hardening', icon: ShieldAlert },
    { name: 'Threat Intel Scanning', icon: Radar },
    { name: 'Security Engineering and Architecture', icon: GitBranch },
    { name: 'SEC OPS', icon: Activity }
  ];

  return (
    <section className="client-trust-section">
      <div className="client-trust-container">
        <p className="trust-intro-text">
          PRODUCTION-PROVEN ENTERPRISE STACK & MULTI-CLOUD ECOSYSTEMS
        </p>

        <div className="trust-logos-grid">
          {techLogos.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="trust-logo-item">
                <div className="logo-icon-box">
                  <Icon size={18} className="trust-icon text-blue" />
                </div>
                <div className="trust-meta">
                  <span className="trust-name">{item.name}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
