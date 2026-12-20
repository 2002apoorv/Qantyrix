import React, { useState } from 'react';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Cloud,
  Factory,
  FlaskConical,
  HeartPulse,
  Landmark,
  Navigation,
  Radio,
  Scale,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  TrendingUp,
  Truck,
  Tv,
  Zap
} from 'lucide-react';

export default function IndustriesSection() {
  const [selectedIndustry, setSelectedIndustry] = useState(0);

  const industries = [
    {
      id: 'healthcare',
      name: 'Healthcare',
      headline: 'Clinical Data Analytics, Patient Outcomes & HIPAA Compliance',
      icon: HeartPulse,
      badge: 'HIPAA & FDA Ready',
      desc: 'We engineer secure clinical data pipelines and patient risk models that unify electronic health records (EHR) and laboratory telemetry without compromising patient privacy.',
      capabilities: [
        'EHR/EMR data integration and FHIR protocol interoperability',
        'Predictive patient outcome and hospital readmission modeling',
        'Strict HIPAA, HITECH, and HITRUST compliance enforcement',
        'Real-time clinical laboratory and diagnostic telemetry streaming',
        'Automated billing and insurance claim anomaly detection'
      ],
      metrics: [
        { label: 'Query Latency', value: '< 800ms' },
        { label: 'HIPAA Audits', value: '100% Pass' },
        { label: 'Data Accuracy', value: '99.98%' }
      ]
    },
    {
      id: 'supply-chain',
      name: 'Supply Chain',
      headline: 'End-to-End Logistics Intelligence & Predictive Forecasting',
      icon: Truck,
      badge: 'Real-Time Visibility',
      desc: 'Transforming fragmented supply chain networks into synchronized, event-driven platforms. From warehouse inventory optimization to automated freight route planning.',
      capabilities: [
        'Multi-tier supplier telemetry ingestion with Apache NiFi & Kafka',
        'AI-driven demand forecasting and safety stock optimization',
        'Real-time GPS fleet tracking and dynamic route re-calculation',
        'Third-party vendor access controls and data integrity safeguards',
        'Automated bill of lading (BOL) parsing with custom OCR/NLP'
      ],
      metrics: [
        { label: 'Stockout Reduction', value: '34%' },
        { label: 'ETL Throughput', value: '25k evt/s' },
        { label: 'Route Savings', value: '18% Fuel' }
      ]
    },
    {
      id: 'retail',
      name: 'Retail & E-Commerce',
      headline: 'Customer 360, Churn Prevention & Dynamic Margin Pricing',
      icon: ShoppingBag,
      badge: 'Omnichannel Scale',
      desc: 'Powering high-velocity commerce with unified customer profiles, low-latency recommendation engines, and real-time multi-channel inventory synchronization.',
      capabilities: [
        'Real-time omnichannel inventory synchronization across warehouse and POS',
        'Personalized recommendation models with sub-40ms inference latency',
        'Customer privacy governance (GDPR/CCPA) and least-privilege access',
        'Customer lifetime value (LTV) and predictive churn scoring',
        'Basket analysis and dynamic algorithmic markdown pricing'
      ],
      metrics: [
        { label: 'Conversion Lift', value: '+22.4%' },
        { label: 'Inference Latency', value: '38ms' },
        { label: 'Retention Rate', value: '89.6%' }
      ]
    },
    {
      id: 'banking',
      name: 'Banking',
      headline: 'Zero-Trust Core Banking, Anti-Fraud & ISO 27001 Security',
      icon: Landmark,
      badge: 'ISO 27001 & SOC2',
      desc: 'Led by cybersecurity program leaders from premier financial institutions, we harden banking infrastructure, automate fraud detection, and guarantee strict regulatory compliance.',
      capabilities: [
        'ISO 27001 Lead Audit alignment and SOC2 Type II controls',
        'Anti-Money Laundering (AML) transaction monitoring pipelines',
        'Zero-trust database access and least-privilege IAM enforcement',
        'Automated audit trails and compliance reporting'
      ],
      metrics: [
        { label: 'Compliance Score', value: '100 / 100' },
        { label: 'Security Breaches', value: '0' }
      ]
    },
    {
      id: 'financial-services',
      name: 'Financial Services',
      headline: 'Financial Planning & Analysis (FP&A) & Algorithmic Risk',
      icon: TrendingUp,
      badge: 'Automated FP&A',
      desc: 'Empowering hedge funds, wealth managers, and corporate finance departments with automated FP&A models, scenario analysis, and executive boardroom dashboards.',
      capabilities: [
        'Financial Planning and Analysis (FP&A) automation with Tableau & Power BI',
        'Dynamic scenario forecasting: cash flow, revenue run-rate, and burn rate',
        'High-frequency market data ingestion and time-series variance analysis',
        'Encrypted financial data pipelines and strict access controls',
        'Automated month-end P&L reconciliation and variance anomaly alerts'
      ],
      metrics: [
        { label: 'Close Cycle Time', value: '-65%' },
        { label: 'Reporting Speed', value: '10x Faster' },
        { label: 'Forecast Accuracy', value: '98.8%' }
      ]
    },
    {
      id: 'telecom',
      name: 'Telecom',
      headline: 'Petabyte-Scale Network Telemetry & 5G Analytics',
      icon: Radio,
      badge: '5G High Throughput',
      desc: 'Ingesting billions of network events per day to diagnose latency bottlenecks, predict cell tower maintenance needs, and preserve subscriber loyalty.',
      capabilities: [
        'High-throughput network probe telemetry ingestion with Snowflake & BigQuery',
        'Cell tower traffic congestion detection and dynamic load redistribution',
        'Subscriber churn risk prediction based on call drop and latency signals',
        'Infrastructure hardening, IAM policies, and 24/7 incident response readiness',
        'Edge AI inferencing for real-time bandwidth prioritization'
      ],
      metrics: [
        { label: 'Event Ingestion', value: '500k+ evt/s' },
        { label: 'Network Uptime', value: '99.999%' },
        { label: 'Churn Reduction', value: '28%' }
      ]
    },
    {
      id: 'media',
      name: 'Media & Entertainment',
      headline: 'Audience Engagement Telemetry & Enterprise Data Protection',
      icon: Tv,
      badge: 'Digital Content Scale',
      desc: 'Drawing on proven leadership at global media publications, we optimize content distribution, protect intellectual property with enterprise DLP, and maximize ad yield.',
      capabilities: [
        'Real-time reader/viewer engagement analytics and content heatmaps',
        'Enterprise Data Loss Prevention (DLP) protecting proprietary assets',
        'Programmatic advertising yield attribution and CPM optimization models',
        'Content recommendation algorithms driving session duration'
      ],
      metrics: [
        { label: 'Engagement Lift', value: '+31%' },
        { label: 'Users Protected', value: '500K+' },
        { label: 'Ad Yield Gain', value: '+19.5%' }
      ]
    },
    {
      id: 'insurance-fintech',
      name: 'Insurance & FinTech',
      headline: 'Claims Anomaly Detection, Underwriting Models & Security Governance',
      icon: ShieldCheck,
      badge: 'Risk & Claims Intelligence',
      desc: 'Combining predictive risk analytics, real-time transaction pipelines, and audit-ready security controls for modern insurers and FinTech platforms.',
      capabilities: [
        'Real-time payment, ledger, and claims event ingestion pipelines',
        'Claims anomaly detection, fraud scoring, and underwriting risk models',
        'SOC2 Type II, ISO 27001, GDPR, and CCPA readiness with Zero-Trust access',
        'Policy and claim document intelligence using NLP and RAG retrieval',
        'AES-256 encryption, DLP protection, and audit-ready data lineage'
      ]
    },
    {
      id: 'manufacturing-industrial',
      name: 'Manufacturing & Industrial',
      headline: 'Plant Telemetry, Predictive Maintenance & Cyber Hardening',
      icon: Factory,
      badge: 'Operational Resilience',
      desc: 'Connecting factory floor sensors, ERP systems, and predictive models within security-hardened environments built for high availability.',
      capabilities: [
        'High-volume sensor, PLC telemetry, and ERP ingestion into cloud warehouses',
        'Predictive maintenance, defect detection, and demand forecasting models',
        'Zero-Trust segmentation, IAM controls, and NIST framework alignment',
        'Automated downtime root-cause analysis and unit-cost variance tracking',
        'Multi-region failover, disaster recovery, and 24/7 incident triage'
      ]
    },
    {
      id: 'enterprise-saas',
      name: 'Enterprise SaaS & B2B Technology',
      headline: 'Multi-Tenant Analytics, Agentic Workflows & Audit Readiness',
      icon: Cloud,
      badge: 'Cloud & AI Scale',
      desc: 'Helping SaaS and B2B technology teams scale product telemetry, deploy AI agents, and meet enterprise security and compliance expectations.',
      capabilities: [
        'High-concurrency multi-tenant analytics pipelines and warehouse cost tuning',
        'Enterprise RAG assistants, LangGraph agent workflows, and model evaluation',
        'SOC2 Type II and ISO 27001 audit readiness with tenant isolation and RBAC',
        'Product usage, retention, net revenue, and SaaS FP&A dashboards',
        'Cloud security posture reviews and customer data privacy governance'
      ]
    },
    {
      id: 'life-sciences',
      name: 'Life Sciences, Biotech & Pharmaceuticals',
      headline: 'Trial Data Integration, Biomedical NLP & Regulatory Compliance',
      icon: FlaskConical,
      badge: 'Clinical & Research Rigor',
      desc: 'Engineering compliant data pipelines, statistical/ML models, and document intelligence for life sciences, biotech, and pharmaceutical teams.',
      capabilities: [
        'Multi-source clinical, trial, and laboratory data integration with quality checks',
        'Biomedical NLP, document parsing, and literature RAG search pipelines',
        'HIPAA, HITECH, HITRUST, and audit-trail compliance enforcement',
        'Statistical modeling, survival/cohort analysis, and outcome prediction',
        'Role-based access governance and DLP protection for proprietary research'
      ]
    },
    {
      id: 'energy-utilities',
      name: 'Energy & Utilities',
      headline: 'Telemetry Streaming, Load Forecasting & Critical Security',
      icon: Zap,
      badge: 'Grid & Asset Reliability',
      desc: 'Supporting energy and utility operators with high-throughput telemetry processing, forecasting models, and security-hardened infrastructure.',
      capabilities: [
        'High-frequency meter, grid, and asset telemetry streaming in cloud platforms',
        'Load, demand, and price forecasting with equipment anomaly detection',
        'NIST-aligned incident response, Zero-Trust access, and security audits',
        'Operational SLA scorecards, outage analytics, and cost variance reporting',
        'High-availability failover, disaster recovery, and 24/7 incident escalation'
      ]
    },
    {
      id: 'logistics-transportation',
      name: 'Logistics & Transportation',
      headline: 'Real-Time Tracking, Predictive Routing & Operational Visibility',
      icon: Navigation,
      badge: 'Fleet & Route Intelligence',
      desc: 'Building real-time fleet tracking pipelines, ETA/route forecasting models, and security controls across logistics and transportation networks.',
      capabilities: [
        'Real-time GPS, shipment, and fleet event streaming across TMS and warehouses',
        'Transit-time, ETA, route efficiency, and capacity forecasting models',
        'Partner/vendor access controls, RBAC, and telemetry integrity safeguards',
        'On-time SLA dashboards, cost-per-mile analytics, and fuel variance tracking',
        'Automated delay alerts, exception handling, and resilient pipeline recovery'
      ]
    },
    {
      id: 'government-public-sector',
      name: 'Government & Public Sector',
      headline: 'Legacy System Modernization, AI Workflows & Governance',
      icon: Building2,
      badge: 'Compliance & Modernization',
      desc: 'Helping public-sector and regulated organizations modernize legacy databases, streamline workflows with AI, and strengthen security governance.',
      capabilities: [
        'Legacy database and reporting modernization across secure cloud environments',
        'Document search, records classification, and workflow automation agents',
        'NIST framework alignment, Zero-Trust controls, and audit trail architecture',
        'Program performance dashboards, anomaly detection, and KPI reporting',
        'Threat modeling, vulnerability mitigation, and strict access governance'
      ]
    },
    {
      id: 'legal-professional-services',
      name: 'Legal & Professional Services',
      headline: 'Document Retrieval, Practice Analytics & Client Security',
      icon: Scale,
      badge: 'Confidential Intelligence',
      desc: 'Helping legal and professional services firms turn unstructured documents and matter data into secure search, analytics, and governed workflows.',
      capabilities: [
        'Multi-source matter, billing, and document repositories with metadata governance',
        'Enterprise RAG, semantic search, contract parsing (NLP), and intake agents',
        'Client confidentiality via NDAs, AES-256 encryption, DLP, and RBAC',
        'Utilization, realization, billing, and practice-level FP&A analytics',
        'Compliance readiness (ISO 27001, SOC2, GDPR/CCPA) and access controls'
      ]
    }
  ];

  const current = industries[selectedIndustry];
  const CurrentIcon = current.icon;

  return (
    <section id="industries" className="industries-section">
      <div className="industries-container">
        {/* Pill Tag */}
        <div className="section-pill-tag">
          <span className="pill-dot"></span>
          <span>Industries We Transform</span>
        </div>

        {/* Headline */}
        <div className="industries-header-row">
          <div className="industries-header-left">
            <h2 className="industries-headline">
              Purpose-built solutions for <br />
              <span className="hero-serif-italic">mission-critical sectors</span>
            </h2>
            <p className="industries-subtext">
              We bring deep vertical expertise, regulatory compliance (ISO 27001, SOC2, HIPAA, GDPR),
              and production AI, data, and security architectures tailored to your sector’s unique challenges.
            </p>
          </div>
        </div>

        {/* Industry Pill Selector Tabs */}
        <div className="industries-nav-tabs">
          {industries.map((ind, idx) => {
            const Icon = ind.icon;
            const isActive = selectedIndustry === idx;
            return (
              <button
                key={ind.id}
                className={`industry-tab-pill ${isActive ? 'active' : ''}`}
                onClick={() => setSelectedIndustry(idx)}
              >
                <Icon size={16} className={isActive ? 'text-blue' : ''} />
                <span>{ind.name}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Industry Spotlight Card */}
        <div className="industry-spotlight-card">
          <div className="industry-card-left">
            <div className="industry-badge-row">
              <span className="industry-badge-chip">
                <CurrentIcon size={16} />
                <span>{current.name}</span>
              </span>
              <span className="industry-compliance-pill">{current.badge}</span>
            </div>

            <h3 className="industry-headline-title">{current.headline}</h3>
            <p className="industry-desc-text">{current.desc}</p>

            <div className="industry-capabilities-block">
              <h4 className="capabilities-label">Core Capabilities & Architecture:</h4>
              <ul className="capabilities-list">
                {current.capabilities.map((cap, cIdx) => (
                  <li key={cIdx} className="capability-item">
                    <CheckCircle2 size={16} className="text-blue flex-shrink-0" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="industry-card-right">
            <div className="industry-metrics-deck">
              <div className="metrics-deck-header">
                <Sparkles size={16} className="text-blue" />
                <span>{current.metrics ? 'Verified Quantitative Benchmarks' : 'Sector Focus & Readiness'}</span>
              </div>

              {current.metrics ? (
                <div className="metrics-cards-stack">
                  {current.metrics.map((m, mIdx) => (
                    <div key={mIdx} className="industry-metric-box">
                      <span className="metric-box-val">{m.value}</span>
                      <span className="metric-box-label">{m.label}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="metrics-cards-stack">
                  <div className="industry-metric-box">
                    <span className="metric-box-label">Primary Focus</span>
                    <span className="metric-box-val" style={{ fontSize: '16px', textAlign: 'right' }}>{current.badge}</span>
                  </div>
                  <div className="industry-metric-box">
                    <span className="metric-box-label">Deliverables</span>
                    <span className="metric-box-val" style={{ fontSize: '16px' }}>{current.capabilities.length} Core Pillars</span>
                  </div>
                </div>
              )}

              <div className="industry-quote-box">
                <ShieldCheck size={18} className="text-blue" />
                <p>
                  Built and audited to withstand stringent enterprise security, high throughput surges, and rigorous regulatory oversight.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 15-Card Overview Grid */}
        <div className="industries-quick-grid">
          {industries.map((ind, idx) => {
            const Icon = ind.icon;
            const isCurrent = selectedIndustry === idx;
            return (
              <div
                key={ind.id}
                className={`industry-mini-card ${isCurrent ? 'selected-card' : ''}`}
                onClick={() => setSelectedIndustry(idx)}
              >
                <div className="mini-icon-circle">
                  <Icon size={18} className="text-blue" />
                </div>
                <h4 className="mini-card-title">{ind.name}</h4>
                <p className="mini-card-desc">{ind.badge}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
