import React from 'react';
import PropTypes from 'prop-types';

/**
 * Size variant lookup map — keeps styles consistent and avoids scattered ternaries.
 */
const SIZE_MAP = {
  sm: 'w-8 h-8 text-sm',
  md: 'w-10 h-10 text-lg',
  lg: 'w-12 h-12 text-xl',
};

/**
 * Role configuration lookup map — maps each role to its emoji and background color.
 */
const ROLE_MAP = {
  admin: { emoji: '👑', bg: 'bg-violet-600' },
  user: { emoji: '📖', bg: 'bg-indigo-500' },
};

/**
 * Returns a JSX element representing an avatar for the given role.
 * Uses the default 'md' size (w-10 h-10 text-lg).
 *
 * @param {string} role - The user role ('admin' | 'user').
 * @returns {JSX.Element} A styled div with the role-appropriate emoji.
 */
export function getAvatar(role) {
  const config = ROLE_MAP[role] || ROLE_MAP.user;

  return (
    <div
      className={`${config.bg} text-white rounded-full flex items-center justify-center w-10 h-10 text-lg`}
      role="img"
      aria-label={`${role || 'user'} avatar`}
    >
      <span aria-hidden="true">{config.emoji}</span>
    </div>
  );
}

/**
 * Avatar component — renders a role-based emoji avatar in a colored circle.
 *
 * @param {object} props
 * @param {string} props.role - The user role ('admin' | 'user').
 * @param {'sm' | 'md' | 'lg'} [props.size='md'] - Avatar size variant.
 * @returns {JSX.Element}
 */
function Avatar({ role = 'user', size = 'md' }) {
  const config = ROLE_MAP[role] || ROLE_MAP.user;
  const sizeClasses = SIZE_MAP[size] || SIZE_MAP.md;

  return (
    <div
      className={`${config.bg} text-white rounded-full flex items-center justify-center ${sizeClasses}`}
      role="img"
      aria-label={`${role} avatar`}
    >
      <span aria-hidden="true">{config.emoji}</span>
    </div>
  );
}

Avatar.propTypes = {
  role: PropTypes.string,
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
};

export default Avatar;
