import React from 'react'
import innovationImg from '../assets/why-innovation.webp'
import qualityImg from '../assets/why-quality.webp'
import clientImg from '../assets/why-client.webp'
import techImg from '../assets/why-technology.webp'
import strokeUnderline from '../assets/stroke_underline.webp'

/**
 * Reusable FeatureCard Component
 * Implements the 3D-styled card design:
 * - 24px rounded corners
 * - Centered 3D illustration with ambient glow
 * - Bold heading with purple accent line
 * - Readable description
 * - Featured dark purple card style for Client-Centric Approach
 */
function FeatureCard({ feature }) {
  const isFeatured = feature.featured

  return (
    <div className={`why-card-new ${isFeatured ? 'featured-card' : ''}`}>
      {/* Soft Ambient Background Glow */}
      <div className="why-card-glow" aria-hidden="true" />

      {/* 3D Visual Illustration at the Top */}
      <div className="why-card-illus-wrap">
        <img
          src={feature.illustration}
          alt={feature.title}
          className="why-card-illus-img"
          loading="lazy" decoding="async"
        />
      </div>

      {/* Card Content Area */}
      <div className="why-card-content">
        <h3 className="why-card-title">{feature.title}</h3>
        <div className="why-card-accent-line" aria-hidden="true" />
        <p className="why-card-desc">{feature.description}</p>
      </div>
    </div>
  )
}

export default function WhyChooseSection() {
  const features = [
    {
      id: 'innovation',
      title: 'Innovation First',
      description:
        'We leverage modern frameworks and strategic architectures to deliver cutting-edge digital experiences.',
      illustration: innovationImg,
      featured: false
    },
    {
      id: 'quality',
      title: 'Quality Driven',
      description:
        'Rigorous automated testing, clean modular code, and thorough code reviews ensure zero compromise on quality.',
      illustration: qualityImg,
      featured: false
    },
    {
      id: 'client-centric',
      title: 'Client-Centric Approach',
      description:
        'Transparent roadmaps, dedicated engineering teams, and weekly demo sprints keep your vision front and center.',
      illustration: clientImg,
      featured: true // Featured Card with deep purple gradient
    },
    {
      id: 'future-ready',
      title: 'Future-Ready Technology',
      description:
        'Cloud-native, scalable microservices and APIs engineered to handle millions of requests as you grow.',
      illustration: techImg,
      featured: false
    }
  ]

  return (
    <section id="why-us" className="section-why">
      {/* Subtle Background Decorative Elements */}
      <div className="why-bg-glow-top" aria-hidden="true" />
      <div className="why-bg-shape-left" aria-hidden="true" />
      <div className="why-bg-shape-right" aria-hidden="true" />

      <div className="section-container">
        {/* Section Header */}
        <div className="why-header">
          <div className="section-badge">
            <span className="badge-pulse" />
            <span>WHY US</span>
          </div>
          <h2 className="section-heading">
            Why Businesses Choose{' '}
            <span className="why-brand-wrapper">
              <span className="text-gradient">Eduvidh</span>
              <img
                src={strokeUnderline}
                className="why-underline-img"
                alt=""
                aria-hidden="true"
              />
            </span>.
          </h2>
          <p className="section-subtitle">
            We partner with forward-thinking enterprises to deliver robust software solutions 
            built for long-term scalability and business growth.
          </p>
        </div>

        {/* 4 Feature Cards Grid */}
        <div className="why-grid-new">
          {features.map((feature) => (
            <FeatureCard key={feature.id} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  )
}
