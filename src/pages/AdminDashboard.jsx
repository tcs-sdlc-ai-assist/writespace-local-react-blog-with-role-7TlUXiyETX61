import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import StatCard from '../components/StatCard';
import { getPosts, getUsers, deletePost } from '../utils/storage';
import { getSession } from '../utils/auth';

/* ------------------------------------------------------------------ */
/*  SVG Icons (24×24, stroke="currentColor", aria-hidden)             */
/* ------------------------------------------------------------------ */

/** Document icon — represents Posts */
const PostsIcon = (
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
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" y1="13" x2="8" y2="13" />
    <line x1="16" y1="17" x2="8" y2="17" />
    <polyline points="10 9 9 9 8 9" />
  </svg>
);

/** Users-group icon — represents Total Users */
const UsersIcon = (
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
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

/** Shield/crown icon — represents Admins */
const AdminsIcon = (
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
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);

/** Book-open icon — represents Regular Users */
const RegularUsersIcon = (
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
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
  </svg>
);

/** Pencil icon — Write New Post button */
const PencilIcon = (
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
    <path d="M12 20h9" />
    <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
  </svg>
);

/** Users icon — Manage Users button */
const ManageUsersIcon = (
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
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

/** Edit (pencil-square) icon for row actions */
const EditIcon = (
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
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
);

/** Trash icon for row actions */
const TrashIcon = (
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
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
    <path d="M10 11v6" />
    <path d="M14 11v6" />
    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
  </svg>
);

/** Empty-state document icon */
const EmptyIcon = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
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
  </svg>
);

/* ------------------------------------------------------------------ */
/*  Skeleton row for loading state                                    */
/* ------------------------------------------------------------------ */

function SkeletonRow() {
  return (
    <tr className="animate-pulse">
      <td className="px-4 py-3">
        <div className="h-4 bg-gray-200 rounded w-3/4" />
      </td>
      <td className="px-4 py-3">
        <div className="h-4 bg-gray-200 rounded w-1/2" />
      </td>
      <td className="px-4 py-3">
        <div className="h-4 bg-gray-200 rounded w-1/3" />
      </td>
      <td className="px-4 py-3">
        <div className="h-4 bg-gray-200 rounded w-20" />
      </td>
    </tr>
  );
}

/* ------------------------------------------------------------------ */
/*  Mini SVG bar-chart gauge for dashboard depth                      */
/* ------------------------------------------------------------------ */

/**
 * A simple hand-rolled SVG bar chart showing posts-per-day for the
 * last 7 days. Satisfies the "at least one hand-rolled SVG chart/gauge"
 * design-system requirement.
 *
 * @param {{ posts: Array<{createdAt: string}> }} props
 */
function PostsChart({ posts }) {
  const now = new Date();
  const dayLabels = [];
  const counts = [];

  for (let i = 6; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    const key = d.toISOString().slice(0, 10);
    dayLabels.push(d.toLocaleDateString(undefined, { weekday: 'short' }));
    counts.push(
      posts.filter((p) => p.createdAt && p.createdAt.slice(0, 10) === key).length
    );
  }

  const maxCount = Math.max(...counts, 1);
  const barWidth = 28;
  const gap = 12;
  const chartHeight = 100;
  const svgWidth = dayLabels.length * (barWidth + gap) - gap + 20;

  return (
    <div className="bg-white rounded-xl shadow-md p-6 mt-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">
        Posts — Last 7 Days
      </h2>
      <div className="overflow-x-auto">
        <svg
          width={svgWidth}
          height={chartHeight + 30}
          viewBox={`0 0 ${svgWidth} ${chartHeight + 30}`}
          role="img"
          aria-label="Bar chart showing posts created in the last 7 days"
          className="mx-auto"
        >
          {counts.map((count, i) => {
            const barHeight = (count / maxCount) * chartHeight;
            const x = 10 + i * (barWidth + gap);
            const y = chartHeight - barHeight;
            return (
              <g key={i}>
                <rect
                  x={x}
                  y={y}
                  width={barWidth}
                  height={barHeight || 2}
                  rx={4}
                  className="fill-primary transition-all duration-300"
                />
                {count > 0 && (
                  <text
                    x={x + barWidth / 2}
                    y={y - 4}
                    textAnchor="middle"
                    className="fill-gray-700 text-xs font-medium"
                    fontSize="11"
                  >
                    {count}
                  </text>
                )}
                <text
                  x={x + barWidth / 2}
                  y={chartHeight + 16}
                  textAnchor="middle"
                  className="fill-gray-500 text-xs"
                  fontSize="10"
                >
                  {dayLabels[i]}
                </text>
              </g>
            );
          })}
          {/* Baseline */}
          <line
            x1="10"
            y1={chartHeight}
            x2={svgWidth - 10}
            y2={chartHeight}
            stroke="#E5E7EB"
            strokeWidth={1}
          />
        </svg>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  AdminDashboard page component                                     */
/* ------------------------------------------------------------------ */

/**
 * AdminDashboard — main admin overview page for WriteSpace.
 *
 * Loads session, posts, and users on mount. Displays KPI stat cards,
 * a 7-day posts chart, quick-action buttons, and a recent-posts table
 * with edit/delete row actions.
 */
function AdminDashboard() {
  const navigate = useNavigate();

  const [session, setSession] = useState(null);
  const [posts, setPosts] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    try {
      const currentSession = getSession();
      setSession(currentSession);

      const allPosts = getPosts();
      const allUsers = getUsers();

      setPosts(allPosts);
      setUsers(allUsers);
      setError(null);
    } catch (err) {
      setError('Failed to load dashboard data. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  /* ---- Computed stats ---- */
  const totalPosts = posts.length;
  const totalUsers = users.length + 1; // +1 for hard-coded admin
  const adminCount = users.filter((u) => u.role === 'admin').length + 1;
  const regularCount = users.filter((u) => u.role === 'user').length;

  /* ---- Recent posts (latest 5, sorted desc by createdAt) ---- */
  const recentPosts = [...posts]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
    .slice(0, 5);

  /**
   * Handle post deletion with confirmation.
   * @param {string} postId
   */
  const handleDelete = (postId) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this post? This action cannot be undone.'
    );
    if (!confirmed) return;

    deletePost(postId);
    setPosts((prev) => prev.filter((p) => p.id !== postId));
  };

  /**
   * Format an ISO date string to a human-readable locale string.
   * @param {string} isoString
   * @returns {string}
   */
  const formatDate = (isoString) => {
    try {
      return new Date(isoString).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });
    } catch {
      return isoString || '—';
    }
  };

  /* ---- Error state ---- */
  if (error) {
    return (
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div
          className="bg-red-50 border border-red-200 rounded-xl p-8 text-center"
          role="alert"
        >
          <p className="text-red-700 font-medium">{error}</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-4 inline-flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 transition-colors duration-150"
          >
            Retry
          </button>
        </div>
      </main>
    );
  }

  /* ---- Loading state ---- */
  if (loading) {
    return (
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-gray-200 rounded w-64" />
          <div className="h-5 bg-gray-200 rounded w-48" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="bg-white rounded-xl shadow-md p-6 h-28" />
            ))}
          </div>
        </div>
        <div aria-live="polite" className="sr-only">
          Loading dashboard data…
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-4 py-8">
      {/* ---- Page heading ---- */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
        {session && (
          <p className="mt-1 text-sm text-gray-500">
            Welcome back, {session.displayName}
          </p>
        )}
      </div>

      {/* ---- KPI Stat Cards ---- */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        role="region"
        aria-label="Dashboard statistics"
      >
        <StatCard
          title="Total Posts"
          value={totalPosts}
          icon={PostsIcon}
          color="bg-primary"
          trend={totalPosts > 0 ? 'up' : 'neutral'}
          trendLabel={totalPosts > 0 ? `${totalPosts} published` : 'No posts yet'}
        />
        <StatCard
          title="Total Users"
          value={totalUsers}
          icon={UsersIcon}
          color="bg-secondary"
          trend={totalUsers > 1 ? 'up' : 'neutral'}
          trendLabel={`${totalUsers} registered`}
        />
        <StatCard
          title="Admins"
          value={adminCount}
          icon={AdminsIcon}
          color="bg-violet-500"
          trend="neutral"
          trendLabel={`${adminCount} admin${adminCount !== 1 ? 's' : ''}`}
        />
        <StatCard
          title="Regular Users"
          value={regularCount}
          icon={RegularUsersIcon}
          color="bg-blue-500"
          trend={regularCount > 0 ? 'up' : 'neutral'}
          trendLabel={`${regularCount} user${regularCount !== 1 ? 's' : ''}`}
        />
      </div>

      {/* ---- Posts chart (7-day) ---- */}
      <PostsChart posts={posts} />

      {/* ---- Quick Actions ---- */}
      <section className="mt-8" aria-label="Quick actions">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Quick Actions
        </h2>
        <div className="flex flex-wrap gap-4">
          <button
            type="button"
            onClick={() => navigate('/write')}
            className="inline-flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-primary-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-colors duration-150 shadow-sm hover:shadow-md"
          >
            {PencilIcon}
            <span>Write New Post</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('/users')}
            className="inline-flex items-center gap-2 bg-secondary text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 transition-colors duration-150 shadow-sm hover:shadow-md"
          >
            {ManageUsersIcon}
            <span>Manage Users</span>
          </button>
        </div>
      </section>

      {/* ---- Recent Posts ---- */}
      <section className="mt-8" aria-label="Recent posts">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Recent Posts
        </h2>

        {recentPosts.length === 0 ? (
          /* Empty state */
          <div className="bg-white rounded-xl shadow-md p-10 text-center">
            {EmptyIcon}
            <p className="mt-4 text-gray-500 text-sm">
              No posts yet. Start writing to see them here.
            </p>
            <button
              type="button"
              onClick={() => navigate('/write')}
              className="mt-4 inline-flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-colors duration-150"
            >
              {PencilIcon}
              <span>Write your first post</span>
            </button>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th
                      scope="col"
                      className="px-4 py-3 font-semibold text-gray-700"
                    >
                      Title
                    </th>
                    <th
                      scope="col"
                      className="px-4 py-3 font-semibold text-gray-700"
                    >
                      Author
                    </th>
                    <th
                      scope="col"
                      className="px-4 py-3 font-semibold text-gray-700"
                    >
                      Date
                    </th>
                    <th
                      scope="col"
                      className="px-4 py-3 font-semibold text-gray-700 text-right"
                    >
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <>
                      <SkeletonRow />
                      <SkeletonRow />
                      <SkeletonRow />
                    </>
                  ) : (
                    recentPosts.map((post) => (
                      <tr
                        key={post.id}
                        className="border-b border-gray-100 last:border-b-0 hover:bg-gray-50 transition-colors duration-100"
                      >
                        <td className="px-4 py-3">
                          <Link
                            to={`/post/${post.id}`}
                            className="text-gray-900 font-medium hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 rounded transition-colors duration-150"
                          >
                            {post.title && post.title.length > 50
                              ? `${post.title.slice(0, 50)}…`
                              : post.title || 'Untitled'}
                          </Link>
                        </td>
                        <td className="px-4 py-3 text-gray-600">
                          {post.authorName || '—'}
                        </td>
                        <td className="px-4 py-3 text-gray-500 whitespace-nowrap">
                          {formatDate(post.createdAt)}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <div className="inline-flex items-center gap-2">
                            <Link
                              to={`/edit/${post.id}`}
                              className="inline-flex items-center gap-1 text-primary hover:text-primary-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 rounded px-2 py-1 text-xs font-medium transition-colors duration-150"
                              aria-label={`Edit post: ${post.title || 'Untitled'}`}
                            >
                              {EditIcon}
                              <span>Edit</span>
                            </Link>
                            <button
                              type="button"
                              onClick={() => handleDelete(post.id)}
                              className="inline-flex items-center gap-1 text-red-600 hover:text-red-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-1 rounded px-2 py-1 text-xs font-medium transition-colors duration-150"
                              aria-label={`Delete post: ${post.title || 'Untitled'}`}
                            >
                              {TrashIcon}
                              <span>Delete</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>

      {/* Live region for async status announcements */}
      <div aria-live="polite" className="sr-only" role="status" />
    </main>
  );
}

export default AdminDashboard;
