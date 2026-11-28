import React from 'react'
import { motion } from 'framer-motion'
import './TeamSection.css'

// Actual team member photos cropped directly from reference design
import amanImg from '../assets/team-aman.png'
import saniyaImg from '../assets/team-saniya.png'
import payalImg from '../assets/team-payal.png'
import mousamImg from '../assets/team-mousam.png'

// =============================================================================
// ICONS (Clean, lightweight inline SVGs matching reference design)
// =============================================================================
function UsersBadgeIcon() {
  return (
    <svg
      className="team-ref-badge-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v7.6h2.8v-7.6h-2.8M7.86 6.5a1.63 1.63 0 0 0-1.63 1.62c0 .9.73 1.63 1.63 1.63.9 0 1.63-.73 1.63-1.63 0-.9-.73-1.62-1.63-1.62Z" />
    </svg>
  )
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" strokeWidth="2.5" />
    </svg>
  )
}

function WhatsAppIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      <path
        d="M9.5 9.5c.3-.5.7-.5 1 0l.8 1.2c.2.3.2.7 0 1-.3.3-.5.5-.3.8.3.6 1.1 1.4 1.7 1.7.3.2.5 0 .8-.3.3-.2.7-.2 1 0l1.2.8c.5.3.5.7 0 1-.6.6-1.5 1-2.4.6-2.2-1-3.9-2.7-4.9-4.9-.4-.9 0-1.8.6-2.4z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  )
}

// 8-dot circular constellation motif in card top-right corner
function CardCornerDots() {
  return (
    <svg className="team-ref-card-corner-dots" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <circle cx="16" cy="4" r="1.8" fill="#8000FF" opacity="0.95" />
      <circle cx="24.5" cy="7.5" r="1.6" fill="#8000FF" opacity="0.8" />
      <circle cx="28" cy="16" r="1.5" fill="#8000FF" opacity="0.65" />
      <circle cx="24.5" cy="24.5" r="1.4" fill="#8000FF" opacity="0.5" />
      <circle cx="16" cy="28" r="1.3" fill="#8000FF" opacity="0.35" />
      <circle cx="7.5" cy="24.5" r="1.4" fill="#8000FF" opacity="0.45" />
      <circle cx="4" cy="16" r="1.5" fill="#8000FF" opacity="0.6" />
      <circle cx="7.5" cy="7.5" r="1.6" fill="#8000FF" opacity="0.75" />
    </svg>
  )
}

