import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { login, getSession } from '../utils/auth';

/**
 * SVG icon for the WriteSpace brand (pen nib).
 */
const BrandIcon = (
  <svg
    className="w-10 h-10 text-indigo-600"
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
 * SVG alert icon for error messages.
 */
const AlertIcon = (
  <svg
    className="w-5 h-5 text-red-500 flex-shrink-0"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="8" x2="12" y2="12" />
    <line x1="12" y1="16" x2="12.01" y2="16" />
  </svg>
);

/**
 * Redirect helper based on user role.
 * @param {{role: string}} session
 * @param {Function} navigate
 */
function redirectByRole(session, navigate) {
  if (session.role === 'admin') {
    navigate('/admin', { replace: true });
  } else {
    navigate('/blogs', { replace: true });
  }
}

/**
 * LoginPage — full-page login form for WriteSpace.
 * Checks for an existing session on mount and redirects authenticated users.
 */
function LoginPage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const session = getSession();
    if (session) {
      redirectByRole(session, navigate);
    }
  }, [navigate]);

  /**
   * Handle form submission — authenticate and redirect or show error.
   * @param {React.FormEvent} e
   */
  function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!username.trim() || !password.trim()) {
      setError('Please enter both username and password.');
      return;
    }

    setLoading(true);

    const result = login(username.trim(), password);

    if (result.error) {
      setError(result.error);
      setLoading(false);
      return;
    }

    redirectByRole(result, navigate);
  }

  const errorId = 'login-error-msg';

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 to-purple-700 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md mx-auto bg-white rounded-2xl shadow-xl p-8">
        {/* Brand */}
        <div className="flex items-center justify-center gap-3 mb-2">
          {BrandIcon}
          <span className="text-2xl font-bold text-gray-900 tracking-tight">
            WriteSpace
          </span>
        </div>

        {/* Heading */}
        <h1 className="text-center text-xl font-semibold text-gray-700 mb-6">
          Welcome back
        </h1>

        {/* Error banner */}
        <div aria-live="assertive" className="mb-4">
          {error && (
            <div
              id={errorId}
              role="alert"
              className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg px-4 py-3 transition-colors duration-200"
            >
              {AlertIcon}
              <span>{error}</span>
            </div>
          )}
        </div>

        {/* Login form */}
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          {/* Username field */}
          <div>
            <label
              htmlFor="login-username"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Username <span className="text-red-500" aria-hidden="true">*</span>
            </label>
            <input
              id="login-username"
              type="text"
              autoComplete="username"
              aria-required="true"
              aria-invalid={error ? 'true' : undefined}
              aria-describedby={error ? errorId : undefined}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your username"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-shadow duration-200"
            />
          </div>

          {/* Password field */}
          <div>
            <label
              htmlFor="login-password"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Password <span className="text-red-500" aria-hidden="true">*</span>
            </label>
            <input
              id="login-password"
              type="password"
              autoComplete="current-password"
              aria-required="true"
              aria-invalid={error ? 'true' : undefined}
              aria-describedby={error ? errorId : undefined}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-shadow duration-200"
            />
          </div>

          {/* Submit button */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded-lg font-semibold text-white transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 ${
              loading
                ? 'bg-indigo-400 cursor-not-allowed'
                : 'bg-indigo-600 hover:bg-indigo-700'
            }`}
          >
            {loading ? 'Signing in…' : 'Sign In'}
          </button>
        </form>

        {/* Register link */}
        <p className="mt-6 text-center text-sm text-gray-600">
          Don&apos;t have an account?{' '}
          <Link
            to="/register"
            className="font-medium text-indigo-600 hover:text-indigo-500 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 rounded"
          >
            Register
          </Link>
        </p>

        {/* Demo hint */}
        <p className="mt-3 text-center text-xs text-gray-400">
          Demo: <span className="font-mono">admin</span> /{' '}
          <span className="font-mono">admin</span>
        </p>
      </div>
    </div>
  );
}

export default LoginPage;
