import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function AboutSection() {
  const stats = [
    {
      value: '250+',
      label: 'SUCCESSFUL DATA PROJECTS & PIPELINES COMPLETED'
    },
    {
      value: '99.2%',
      label: 'CLIENTS ACHIEVE THEIR ANALYTICAL & SLA GOALS'
    },
    {
      value: '$3.5M+',
      label: 'SAVED IN POTENTIAL CLOUD COMPUTE & TECHNICAL DEBT'
    },
    {
      value: '20+',
      label: 'YEARS OF COMBINED SPECIALIZED DATA, AI, INFORMATION SECURITY, AND AUDIT AND COMPLIANCE EXPERTISE'
    }
  ];

  return (
    <section id="about" className="about-section">
      <div className="about-container">
        {/* Section Pill Label */}
        <div className="section-pill-tag">
          <span className="pill-dot"></span>
          <span>About Qantyrix Tech</span>
        </div>

        {/* Lead Headline */}
        <h2 className="about-main-headline">
          We are an AI, data, and cybersecurity consultancy architecting robust AI systems,
          comprehensive analytics, resilient data pipelines, and cyber-hardened infrastructure—backed
          by compliance and audit readiness. Through a disciplined delivery process and an experienced
          team, we turn complex environments into decisive, lasting business intelligence.
        </h2>

        {/* Dual Support Columns */}
        <div className="about-columns-grid">
          <div className="about-col">
            <p className="about-paragraph">
              With extensive hands-on experience in high-growth tech firms and Fortune 500
              collaborations, our senior specialists tackle complex data extraction, ETL pipelines,
              AI and machine learning models, zero-trust security architecture, and regulatory
              compliance across hybrid and multi-cloud environments, Cyber Security Awareness
              Programs, Security Architecture and hardening consulting, and Audit readiness.
            </p>
          </div>
          <div className="about-col">
            <p className="about-paragraph">
              Beyond solving immediate bottlenecks, we architect AI, data, and security frameworks
              with long-term resilience in mind—helping future-proof your digital assets for 10X
              analytical growth, sub-second query performance, zero-trust protection, and continuous
              audit and regulatory compliance.
            </p>
          </div>
        </div>

        {/* Big Metrics Grid */}
        <div className="about-stats-grid">
          {stats.map((stat, idx) => (
            <div key={idx} className="stat-card-item">
              <div className="stat-number-display">{stat.value}</div>
              <div className="stat-label-text">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
