import React from 'react';
import Hero from '../components/Hero';
import ClientTrust from '../components/ClientTrust';
import AboutSection from '../components/AboutSection';
import OrangeBanner from '../components/OrangeBanner';
import ServicesSection from '../components/ServicesSection';
import IndustriesSection from '../components/IndustriesSection';
import TechStackSection from '../components/TechStackSection';
import WhyChooseUs from '../components/WhyChooseUs';
import FounderSection from '../components/FounderSection';

export default function HomePage() {
  return (
    <div className="home-page-container">
      {/* Hero Section with Headline & Mockup Cards */}
      <Hero />

      {/* Enterprise Tech Ecosystem Logos */}
      <ClientTrust />

      {/* About Section with Big Typography & Metrics */}
      <AboutSection />

      {/* Ambient Blue Banner */}
      <OrangeBanner />

      {/* Interactive Services Section */}
      <ServicesSection />

      {/* Specialized Industries Section */}
      <IndustriesSection />

      {/* Enterprise Tech Stack & Tooling Section */}
      <TechStackSection />

      {/* 6-Card Bento Grid: Why Choose Us */}
      <WhyChooseUs />

      {/* Leadership & Co-Founders Spotlight */}
      <FounderSection />
    </div>
  );
}
