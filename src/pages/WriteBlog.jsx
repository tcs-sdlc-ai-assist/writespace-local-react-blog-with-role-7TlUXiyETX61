import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getPosts, addPost, updatePost } from '../utils/storage';
import { getSession, isAdmin, isOwner } from '../utils/auth';

/**
 * Character-limit thresholds — counters turn red when remaining chars fall
 * below this percentage of the max.
 */
const TITLE_MAX = 100;
const CONTENT_MAX = 5000;
const WARN_THRESHOLD = 0.1; // 10 % remaining

/**
 * SVG pencil icon for the page heading (create mode).
 */
const PencilIcon = (
  <svg
    className="w-7 h-7 text-indigo-600"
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
 * SVG edit icon for the page heading (edit mode).
 */
const EditIcon = (
  <svg
    className="w-7 h-7 text-indigo-600"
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
);

/**
 * WriteBlog — create / edit blog post page for WriteSpace.
 *
 * Route: /write (create) or /edit/:id (edit).
 * Validates ownership in edit mode and redirects unauthorised users.
 */
function WriteBlog() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = Boolean(id);

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(isEditMode);
  const [notFound, setNotFound] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(''); // '', 'submitting', 'success'

  const session = getSession();

  /* ------------------------------------------------------------------ */
  /*  Edit-mode: load existing post & check ownership                   */
  /* ------------------------------------------------------------------ */
  useEffect(() => {
    if (!isEditMode) return;

    const posts = getPosts();
    const post = posts.find((p) => p.id === id);

    if (!post) {
      setNotFound(true);
      setLoading(false);
      return;
    }

    // Ownership gate
    if (!isAdmin(session) && !isOwner(session, post)) {
      navigate('/blogs', { replace: true });
      return;
    }

    setTitle(post.title ?? '');
    setContent(post.content ?? '');
    setLoading(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, isEditMode]);

  /* ------------------------------------------------------------------ */
  /*  Validation                                                        */
  /* ------------------------------------------------------------------ */
  /**
   * Validate form fields and return an errors object.
   * @returns {{ title?: string, content?: string }}
   */
  function validate() {
    const next = {};
    if (!title.trim()) {
      next.title = 'Title is required.';
    }
    if (!content.trim()) {
      next.content = 'Content is required.';
    }
    return next;
  }

  /* ------------------------------------------------------------------ */
  /*  Submit handler                                                    */
  /* ------------------------------------------------------------------ */
  function handleSubmit(e) {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitStatus('submitting');

    try {
      if (isEditMode) {
        updatePost(id, { title: title.trim(), content: content.trim() });
        setSubmitStatus('success');
        navigate(`/blog/${id}`);
      } else {
        const newId = crypto.randomUUID();
        addPost({
          id: newId,
          title: title.trim(),
          content: content.trim(),
          createdAt: new Date().toISOString(),
          authorId: session?.userId ?? '',
          authorName: session?.displayName ?? 'Anonymous',
        });
        setSubmitStatus('success');
        navigate(`/blog/${newId}`);
      }
    } catch {
      setSubmitStatus('');
      setErrors({ form: 'Something went wrong. Please try again.' });
    }
  }

  /* ------------------------------------------------------------------ */
  /*  Helpers                                                           */
  /* ------------------------------------------------------------------ */
  const titleNearLimit = title.length >= TITLE_MAX * (1 - WARN_THRESHOLD);
  const contentNearLimit = content.length >= CONTENT_MAX * (1 - WARN_THRESHOLD);

  /* ------------------------------------------------------------------ */
  /*  Loading state                                                     */
  /* ------------------------------------------------------------------ */
  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-8" role="status" aria-live="polite">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-gray-200 rounded w-1/3" />
          <div className="h-12 bg-gray-200 rounded" />
          <div className="h-48 bg-gray-200 rounded" />
          <div className="flex gap-4">
            <div className="h-12 bg-gray-200 rounded w-28" />
            <div className="h-12 bg-gray-200 rounded w-28" />
          </div>
        </div>
        <span className="sr-only">Loading post…</span>
      </div>
    );
  }

  /* ------------------------------------------------------------------ */
  /*  Not-found state                                                   */
  /* ------------------------------------------------------------------ */
  if (notFound) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-8 text-center" role="alert">
        <svg
          className="w-16 h-16 mx-auto text-gray-300 mb-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="10" />
          <line x1="15" y1="9" x2="9" y2="15" />
          <line x1="9" y1="9" x2="15" y2="15" />
        </svg>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Post Not Found</h1>
        <p className="text-gray-600 mb-6">
          The post you are trying to edit does not exist or has been removed.
        </p>
        <button
          type="button"
          onClick={() => navigate('/blogs')}
          className="inline-flex items-center gap-2 bg-indigo-600 text-white font-semibold rounded-lg px-6 py-3 hover:bg-indigo-700 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
        >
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
          Back to Blogs
        </button>
      </div>
    );
  }

  /* ------------------------------------------------------------------ */
  /*  Main form                                                         */
  /* ------------------------------------------------------------------ */
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      {/* Page heading */}
      <div className="flex items-center gap-3 mb-8">
        {isEditMode ? EditIcon : PencilIcon}
        <h1 className="text-3xl font-bold text-gray-900">
          {isEditMode ? 'Edit Post' : 'Create New Post'}
        </h1>
      </div>

      {/* Form-level error */}
      {errors.form && (
        <div
          className="mb-6 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-red-700 text-sm"
          role="alert"
          aria-live="assertive"
        >
          {errors.form}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        {/* ---- Title field ---- */}
        <div>
          <label
            htmlFor="write-title"
            className="block text-sm font-semibold text-gray-700 mb-1"
          >
            Title <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <input
            id="write-title"
            type="text"
            value={title}
            onChange={(e) => {
              const val = e.target.value.slice(0, TITLE_MAX);
              setTitle(val);
              if (errors.title && val.trim()) {
                setErrors((prev) => {
                  const next = { ...prev };
                  delete next.title;
                  return next;
                });
              }
            }}
            maxLength={TITLE_MAX}
            placeholder="Enter your post title…"
            aria-required="true"
            aria-invalid={Boolean(errors.title)}
            aria-describedby={
              errors.title ? 'write-title-error' : 'write-title-counter'
            }
            className={`w-full px-4 py-3 border rounded-lg text-gray-900 placeholder-gray-400 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 ${
              errors.title
                ? 'border-red-400 bg-red-50'
                : 'border-gray-300 bg-white hover:border-gray-400'
            }`}
          />
          <div className="flex items-center justify-between mt-1">
            {errors.title ? (
              <p
                id="write-title-error"
                className="text-sm text-red-600"
                role="alert"
              >
                {errors.title}
              </p>
            ) : (
              <span className="sr-only" />
            )}
            <p
              id="write-title-counter"
              className={`text-sm ml-auto ${
                titleNearLimit ? 'text-red-500 font-medium' : 'text-gray-500'
              }`}
            >
              {title.length}/{TITLE_MAX}
            </p>
          </div>
        </div>

        {/* ---- Content field ---- */}
        <div>
          <label
            htmlFor="write-content"
            className="block text-sm font-semibold text-gray-700 mb-1"
          >
            Content <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <textarea
            id="write-content"
            value={content}
            onChange={(e) => {
              const val = e.target.value.slice(0, CONTENT_MAX);
              setContent(val);
              if (errors.content && val.trim()) {
                setErrors((prev) => {
                  const next = { ...prev };
                  delete next.content;
                  return next;
                });
              }
            }}
            maxLength={CONTENT_MAX}
            rows={12}
            placeholder="Write your blog content here…"
            aria-required="true"
            aria-invalid={Boolean(errors.content)}
            aria-describedby={
              errors.content ? 'write-content-error' : 'write-content-counter'
            }
            className={`w-full px-4 py-3 border rounded-lg text-gray-900 placeholder-gray-400 resize-y transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 ${
              errors.content
                ? 'border-red-400 bg-red-50'
                : 'border-gray-300 bg-white hover:border-gray-400'
            }`}
          />
          <div className="flex items-center justify-between mt-1">
            {errors.content ? (
              <p
                id="write-content-error"
                className="text-sm text-red-600"
                role="alert"
              >
                {errors.content}
              </p>
            ) : (
              <span className="sr-only" />
            )}
            <p
              id="write-content-counter"
              className={`text-sm ml-auto ${
                contentNearLimit ? 'text-red-500 font-medium' : 'text-gray-500'
              }`}
            >
              {content.length}/{CONTENT_MAX}
            </p>
          </div>
        </div>

        {/* ---- Action buttons ---- */}
        <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
          <button
            type="submit"
            disabled={submitStatus === 'submitting'}
            className="inline-flex items-center justify-center gap-2 bg-indigo-600 text-white font-semibold rounded-lg px-6 py-3 hover:bg-indigo-700 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed w-full sm:w-auto"
          >
            {submitStatus === 'submitting' ? (
              <>
                <svg
                  className="w-5 h-5 animate-spin"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>
                {isEditMode ? 'Updating…' : 'Publishing…'}
              </>
            ) : (
              <>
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
                  {isEditMode ? (
                    <>
                      <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
                      <polyline points="17 21 17 13 7 13 7 21" />
                      <polyline points="7 3 7 8 15 8" />
                    </>
                  ) : (
                    <>
                      <line x1="12" y1="5" x2="12" y2="19" />
                      <line x1="5" y1="12" x2="19" y2="12" />
                    </>
                  )}
                </svg>
                {isEditMode ? 'Update' : 'Publish'}
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex items-center justify-center gap-2 bg-gray-200 text-gray-700 font-semibold rounded-lg px-6 py-3 hover:bg-gray-300 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 focus-visible:ring-offset-2 w-full sm:w-auto"
          >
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
            Cancel
          </button>
        </div>
      </form>

      {/* Success status — screen-reader announcement */}
      <div aria-live="polite" className="sr-only">
        {submitStatus === 'success' && 'Post saved successfully. Redirecting…'}
      </div>
    </div>
  );
}

export default WriteBlog;
