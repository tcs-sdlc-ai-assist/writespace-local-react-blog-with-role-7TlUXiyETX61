import React from 'react';
import PropTypes from 'prop-types';
import Avatar from './Avatar';

/**
 * Role badge variant lookup map — avoids scattered ternaries.
 */
const ROLE_BADGE_MAP = {
  admin: 'bg-violet-100 text-violet-700 px-2 py-0.5 rounded-full text-xs font-medium',
  user: 'bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full text-xs font-medium',
};

/**
 * Inline SVG trash icon (24×24, stroke="currentColor").
 */
const TrashIcon = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="w-5 h-5"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
    <path d="M10 11v6" />
    <path d="M14 11v6" />
    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
  </svg>
);

/**
 * Format an ISO date string to a human-readable locale date.
 * @param {string} isoString - ISO 8601 date string.
 * @returns {string} Formatted date or fallback text.
 */
function formatDate(isoString) {
  if (!isoString) return '—';
  try {
    return new Date(isoString).toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return '—';
  }
}

/**
 * Determine the disabled state and tooltip for the delete button.
 * @param {{ username: string, id: string }} user
 * @param {{ userId?: string, username?: string } | null | undefined} currentSession
 * @returns {{ disabled: boolean, tooltip: string }}
 */
function getDeleteState(user, currentSession) {
  if (user.username === 'admin') {
    return { disabled: true, tooltip: 'Cannot delete default admin' };
  }

  const isSelf =
    user.id === currentSession?.userId ||
    (user.username === 'admin' && currentSession?.username === 'admin');

  if (isSelf) {
    return { disabled: true, tooltip: 'Cannot delete your own account' };
  }

  return { disabled: false, tooltip: 'Delete user' };
}

/**
 * UserRow — renders a single user card/row for the WriteSpace admin user management panel.
 *
 * @param {object} props
 * @param {{ id: string, displayName: string, username: string, password: string, role: string, createdAt: string }} props.user
 * @param {function} props.onDelete - Called with user.id when the delete action is confirmed.
 * @param {{ userId?: string, username?: string } | null | undefined} props.currentSession
 * @returns {JSX.Element}
 */
function UserRow({ user, onDelete, currentSession }) {
  const badgeClasses = ROLE_BADGE_MAP[user.role] || ROLE_BADGE_MAP.user;
  const { disabled, tooltip } = getDeleteState(user, currentSession);

  const handleDelete = () => {
    if (disabled) return;
    const confirmed = window.confirm(
      'Are you sure you want to delete this user?'
    );
    if (confirmed) {
      onDelete(user.id);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-4 flex flex-col sm:flex-row items-start sm:items-center gap-4 transition-shadow duration-200 hover:shadow-md">
      {/* Avatar */}
      <div className="flex-shrink-0">
        <Avatar role={user.role} />
      </div>

      {/* User info */}
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-gray-900 truncate">{user.displayName}</p>
        <p className="text-sm text-gray-500 truncate">@{user.username}</p>
      </div>

      {/* Role badge */}
      <span className={badgeClasses} role="status">
        {user.role}
      </span>

      {/* Created date */}
      <span className="text-sm text-gray-500 whitespace-nowrap">
        {formatDate(user.createdAt)}
      </span>

      {/* Delete button */}
      <button
        type="button"
        onClick={handleDelete}
        disabled={disabled}
        title={tooltip}
        aria-label={`Delete ${user.displayName}`}
        className={`flex-shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-lg transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-2 ${
          disabled
            ? 'text-gray-300 cursor-not-allowed bg-gray-50'
            : 'text-red-600 hover:bg-red-50 hover:text-red-700 active:bg-red-100'
        }`}
      >
        {TrashIcon}
      </button>
    </div>
  );
}

UserRow.propTypes = {
  user: PropTypes.shape({
    id: PropTypes.string.isRequired,
    displayName: PropTypes.string.isRequired,
    username: PropTypes.string.isRequired,
    password: PropTypes.string,
    role: PropTypes.string.isRequired,
    createdAt: PropTypes.string,
  }).isRequired,
  onDelete: PropTypes.func.isRequired,
  currentSession: PropTypes.shape({
    userId: PropTypes.string,
    username: PropTypes.string,
    displayName: PropTypes.string,
    role: PropTypes.string,
  }),
};

export default UserRow;
