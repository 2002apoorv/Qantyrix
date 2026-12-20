import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { servicesData } from '../data/servicesData';

export default function ServicesSection() {
  const [activeTab, setActiveTab] = useState(0);
  const current = servicesData[activeTab];

  return (
    <section id="services" className="services-section">
      <div className="services-container">
        {/* Section Pill Label */}
        <div className="section-pill-tag">
          <span className="pill-dot"></span>
          <span>Our Services</span>
        </div>

        {/* Section Headline */}
        <h2 className="services-headline">
          Level up your data & intelligence game
        </h2>

        {/* Interactive Layout */}
        <div className="services-interactive-wrapper">
          {/* Left: Tab Switcher List */}
          <div className="services-tabs-list">
            {servicesData.map((item, idx) => {
              const Icon = item.icon;
              const isActive = activeTab === idx;
              return (
                <button
                  key={item.id}
                  className={`service-tab-button ${isActive ? 'active' : ''}`}
                  onClick={() => setActiveTab(idx)}
                >
                  <div className="tab-left-group">
                    <Icon size={18} className={`tab-icon ${isActive ? 'text-blue' : ''}`} />
                    <span className="tab-text">{item.tabName}</span>
                  </div>
                  <div className="tab-indicator-arrow">
                    <ArrowRight size={14} />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Detailed Card with Features & Visual Preview */}
          <div className="services-detail-card">
            <div className="detail-card-left">
              <div className="detail-header-badge">
                <span className="detail-dot"></span>
                <span>{current.tag}</span>
              </div>
              <h3 className="detail-card-title">{current.title}</h3>
              <p className="detail-card-tagline">{current.tagline}</p>

              {/* Bullet Checklist */}
              <div className="detail-bullets-list">
                {current.bullets.map((bullet, bIdx) => (
                  <div key={bIdx} className="bullet-item">
                    <div className="bullet-check-icon">
                      <Check size={12} strokeWidth={3} />
                    </div>
                    <span className="bullet-text">{bullet}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Visual preview card on the right */}
            <div className="detail-card-right">
              <div className="preview-chart-box">
                <div className="preview-box-top">
                  <span className="preview-box-title">{current.previewTitle}</span>
                  <span className="preview-status-pill">{current.accuracy}</span>
                </div>

                <div className="preview-chart-graphic">
                  <svg viewBox="0 0 400 130" className="preview-svg-line">
                    <defs>
                      <linearGradient id={`grad-${current.id}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#1d68bd" stopOpacity="0.4" />
                        <stop offset="100%" stopColor="#1d68bd" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>
                    <path
                      d={`${current.chartCurve} L400,130 L0,130 Z`}
                      fill={`url(#grad-${current.id})`}
                    />
                    <path
                      d={current.chartCurve}
                      fill="none"
                      stroke="#1d68bd"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                <div className="preview-box-metrics">
                  <div className="preview-metric-item">
                    <span className="metric-tag">{current.metricLabel}</span>
                    <span className="metric-highlight">{current.metricVal}</span>
                  </div>
                  <div className="preview-metric-item right-align">
                    <span className="metric-tag">Status</span>
                    <span className="metric-highlight text-green">Production Active</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
