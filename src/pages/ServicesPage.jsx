import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { servicesData } from '../data/servicesData';

export default function ServicesPage() {
  return (
    <div className="page-wrapper services-page-view">
      {/* Header */}
      <section className="page-hero-header">
        <div className="page-header-container">
          <div className="section-pill-tag">
            <span className="pill-dot"></span>
            <span>Enterprise Practice Areas</span>
          </div>
          <h1 className="page-hero-title">
            Specialized services for <br />
            <span className="hero-serif-italic">mission-critical data assets</span>
          </h1>
          <p className="page-hero-subtitle">
            From Agentic AI and LLM/RAG systems to ISO 27001/SOC2 cybersecurity audits and
            end-to-end data engineering, warehousing, and BI analytics, we build systems that
            scale with your enterprise.
          </p>
        </div>
      </section>

      {/* Services Detailed List */}
      <section className="services-full-list-section">
        <div className="services-full-container">
          <div className="services-cards-stack">
            {servicesData.map((svc) => {
              const Icon = svc.icon;
              return (
                <div key={svc.id} id={svc.id} className="service-pillar-card">
                  <div className="pillar-header-row">
                    <div className="pillar-tag-group">
                      <span className="pillar-index-tag">{svc.tag}</span>
                      <div className="pillar-icon-box">
                        <Icon size={24} className="text-blue" />
                      </div>
                    </div>
                  </div>

                  <h2 className="pillar-title">{svc.title}</h2>
                  <p className="pillar-tagline">{svc.tagline}</p>

                  <div className="pillar-capabilities-box">
                    <h3 className="capabilities-title">Key Capabilities & Deliverables</h3>
                    <div className="capabilities-grid">
                      {svc.bullets.map((cap, cIdx) => (
                        <div key={cIdx} className="capability-item">
                          <CheckCircle2 size={16} className="text-blue flex-shrink-0" />
                          <span>{cap}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pillar-tech-footer">
                    <span className="tech-footer-label">Proven Technologies:</span>
                    <div className="tech-chips-row">
                      {svc.techStack.map((tech, tIdx) => (
                        <span key={tIdx} className="tech-tag-chip">{tech}</span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
