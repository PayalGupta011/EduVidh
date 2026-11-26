import React from 'react'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

export default function StatCard({
  title,
  value,
  icon: Icon,
  trend,
  trendType = 'up', // 'up' | 'down' | 'neutral'
  subtitle
}) {
  return (
    <div className="admin-stat-card">
      <div className="admin-stat-head">
        <div>
          <div className="admin-stat-label">{title}</div>
          <div className="admin-stat-value">{value}</div>
        </div>

        {Icon && (
          <div className="admin-stat-icon-wrap">
            <Icon size={22} />
          </div>
        )}
      </div>

      {(trend || subtitle) && (
        <div className="admin-stat-footer">
          {trend && (
            <span className={`admin-stat-trend ${trendType}`}>
              {trendType === 'up' && <TrendingUp size={12} />}
              {trendType === 'down' && <TrendingDown size={12} />}
              {trendType === 'neutral' && <Minus size={12} />}
              {trend}
            </span>
          )}
          {subtitle && <span className="admin-stat-sub">{subtitle}</span>}
        </div>
      )}
    </div>
  )
}
