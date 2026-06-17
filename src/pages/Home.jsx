import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import BlogCard from '../components/BlogCard';
import { getPosts, deletePost } from '../utils/storage';
import { getSession, isAdmin, isOwner } from '../utils/auth';

/**
 * SVG "plus" icon for the New Post button.
 */
const PlusIcon = (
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
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

/**
 * SVG "pencil" icon for the empty-state CTA.
 */
const PencilIcon = (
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
    <path d="M12 20h9" />
    <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
  </svg>
);

/**
 * SVG "document" icon for the empty-state illustration.
 */
const EmptyDocIcon = (
  <svg
    className="w-16 h-16 text-gray-300"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" y1="13" x2="8" y2="13" />
    <line x1="16" y1="17" x2="8" y2="17" />
    <polyline points="10 9 9 9 8 9" />
  </svg>
);

/**
 * Home — Blog list page that displays all posts in a responsive grid.
 *
 * Loads the current session and all posts from localStorage, sorts them
 * newest-first, and renders a BlogCard for each. Supports delete with
 * confirmation and edit navigation. Shows an empty state with a CTA when
 * no posts exist.
 */
function Home() {
  const navigate = useNavigate();
  const [session, setSession] = useState(null);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const currentSession = getSession();
    setSession(currentSession);

    const allPosts = getPosts();
    const sorted = [...allPosts].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
    setPosts(sorted);
  }, []);

  /**
   * Handle post deletion with confirmation dialog.
   * @param {string} postId - The id of the post to delete.
   */
  const handleDelete = (postId) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this post? This action cannot be undone.'
    );
    if (!confirmed) {
      return;
    }
    deletePost(postId);
    setPosts((prev) => prev.filter((p) => p.id !== postId));
  };

  /**
   * Handle post edit by navigating to the edit route.
   * @param {string} postId - The id of the post to edit.
   */
  const handleEdit = (postId) => {
    navigate(`/edit/${postId}`);
  };

  return (
    <main className="max-w-7xl mx-auto px-4 py-8">
      {/* Page header */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-gray-900">All Posts</h1>
        <button
          type="button"
          onClick={() => navigate('/write')}
          className="inline-flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 transition-colors duration-150 shadow-sm hover:shadow-md"
        >
          {PlusIcon}
          <span>New Post</span>
        </button>
      </div>

      {/* Posts grid or empty state */}
      {posts.length > 0 ? (
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          role="list"
          aria-label="Blog posts"
        >
          {posts.map((post) => (
            <div key={post.id} role="listitem">
              <BlogCard
                post={post}
                session={session}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          {EmptyDocIcon}
          <h2 className="mt-4 text-lg font-semibold text-gray-700">
            No posts yet
          </h2>
          <p className="mt-1 text-sm text-gray-500 max-w-sm">
            Get started by creating your first blog post. Share your thoughts
            with the world!
          </p>
          <button
            type="button"
            onClick={() => navigate('/write')}
            className="mt-6 inline-flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 transition-colors duration-150 shadow-sm hover:shadow-md"
          >
            {PencilIcon}
            <span>Write your first post</span>
          </button>
        </div>
      )}
    </main>
  );
}

export default Home;
