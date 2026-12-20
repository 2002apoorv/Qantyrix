import {
  BarChart3,
  BrainCircuit,
  Cpu,
  Database,
  Lock,
  ShieldCheck
} from 'lucide-react';

export const servicesData = [
  {
    id: 'ai',
    tag: 'Service 01',
    title: 'AI',
    tabName: 'AI',
    icon: BrainCircuit,
    tagline: 'Production-ready Agentic AI, GenAI, LLM and RAG pipelines, and multi-agent orchestration.',
    description: 'Production-ready Agentic AI, GenAI, LLM and RAG pipelines, and multi-agent orchestration.',
    bullets: [
      'Agentic AI & Multi-Agent Workflows: Autonomous goal-driven workflows and cyclic orchestration built with LangGraph and LangChain.',
      'Enterprise LLM & RAG Architectures: Custom generative AI deployments, retrieval-augmented generation (RAG) pipelines, and semantic search across vector databases.',
      'Sub-25ms Vector Retrieval: Low-latency similarity search and embedding pipelines using Pinecone, ChromaDB, Weaviate, and Milvus.',
      'Model Fine-Tuning (LoRA / QLoRA): Domain adaptation on private enterprise data, tokenization optimization, and sentence transformer embeddings.',
      'Prompt Engineering & Guardrails: Few-shot prompting, chain-of-thought routines, and guardrailing for reliable enterprise outputs.',
      'NLP & Document Intelligence: Natural language processing for document parsing, named entity recognition (NER), sentiment classification, and text parsing.',
      'Workflow Automation Agents: Custom agentic automation and self-directed task orchestration using n8n, AutoGPT, and FastAPI/Flask endpoints.'
    ],
    techStack: ['LangGraph', 'LangChain', 'Agentic AI', 'RAG', 'Pinecone', 'ChromaDB', 'Weaviate', 'Milvus', 'LoRA / QLoRA', 'n8n', 'AutoGPT', 'FastAPI/Flask'],
    previewTitle: 'LangGraph Multi-Agent Engine',
    chartCurve: 'M0,85 Q60,60 120,70 T240,35 T320,15 T400,5',
    metricLabel: 'Vector Retrieval',
    metricVal: '< 25ms',
    accuracy: 'Production Ready'
  },
  {
    id: 'cybersecurity',
    tag: 'Service 02',
    title: 'Cybersecurity',
    tabName: 'Cybersecurity',
    icon: ShieldCheck,
    tagline: 'Technical defense, threat protection, Zero-Trust controls, and incident response.',
    description: 'Technical defense, threat protection, Zero-Trust controls, and incident response.',
    bullets: [
      'Zero-Trust Architecture: Zero-trust database access policies, least-privilege RBAC, and strong perimeter defense.',
      'IAM & Access Governance: Granular identity and access management controls across cloud and enterprise data environments.',
      'Encryption & Data Hardening: AES-256 encryption standards and data lake hardening against modern threat vectors.',
      'Multi-Cloud Security Reviews: Cloud security posture assessments and architecture reviews across AWS, Google Cloud, and Microsoft Azure.',
      'Threat Modeling & Penetration Test Mitigation: Proactive threat modeling, vulnerability mitigation, and remediation following penetration tests.',
      'NIST Incident Response: Incident response protocols aligned with the NIST framework for rapid detection and triage.',
      '24/7 Priority Triage & Safety Net: Emergency night and weekend on-call coverage for active security and production incidents.'
    ],
    techStack: ['Zero-Trust', 'IAM RBAC', 'AES-256', 'AWS', 'Google Cloud', 'Microsoft Azure', 'NIST Framework', '24/7 Triage'],
    previewTitle: 'Threat Shield & Zero-Trust',
    chartCurve: 'M0,90 Q80,70 160,50 T300,30 T400,15',
    metricLabel: 'Response Coverage',
    metricVal: '24/7',
    accuracy: 'Zero-Trust Ready'
  },
  {
    id: 'data-engineering',
    tag: 'Service 03',
    title: 'Data Engineering (Cloud & Multi-Cloud System Setups)',
    tabName: 'Data Engineering (Cloud & Multi-Cloud System Setups)',
    icon: Database,
    tagline: 'End-to-end cloud and multi-cloud system setups, resilient ETL/ELT pipelines, streaming, and warehousing.',
    description: 'End-to-end cloud and multi-cloud system setups, resilient ETL/ELT pipelines, streaming, and warehousing.',
    bullets: [
      'Multi-Cloud & Cloud System Setups: Full architecture, provisioning, and hybrid/multi-cloud integration across AWS, Google Cloud Platform, and Microsoft Azure.',
      'Cloud Warehouses & Lakehouses: High-concurrency setups across Snowflake, Google BigQuery, AWS Redshift, Databricks Lakehouse, Amazon RDS, Cloud SQL, and PostgreSQL.',
      'High-Throughput ETL/ELT Pipelines: Resilient pipelines ingesting millions of structured and unstructured records per hour with Apache NiFi, AWS Glue, and SSIS.',
      'Modular Transformations & Data Quality: SQL modeling, schema evolution, deduplication, and automated quality validation using dbt.',
      'Real-Time Streaming & Event Ingestion: Low-latency streaming and system mediation using Apache Spark, Kafka, REST APIs, Beautiful Soup, and Scrapy.',
      'Query Tuning & Cost Optimization: Deep SQL refactoring, indexing, partition pruning, micro-partitioning, clustering keys, and materialized views to cut warehouse spend by up to 50%.',
      'Resilience, Failover & 10X Scale: Point-in-time rollback, multi-region failover, disaster recovery, and architectures built for 10X data volume surges.'
    ],
    techStack: ['AWS', 'Google Cloud', 'Azure', 'Snowflake', 'BigQuery', 'Redshift', 'Databricks', 'Apache NiFi', 'AWS Glue', 'SSIS', 'dbt', 'Spark', 'Kafka'],
    previewTitle: 'Multi-Cloud Lakehouse & ETL',
    chartCurve: 'M0,70 Q70,40 140,65 T280,30 T400,10',
    metricLabel: 'Spend Optimization',
    metricVal: 'Up to 50%',
    accuracy: '10X Scale Ready'
  },
  {
    id: 'data-science',
    tag: 'Service 04',
    title: 'Data Science',
    tabName: 'Data Science',
    icon: Cpu,
    tagline: 'Statistical modeling, predictive machine learning, deep learning, and experimentation.',
    description: 'Statistical modeling, predictive machine learning, deep learning, and experimentation.',
    bullets: [
      'Predictive & Classification Modeling: End-to-end machine learning models for risk, demand, and outcome forecasting across multi-source datasets.',
      'Deep Learning & Neural Networks: Scalable neural network training and dynamic inference pipelines built with PyTorch and TensorFlow.',
      'Statistical Analysis & Hypothesis Testing: Rigorous statistical inference, experimental analysis, and quantitative modeling in Python and R.',
      'Time-Series Forecasting: Multi-horizon time-series automation and trend modeling for operational and financial planning.',
      'Structured & Unstructured Feature Pipelines: Feature engineering and model pipelines spanning structured tables, text, and clinical/operational telemetry.',
      'Model Benchmarking & Validation: Performance evaluation under load alongside drift monitoring and continuous model reliability checks.'
    ],
    techStack: ['Python', 'R', 'PyTorch', 'TensorFlow', 'Time-Series', 'Hypothesis Testing', 'Feature Pipelines', 'Drift Monitoring'],
    previewTitle: 'Predictive ML & Modeling',
    chartCurve: 'M0,80 Q65,65 130,50 T260,30 T350,18 T400,10',
    metricLabel: 'Model Stack',
    metricVal: 'Python & R',
    accuracy: 'Drift Monitored'
  },
  {
    id: 'data-analytics',
    tag: 'Service 05',
    title: 'Data Analytics',
    tabName: 'Data Analytics',
    icon: BarChart3,
    tagline: 'Executive business intelligence, FP&A modeling, variance analysis, and KPI reporting.',
    description: 'Executive business intelligence, FP&A modeling, variance analysis, and KPI reporting.',
    bullets: [
      'Executive BI Dashboards: Sub-second multi-source visual analytics across Tableau, Microsoft Power BI, AWS QuickSight, and QlikView.',
      'Financial Planning & Analysis (FP&A): Automated P&L reconciliations, cash-flow models, rolling forecasts, and financial scenario planning.',
      'Variance & Root-Cause Analysis: Automated variance models and root-cause metric diagnostics to explain operational shifts quickly.',
      'Threshold Alerting & Automated Digests: Real-time metric threshold alerts, automated executive email digests, and board-ready reporting.',
      'Clinical & Operational Analytics: Healthcare, supply chain, and enterprise analytics workflows designed for high data accuracy and SLA reliability.',
      'Data Dictionaries & KPI Playbooks: Standardized KPI definitions, clear data dictionaries, and staff training for seamless internal handoff.'
    ],
    techStack: ['Tableau', 'Power BI', 'AWS QuickSight', 'QlikView', 'FP&A Modeling', 'Variance Analysis', 'KPI Playbooks'],
    previewTitle: 'Executive BI & FP&A Reporting',
    chartCurve: 'M0,80 Q50,90 100,45 T200,60 T300,25 T400,15',
    metricLabel: 'Dashboard Load',
    metricVal: 'Sub-second',
    accuracy: 'Board Ready'
  },
  {
    id: 'information-security',
    tag: 'Service 06',
    title: 'Information Security',
    tabName: 'Information Security',
    icon: Lock,
    tagline: 'Governance, compliance readiness, ISO 27001 audits, global DLP, and data privacy.',
    description: 'Governance, compliance readiness, ISO 27001 audits, global DLP, and data privacy.',
    bullets: [
      'ISO 27001 Lead Auditor Assessments: Enterprise ISO 27001 certification programs, readiness audits, and Information Security Management System (ISMS) design.',
      'Data Loss Prevention (DLP): Enterprise DLP program architectures protecting 500,000+ users and safeguarding proprietary algorithms and customer data.',
      'SOC2 Type II & Compliance Audit Preparedness: Structured controls, evidence mapping, and audit trail architecture for SOC2 Type II readiness.',
      'Regulatory & Privacy Compliance: Governance programs aligned with HIPAA, HITECH, HITRUST, GDPR, and CCPA—including data governance and right-to-be-forgotten workflows.',
      'Executive Risk Governance: Board and C-suite risk reporting, security KPIs, and multi-million-dollar security budget oversight.',
      'Third-Party Risk Management: Vendor security audits, enterprise NDAs, and supply chain compliance governance.'
    ],
    techStack: ['ISO 27001', 'ISMS', 'DLP (500K+ Users)', 'SOC2 Type II', 'HIPAA / HITECH', 'HITRUST', 'GDPR', 'CCPA'],
    previewTitle: 'ISO 27001 & DLP Governance',
    chartCurve: 'M0,75 Q90,80 180,40 T300,20 T400,8',
    metricLabel: 'DLP Coverage',
    metricVal: '500K+ Users',
    accuracy: 'Audit Ready'
  }
];
