import React from 'react'

/**
 * StageInfoCard Component
 * Displays the elegant floating information card revealed on hover / click.
 * 
 * Features:
 * - Pure white background (#FFFFFF)
 * - Very subtle purple border (rgba(120, 0, 232, 0.16))
 * - 18px rounded corners
 * - Soft shadow & backdrop blur
 * - High text readability
 * - Smart edge positioning to prevent viewport clipping
 */
export default function StageInfoCard({
  stage,
  isVisible = false,
  position = 'center'
}) {
  if (!stage) return null

  return (
    <div
      className={`method-stage-info-card pos-${position} ${isVisible ? 'is-visible' : ''}`}
      role="tooltip"
      aria-hidden={!isVisible}
    >
      {/* Header Row: Stage Number Badge & Tag */}
      <div className="info-card-header">
        <span className="info-card-badge">STAGE {stage.number}</span>
        {stage.tag && <span className="info-card-tag">{stage.tag}</span>}
      </div>

      {/* Stage Title */}
      <h3 className="info-card-title">{stage.title}</h3>

      {/* Subtle Purple Accent Divider */}
      <div className="info-card-accent-line" aria-hidden="true" />

      {/* Stage Description */}
      <p className="info-card-description">{stage.description}</p>

      {/* Pointer Caret towards Illustration */}
      <div className="info-card-caret" aria-hidden="true" />
    </div>
  )
}

