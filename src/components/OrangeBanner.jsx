import React from 'react';
import { Sparkles } from 'lucide-react';

export default function OrangeBanner() {
  return (
    <section className="orange-banner-section">
      <div className="orange-banner-glow-backdrop"></div>
      <div className="orange-banner-container">
        <div className="banner-content">
          <div className="banner-badge">
            <Sparkles size={16} />
            <span>Enterprise-Grade Delivery</span>
          </div>
          <h2 className="banner-headline">
            We proudly serve modern enterprises with world-class engineering—bringing together
            Google-certified data architects, scalable data infrastructures, GenAI, LLMs, RAG
            pipelines, and Agentic AI, backed by cybersecurity solutions spanning ISO 27001, SOC2,
            and compliance readiness, information security, DLP and more.
          </h2>
        </div>
      </div>
    </section>
  );
}
