import React from 'react';
import PropTypes from 'prop-types';

/**
 * Trend direction lookup map — keeps variant styles consistent.
 */
const TREND_MAP = {
  up: {
    color: 'text-emerald-600',
    label: 'Trending up',
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-4 h-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
        <polyline points="17 6 23 6 23 12" />
      </svg>
    ),
  },
  down: {
    color: 'text-red-600',
    label: 'Trending down',
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-4 h-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <polyline points="23 18 13.5 8.5 8.5 13.5 1 6" />
        <polyline points="17 18 23 18 23 12" />
      </svg>
    ),
  },
  neutral: {
    color: 'text-gray-500',
    label: 'No change',
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-4 h-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <line x1="5" y1="12" x2="19" y2="12" />
      </svg>
    ),
  },
};

/**
 * Default fallback SVG icon (a simple bar-chart icon).
 */
const DefaultIcon = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="w-6 h-6"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <line x1="18" y1="20" x2="18" y2="10" />
    <line x1="12" y1="20" x2="12" y2="4" />
    <line x1="6" y1="20" x2="6" y2="14" />
  </svg>
);

/**
 * StatCard — KPI card for the WriteSpace admin dashboard.
 *
 * Renders a stat metric with an icon tile, title, value, and optional trend indicator.
 * Designed to sit inside a responsive CSS grid.
 *
 * @param {object} props
 * @param {string} props.title - Metric label (e.g. "Total Users").
 * @param {string|number} props.value - Metric value to display.
 * @param {React.ReactNode} [props.icon] - Inline SVG icon node (24×24, stroke="currentColor").
 * @param {string} [props.color='bg-primary'] - Tailwind bg-color class for the icon tile.
 * @param {'up'|'down'|'neutral'} [props.trend] - Optional trend direction arrow.
 * @param {string} [props.trendLabel] - Accessible description for the trend (e.g. "+12% from last month").
 * @returns {JSX.Element}
 */
function StatCard({
  title,
  value,
  icon,
  color = 'bg-primary',
  trend,
  trendLabel,
}) {
  const trendConfig = trend ? TREND_MAP[trend] || TREND_MAP.neutral : null;

  return (
    <div
      className="bg-white rounded-xl shadow-md p-6 flex items-start gap-4 transition-shadow duration-200 hover:shadow-lg focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2"
      role="region"
      aria-label={`${title}: ${value}`}
    >
      {/* Icon tile */}
      <div
        className={`${color} flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-white`}
        aria-hidden="true"
      >
        {icon || DefaultIcon}
      </div>

      {/* Content */}
      <div className="min-w-0 flex-1">
        <p className="text-sm text-gray-500 font-medium truncate">{title}</p>
        <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>

        {trendConfig && (
          <div
            className={`flex items-center gap-1 mt-2 ${trendConfig.color}`}
            role="status"
            aria-label={trendLabel || trendConfig.label}
          >
            {trendConfig.icon}
            {trendLabel && (
              <span className="text-xs font-medium">{trendLabel}</span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

StatCard.propTypes = {
  title: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  icon: PropTypes.node,
  color: PropTypes.string,
  trend: PropTypes.oneOf(['up', 'down', 'neutral']),
  trendLabel: PropTypes.string,
};

export default StatCard;
