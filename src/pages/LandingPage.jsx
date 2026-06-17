import React, { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import PublicNavbar from '../components/PublicNavbar';
import { getPosts } from '../utils/storage';
import { getSession } from '../utils/auth';

/**
 * SVG icon for the "Easy Writing" feature card (pencil).
 */
const WritingIcon = (
  <svg
    className="w-8 h-8 text-indigo-600"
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
 * SVG icon for the "Role-Based Access" feature card (users).
 */
const UsersIcon = (
  <svg
    className="w-8 h-8 text-indigo-600"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

/**
 * SVG icon for the "Local Storage" feature card (database/save).
 */
const StorageIcon = (
  <svg
    className="w-8 h-8 text-indigo-600"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <ellipse cx="12" cy="5" rx="9" ry="3" />
    <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
    <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
  </svg>
);

/**
 * Feature card data — icons are inline SVGs, never emoji.
 */
const FEATURES = [
  {
    id: 'easy-writing',
    icon: WritingIcon,
    title: 'Easy Writing',
    description: 'Create and publish blog posts with our simple editor',
  },
  {
    id: 'role-access',
    icon: UsersIcon,
    title: 'Role-Based Access',
    description: 'Admin and user roles with appropriate permissions',
  },
  {
    id: 'local-storage',
    icon: StorageIcon,
    title: 'Local Storage',
    description: 'All your data saved locally in your browser',
  },
];

/**
 * LandingPage — public-facing home page for WriteSpace.
 *
 * Renders a hero section, feature cards, latest posts preview, and footer.
 * Adapts CTAs based on whether the visitor has an active session.
 */
function LandingPage() {
  const navigate = useNavigate();
  const session = getSession();
  const isAuthenticated = Boolean(session);

  const latestPosts = useMemo(() => {
    const allPosts = getPosts();
    return [...allPosts]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 3);
  }, []);

  /**
   * Build the excerpt from post content (first 80 characters).
   * @param {string} content
   * @returns {string}
   */
  function getExcerpt(content) {
    if (!content) return '';
    return content.length > 80 ? `${content.slice(0, 80)}…` : content;
  }

  /**
   * Handle post card click — redirect based on auth state.
   * @param {string} postId
   */
  function handlePostClick(postId) {
    if (isAuthenticated) {
      navigate(`/blog/${postId}`);
    } else {
      navigate('/login');
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Public Navbar */}
      <PublicNavbar />

      {/* Hero Section */}
      <section
        className="bg-gradient-to-r from-indigo-600 to-purple-600 py-20 md:py-32 text-center px-4"
        aria-label="Hero"
      >
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold text-white">
            WriteSpace
          </h1>
          <p className="mt-4 text-xl text-indigo-100">
            Your space to write, share, and discover amazing stories.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            {isAuthenticated ? (
              <Link
                to="/dashboard"
                className="bg-white text-indigo-600 font-semibold rounded-lg px-6 py-3 shadow-md hover:shadow-lg hover:bg-indigo-50 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-indigo-600"
              >
                Go to Dashboard
              </Link>
            ) : (
              <>
                <Link
                  to="/register"
                  className="bg-white text-indigo-600 font-semibold rounded-lg px-6 py-3 shadow-md hover:shadow-lg hover:bg-indigo-50 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-indigo-600"
                >
                  Get Started
                </Link>
                <Link
                  to="/login"
                  className="border-2 border-white text-white rounded-lg px-6 py-3 hover:bg-white hover:text-indigo-600 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-indigo-600"
                >
                  Login
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section
        className="py-16 md:py-24 px-4"
        aria-label="Features"
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Why WriteSpace?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {FEATURES.map((feature) => (
              <div
                key={feature.id}
                className="bg-white rounded-xl shadow-md p-6 text-center transition-shadow duration-200 hover:shadow-lg"
              >
                <div className="flex items-center justify-center w-14 h-14 mx-auto mb-4 rounded-full bg-indigo-50">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Posts Preview */}
      <section
        className="py-16 md:py-24 px-4 bg-white"
        aria-label="Latest posts"
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Latest Posts
          </h2>

          {latestPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {latestPosts.map((post) => (
                <button
                  key={post.id}
                  type="button"
                  onClick={() => handlePostClick(post.id)}
                  className="bg-gray-50 rounded-xl shadow-md p-6 text-left transition-all duration-200 hover:shadow-lg hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 cursor-pointer"
                  aria-label={`Read post: ${post.title}`}
                >
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {getExcerpt(post.content)}
                  </p>
                  <p className="text-xs text-gray-400 font-medium">
                    By {post.authorName}
                  </p>
                </button>
              ))}
            </div>
          ) : (
            <div
              className="text-center py-12"
              role="status"
              aria-live="polite"
            >
              <svg
                className="w-12 h-12 mx-auto text-gray-300 mb-4"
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
              <p className="text-gray-500 text-lg">
                No posts yet. Be the first to write!
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 mt-auto">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Brand */}
            <div className="text-center md:text-left">
              <p className="text-xl font-bold">WriteSpace</p>
              <p className="text-gray-400 text-sm mt-1">
                &copy; 2024 WriteSpace. All rights reserved.
              </p>
            </div>

            {/* Footer links */}
            <nav aria-label="Footer navigation">
              <ul className="flex items-center gap-6">
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900 rounded text-sm"
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900 rounded text-sm"
                  >
                    Privacy
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900 rounded text-sm"
                  >
                    Terms
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;
