import React from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import Avatar from './Avatar';
import { isAdmin, isOwner } from '../utils/auth';

/**
 * Truncates text to the given max length, appending '...' when trimmed.
 * @param {string} text - Source text.
 * @param {number} max - Maximum character count.
 * @returns {string} Truncated string.
 */
function truncate(text, max) {
  if (!text) return '';
  return text.length > max ? `${text.slice(0, max)}...` : text;
}

/**
 * BlogCard — displays a single blog post summary with author info and action buttons.
 *
 * @param {object} props
 * @param {object} props.post - Post data object.
 * @param {object|null} props.session - Current session object.
 * @param {Function} props.onEdit - Callback when edit is triggered.
 * @param {Function} props.onDelete - Callback when delete is triggered.
 * @returns {JSX.Element}
 */
function BlogCard({ post, session, onEdit, onDelete }) {
  const canModify = isAdmin(session) || isOwner(session, post);

  return (
    <article
      className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-200 border-l-4 border-indigo-500 p-5"
    >
      {/* Title */}
      <h2 className="text-lg font-semibold text-gray-900 truncate">
        <Link
          to={`/blog/${post.id}`}
          className="hover:text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 rounded"
        >
          {post.title}
        </Link>
      </h2>

      {/* Excerpt */}
      <p className="mt-2 text-gray-600 text-sm leading-relaxed">
        {truncate(post.content, 100)}
      </p>

      {/* Footer */}
      <div className="mt-4 flex items-center justify-between flex-wrap gap-3">
        {/* Author info */}
        <div className="flex items-center gap-2">
          <Avatar role="user" size="sm" />
          <span className="text-sm font-medium text-gray-700">
            {post.authorName}
          </span>
          <span className="text-xs text-gray-400" aria-label="Published date">
            {new Date(post.createdAt).toLocaleDateString()}
          </span>
        </div>

        {/* Action buttons — visible only to admins or the post owner */}
        {canModify && (
          <div className="flex items-center gap-2">
            {/* Edit button */}
            <Link
              to={`/edit/${post.id}`}
              className="inline-flex items-center justify-center w-8 h-8 rounded-md text-indigo-600 hover:bg-indigo-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors duration-150"
              aria-label={`Edit post: ${post.title}`}
              onClick={onEdit ? () => onEdit(post.id) : undefined}
            >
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
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
              </svg>
            </Link>

            {/* Delete button */}
            <button
              type="button"
              className="inline-flex items-center justify-center w-8 h-8 rounded-md text-red-600 hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors duration-150"
              aria-label={`Delete post: ${post.title}`}
              onClick={() => onDelete(post.id)}
            >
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
            </button>
          </div>
        )}
      </div>
    </article>
  );
}

BlogCard.propTypes = {
  post: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    title: PropTypes.string.isRequired,
    content: PropTypes.string.isRequired,
    createdAt: PropTypes.string.isRequired,
    authorId: PropTypes.string.isRequired,
    authorName: PropTypes.string.isRequired,
  }).isRequired,
  session: PropTypes.shape({
    userId: PropTypes.string,
    role: PropTypes.string,
  }),
  onEdit: PropTypes.func,
  onDelete: PropTypes.func.isRequired,
};

export default BlogCard;
