import React from 'react'
import StageIllustration from './StageIllustration'
import StageInfoCard from './StageInfoCard'

/**
 * MethodologyStage Component
 * Individual interactive timeline anchor combining the 3D illustration
 * and its hover/click-revealed information card.
 */
export default function MethodologyStage({
  stage,
  index,
  isActive = false,
  isSubdued = false,
  onHover,
  onLeave,
  onClick,
  position = 'center'
}) {
  return (
    <div
      className={`method-stage-anchor stage-${stage.id} ${isActive ? 'is-active' : ''} ${
        isSubdued ? 'is-subdued' : ''
      }`}
      style={{
        left: `${stage.percentX}%`,
        bottom: `${stage.percentY}%`
      }}
      onMouseEnter={() => onHover && onHover(index)}
      onMouseLeave={() => onLeave && onLeave()}
      onClick={() => onClick && onClick(index)}
      role="button"
      tabIndex={0}
      aria-expanded={isActive}
      aria-label={`Stage ${stage.number}: ${stage.title}`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onClick && onClick(index)
        }
      }}
    >
      {/* Floating Information Card revealed on hover / click */}
      <StageInfoCard
        stage={stage}
        isVisible={isActive}
        position={position}
      />

      {/* 3D Illustration Graphic & Contact Shadow */}
      <StageIllustration
        src={stage.illustration}
        alt={stage.title}
        number={stage.number}
        isActive={isActive}
        isSubdued={isSubdued}
      />
    </div>
  )
}

