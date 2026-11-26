import React from 'react'

/**
 * StageIllustration Component
 * Displays the transparent 3D illustration with a floating pedestal,
 * stage number pill, and glowing purple ambient contact shadow.
 * 
 * In default state: Only the 3D illustration and stage number are visible.
 * On hover / active: Scales smoothly to 1.12x with a floating animation & purple glow.
 */
export default function StageIllustration({
  src,
  alt,
  number,
  isActive = false,
  isSubdued = false
}) {
  return (
    <div className={`method-illustration-container ${isActive ? 'is-active' : ''} ${isSubdued ? 'is-subdued' : ''}`}>
      {/* Small Stage Number Pill */}
      <div className="method-number-pill" aria-hidden="true">
        <span className="pill-digit">{number}</span>
      </div>

      {/* 3D Illustration Graphic with Ambient Shadow */}
      <div className="method-visual-stage">
        <div className="method-halo-glow" aria-hidden="true" />
        <img
          src={src}
          alt={alt}
          className="method-3d-img"
          loading="lazy" decoding="async"
        />
        {/* Subtle Purple Ambient Contact Shadow */}
        <div className="method-contact-shadow" aria-hidden="true" />
      </div>
    </div>
  )
}