// =============================================================================
// REUSABLE TEAM MEMBER CARD COMPONENT
// =============================================================================
export function TeamMemberCard({ member }) {
  const { name, role, image, socials } = member

  return (
    <motion.div
      className="team-ref-card"
      variants={{
        hidden: { opacity: 0, y: 35 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] }
        }
      }}
      whileHover={{ y: -8, transition: { duration: 0.3, ease: 'easeOut' } }}
    >
      {/* Top Right Dot Constellation Motif */}
      <CardCornerDots />

      {/* 1. Large Circular Profile Image with Double-Layer Border & Soft Glow */}
      <div className="team-ref-avatar-container">
        <div className="team-ref-avatar-glow" aria-hidden="true" />
        <div className="team-ref-avatar-outer-ring">
          <motion.img
            src={image}
            alt={name}
            className="team-ref-avatar-img"
            loading="lazy"
            decoding="async"
            initial={{ scale: 0.92, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            onError={(e) => {
              e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                name
              )}&background=8000FF&color=fff&size=200`
            }}
          />
        </div>
      </div>

      {/* 2. Member Name */}
      <h3 className="team-ref-name">{name}</h3>

      {/* 3. Purple Pill-Shaped Designation Badge */}
      <div className="team-ref-role-badge">{role}</div>

      {/* 4. Social Media Icons Row in Rounded-Square Containers */}
      <div className="team-ref-socials-row">
        {socials.linkedin && (
          <motion.a
            href={socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="team-ref-social-btn"
            title={`${name}'s LinkedIn`}
            aria-label={`${name}'s LinkedIn`}
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <LinkedInIcon />
          </motion.a>
        )}

        {socials.github && (
          <motion.a
            href={socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="team-ref-social-btn"
            title={`${name}'s GitHub`}
            aria-label={`${name}'s GitHub`}
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <GitHubIcon />
          </motion.a>
        )}

        {socials.instagram && (
          <motion.a
            href={socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="team-ref-social-btn"
            title={`${name}'s Instagram`}
            aria-label={`${name}'s Instagram`}
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <InstagramIcon />
          </motion.a>
        )}

        {socials.whatsapp && (
          <motion.a
            href={socials.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="team-ref-social-btn"
            title={`Chat with ${name} on WhatsApp`}
            aria-label={`Chat with ${name} on WhatsApp`}
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <WhatsAppIcon />
          </motion.a>
        )}
      </div>

      {/* Subtle Purple Bottom Border Accent */}
      <div className="team-ref-card-bottom-accent" aria-hidden="true" />
    </motion.div>
  )
}

// =============================================================================
// MAIN TEAM SECTION COMPONENT
// =============================================================================
export default function TeamSection() {
  const teamMembers = [
    {
      id: 'aman-virurkar',
      name: 'Aman Virurkar',
      role: 'Founder & Developer',
      image: amanImg,
      socials: {
        linkedin: 'https://linkedin.com/in/aman-virurkar',
        github: 'https://github.com/aman-virurkar',
        instagram: 'https://instagram.com/aman_virurkar',
        whatsapp: 'https://wa.me/919999999999'
      }
    },
    {
      id: 'saniya-khan',
      name: 'Saniya Khan',
      role: 'CEO & Business Head',
      image: saniyaImg,
      socials: {
        linkedin: 'https://linkedin.com/in/saniya-khan',
        github: 'https://github.com/softonexa',
        instagram: 'https://instagram.com/saniya_khan',
        whatsapp: 'https://wa.me/919999999999'
      }
    },
    {
      id: 'payal-gupta',
      name: 'Payal Gupta',
      role: 'CTO & Tech Lead',
      image: payalImg,
      socials: {
        linkedin: 'https://linkedin.com/in/payal-gupta',
        github: 'https://github.com/payal-gupta',
        instagram: 'https://instagram.com/payal_gupta',
        whatsapp: 'https://wa.me/919999999999'
      }
    },
    {
      id: 'mousam-bhamure',
      name: 'Mousam Bhamure',
      role: 'Project Manager',
      image: mousamImg,
      socials: {
        linkedin: 'https://linkedin.com/in/mousam-bhamure',
        github: 'https://github.com/mousam-bhamure',
        instagram: 'https://instagram.com/mousam_bhamure',
        whatsapp: 'https://wa.me/919999999999'
      }
    }
  ]

  return (
    <section id="our-team" className="team-ref-section">
      {/* Subtle Ambient Background Gradient Blobs matching reference */}
      <div className="team-ref-blob-tl" aria-hidden="true" />
      <div className="team-ref-blob-br" aria-hidden="true" />

      <div className="team-ref-container">
        {/* Section Header with Fade-Up Reveal Animation */}
        <motion.div
          className="team-ref-header"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Badge: Users Icon + "Our Team" */}
          <div className="team-ref-badge">
            <UsersBadgeIcon />
            <span>Our Team</span>
          </div>

          {/* Heading: "Meet the People Behind Softonexa" with Curved Underline */}
          <h2 className="team-ref-heading">
            Meet the People Behind{' '}
            <span className="team-ref-heading-brand-wrap">
              <span className="team-ref-heading-gradient">Eduvidh</span>
              <svg
                className="team-ref-curved-underline"
                viewBox="0 0 220 18"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="purpleCurvedGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#8000FF" />
                    <stop offset="65%" stopColor="#A855F7" />
                    <stop offset="100%" stopColor="#C084FC" stopOpacity="0.8" />
                  </linearGradient>
                </defs>
                <path
                  d="M 4 10 C 60 16, 160 15, 216 4"
                  stroke="url(#purpleCurvedGrad)"
                  strokeWidth="3.8"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>

          {/* Subtitle */}
          <p className="team-ref-subtitle">
            A team of passionate developers, designers, and strategists working together to build
            impactful digital solutions.
          </p>
        </motion.div>

        {/* 4 Team Member Cards with Staggered Entrance Animation */}
        <motion.div
          className="team-ref-grid"
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: {
                staggerChildren: 0.12,
                delayChildren: 0.1
              }
            }
          }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
        >
          {teamMembers.map((member) => (
            <TeamMemberCard key={member.id} member={member} />
          ))}
        </motion.div>

        {/* Bottom Pagination / Carousel Dots matching reference */}
        <div className="team-ref-pagination" aria-hidden="true">
          <span className="team-ref-dot active" />
          <span className="team-ref-dot inactive" />
          <span className="team-ref-dot inactive" />
        </div>
      </div>
    </section>
  )
}

