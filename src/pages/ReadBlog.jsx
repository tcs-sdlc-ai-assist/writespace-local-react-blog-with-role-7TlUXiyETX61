import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import Avatar from '../components/Avatar';
import { getPosts, deletePost } from '../utils/storage';
import { getSession, isAdmin, isOwner } from '../utils/auth';

/**
 * SVG icon for the back arrow.
 */
const ArrowLeftIcon = (
  <svg
    className="w-5 h-5"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <line x1="19" y1="12" x2="5" y2="12" />
    <polyline points="12 19 5 12 12 5" />
  </svg>
);

/**
 * SVG icon for the edit (pencil) action button.
 */
const EditIcon = (
  <svg
    className="w-4 h-4"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M12 20h9" />
    <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
  </svg>
);

/**
 * SVG icon for the delete (trash) action button.
 */
const TrashIcon = (
  <svg
    className="w-4 h-4"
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
 * Format an ISO date string into a human-readable format.
 * @param {string} isoString - ISO 8601 date string.
 * @returns {string} Formatted date (e.g. "Jan 15, 2025").
 */
function formatDate(isoString) {
  try {
    return new Date(isoString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return isoString || '';
  }
}

/**
 * ReadBlog — displays a single blog post with full content, author info,
 * and edit/delete actions for authorized users.
 */
function ReadBlog() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [post, setPost] = useState(null);
  const [notFound, setNotFound] = useState(false);
  const [session, setSession] = useState(null);

  useEffect(() => {
    const currentSession = getSession();
    setSession(currentSession);

    const posts = getPosts();
    const found = posts.find((p) => p.id === id);

    if (found) {
      setPost(found);
    } else {
      setNotFound(true);
    }
  }, [id]);

  /**
   * Handle post deletion with confirmation dialog.
   */
  function handleDelete() {
    const confirmed = window.confirm(
      'Are you sure you want to delete this post?'
    );
    if (confirmed) {
      deletePost(id);
      navigate('/blogs');
    }
  }

  const canModify = session && post && (isAdmin(session) || isOwner(session, post));

  /* ── Not-found state ── */
  if (notFound) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <svg
            className="w-16 h-16 text-gray-300 mb-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Post not found
          </h2>
          <p className="text-gray-500 mb-6">
            The post you are looking for does not exist or has been removed.
          </p>
          <Link
            to="/blogs"
            className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-800 font-medium transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 rounded"
          >
            {ArrowLeftIcon}
            Back to posts
          </Link>
        </div>
      </div>
    );
  }

  /* ── Loading / no post yet ── */
  if (!post) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="animate-pulse space-y-6">
          <div className="h-4 w-32 bg-gray-200 rounded" />
          <div className="h-8 w-3/4 bg-gray-200 rounded" />
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gray-200 rounded-full" />
            <div className="space-y-2">
              <div className="h-4 w-24 bg-gray-200 rounded" />
              <div className="h-3 w-20 bg-gray-200 rounded" />
            </div>
          </div>
          <div className="space-y-3">
            <div className="h-4 bg-gray-200 rounded" />
            <div className="h-4 bg-gray-200 rounded" />
            <div className="h-4 w-2/3 bg-gray-200 rounded" />
          </div>
        </div>
      </div>
    );
  }

  /* ── Full post view ── */
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      {/* Back link */}
      <Link
        to="/blogs"
        className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-800 font-medium mb-6 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 rounded"
      >
        {ArrowLeftIcon}
        <span>Back to posts</span>
      </Link>

      {/* Title */}
      <h1 className="text-3xl font-bold text-gray-900 mb-4">{post.title}</h1>

      {/* Author row */}
      <div className="flex items-center gap-3 mb-6">
        <Avatar role={post.role || 'user'} size="md" />
        <div>
          <p className="text-gray-900 font-medium leading-tight">
            {post.authorName}
          </p>
          <p className="text-gray-500 text-sm">{formatDate(post.createdAt)}</p>
        </div>
      </div>

      {/* Divider */}
      <hr className="border-gray-200 mb-6" />

      {/* Content */}
      <div className="text-gray-700 leading-relaxed whitespace-pre-wrap mb-8">
        {post.content}
      </div>

      {/* Action buttons */}
      {canModify && (
        <div className="flex gap-3 pt-4 border-t border-gray-200">
          <Link
            to={`/edit/${post.id}`}
            className="inline-flex items-center gap-2 bg-indigo-600 text-white rounded-lg px-4 py-2 font-medium hover:bg-indigo-700 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
            {EditIcon}
            Edit
          </Link>
          <button
            type="button"
            onClick={handleDelete}
            className="inline-flex items-center gap-2 bg-red-600 text-white rounded-lg px-4 py-2 font-medium hover:bg-red-700 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
          >
            {TrashIcon}
            Delete
          </button>
        </div>
      )}
    </div>
  );
}

export default ReadBlog;
