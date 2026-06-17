import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getSession, logout, isAdmin } from '../utils/auth';
import Avatar from './Avatar';

/**
 * Nav link style lookup — keeps desktop and mobile link styles consistent.
 */
const LINK_STYLES = {
  desktop:
    'text-gray-600 hover:text-indigo-600 transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 rounded px-3 py-2 text-sm font-medium',
  mobile:
    'block px-3 py-2 rounded-md text-gray-600 hover:text-indigo-600 hover:bg-gray-50 transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 text-sm font-medium',
};

/**
 * Navbar — sticky top navigation bar for authenticated users.
 * Displays the WriteSpace brand, navigation links, admin-only links,
 * user avatar with display name, and a logout button.
 * Collapses into a hamburger-driven dropdown on mobile viewports.
 */
function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const session = getSession();

  const handleLogout = () => {
    logout();
    setMobileMenuOpen(false);
    navigate('/');
  };

  const closeMobileMenu = () => setMobileMenuOpen(false);

  const adminUser = isAdmin(session);
  const displayName = session?.displayName || 'User';
  const role = session?.role || 'user';

  return (
    <nav
      className="sticky top-0 z-50 bg-white shadow-sm"
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        {/* Brand */}
        <Link
          to="/blogs"
          className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 rounded"
          aria-label="WriteSpace home"
        >
          WriteSpace
        </Link>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-1">
          <Link to="/blogs" className={LINK_STYLES.desktop}>
            Blogs
          </Link>
          <Link to="/write" className={LINK_STYLES.desktop}>
            Write
          </Link>
          {adminUser && (
            <>
              <Link to="/admin" className={LINK_STYLES.desktop}>
                Dashboard
              </Link>
              <Link to="/users" className={LINK_STYLES.desktop}>
                Users
              </Link>
            </>
          )}
        </div>

        {/* Desktop right section: Avatar + name + logout */}
        <div className="hidden md:flex items-center gap-3">
          <Avatar role={role} size="sm" />
          <span className="text-sm font-medium text-gray-700 truncate max-w-[120px]">
            {displayName}
          </span>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-red-600 transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 rounded px-2 py-1"
            aria-label="Log out"
          >
            {/* Logout SVG icon */}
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
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            Logout
          </button>
        </div>

        {/* Mobile hamburger button */}
        <button
          type="button"
          className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:text-indigo-600 hover:bg-gray-100 transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
          aria-expanded={mobileMenuOpen}
          aria-controls="auth-mobile-menu"
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
        >
          {mobileMenuOpen ? (
            /* Close (X) icon */
            <svg
              className="h-6 w-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            /* Hamburger (3-line) icon */
            <svg
              className="h-6 w-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile dropdown menu */}
      {mobileMenuOpen && (
        <div
          id="auth-mobile-menu"
          className="md:hidden border-t border-gray-100 bg-white shadow-sm"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col gap-1">
            {/* User info row */}
            <div className="flex items-center gap-3 px-3 py-2 mb-1 border-b border-gray-100 pb-3">
              <Avatar role={role} size="sm" />
              <span className="text-sm font-medium text-gray-700 truncate">
                {displayName}
              </span>
            </div>

            {/* Nav links */}
            <Link
              to="/blogs"
              className={LINK_STYLES.mobile}
              onClick={closeMobileMenu}
            >
              Blogs
            </Link>
            <Link
              to="/write"
              className={LINK_STYLES.mobile}
              onClick={closeMobileMenu}
            >
              Write
            </Link>
            {adminUser && (
              <>
                <Link
                  to="/admin"
                  className={LINK_STYLES.mobile}
                  onClick={closeMobileMenu}
                >
                  Dashboard
                </Link>
                <Link
                  to="/users"
                  className={LINK_STYLES.mobile}
                  onClick={closeMobileMenu}
                >
                  Users
                </Link>
              </>
            )}

            {/* Logout */}
            <button
              type="button"
              onClick={handleLogout}
              className="flex items-center gap-2 w-full text-left px-3 py-2 rounded-md text-sm font-medium text-red-600 hover:bg-red-50 transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 mt-1 border-t border-gray-100 pt-3"
              aria-label="Log out"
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
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
              Logout
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
