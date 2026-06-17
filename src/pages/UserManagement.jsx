import React, { useState, useEffect } from 'react';
import UserRow from '../components/UserRow';
import { getUsers, addUser, deleteUser } from '../utils/storage';
import { getSession } from '../utils/auth';

/**
 * Hard-coded admin entry displayed at the top of the users list.
 */
const ADMIN_USER = {
  id: 'admin',
  displayName: 'Admin',
  username: 'admin',
  password: '***',
  role: 'admin',
  createdAt: 'N/A',
};

/**
 * Initial (empty) state for the create-user form.
 */
const EMPTY_FORM = {
  displayName: '',
  username: '',
  password: '',
  confirmPassword: '',
  role: 'user',
};

/* ------------------------------------------------------------------ */
/*  SVG Icons (24×24, stroke="currentColor", aria-hidden)             */
/* ------------------------------------------------------------------ */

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

const PlusIcon = (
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
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const ChevronDownIcon = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="w-5 h-5 transition-transform duration-200"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

const CheckIcon = (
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
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const AlertIcon = (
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
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="8" x2="12" y2="12" />
    <line x1="12" y1="16" x2="12.01" y2="16" />
  </svg>
);

/* ------------------------------------------------------------------ */
/*  Helpers                                                           */
/* ------------------------------------------------------------------ */

/**
 * Validate the create-user form fields.
 * @param {typeof EMPTY_FORM} form
 * @param {Array<{username: string}>} existingUsers
 * @returns {Record<string, string>} errors keyed by field name
 */
function validateForm(form, existingUsers) {
  const errors = {};

  if (!form.displayName.trim()) {
    errors.displayName = 'Display name is required.';
  }

  if (!form.username.trim()) {
    errors.username = 'Username is required.';
  } else if (form.username.trim().toLowerCase() === 'admin') {
    errors.username = 'Username "admin" is reserved.';
  } else if (existingUsers.some((u) => u.username === form.username.trim())) {
    errors.username = 'Username is already taken.';
  }

  if (!form.password) {
    errors.password = 'Password is required.';
  } else if (form.password.length < 3) {
    errors.password = 'Password must be at least 3 characters.';
  }

  if (!form.confirmPassword) {
    errors.confirmPassword = 'Please confirm your password.';
  } else if (form.password !== form.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match.';
  }

  return errors;
}

/* ------------------------------------------------------------------ */
/*  Component                                                         */
/* ------------------------------------------------------------------ */

/**
 * UserManagement — admin page for listing, creating, and deleting users.
 * @returns {JSX.Element}
 */
function UserManagement() {
  const [session, setSession] = useState(null);
  const [users, setUsers] = useState([]);
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState({ ...EMPTY_FORM });
  const [errors, setErrors] = useState({});
  const [successMsg, setSuccessMsg] = useState('');

  /* ---------- Load session & users on mount ---------- */
  useEffect(() => {
    try {
      const currentSession = getSession();
      setSession(currentSession);
    } catch {
      setSession(null);
    }
    refreshUsers();
  }, []);

  function refreshUsers() {
    try {
      setUsers(getUsers());
    } catch {
      setUsers([]);
    }
  }

  /* ---------- Display list: admin + stored users ---------- */
  const displayUsers = [ADMIN_USER, ...users];

  /* ---------- Form handlers ---------- */
  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear field error on change
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
    if (successMsg) setSuccessMsg('');
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSuccessMsg('');

    const validationErrors = validateForm(form, users);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const newUser = {
      id: crypto.randomUUID(),
      displayName: form.displayName.trim(),
      username: form.username.trim(),
      password: form.password,
      role: form.role,
      createdAt: new Date().toISOString(),
    };

    try {
      addUser(newUser);
      refreshUsers();
      setForm({ ...EMPTY_FORM });
      setErrors({});
      setSuccessMsg(`User "${newUser.displayName}" created successfully.`);
    } catch {
      setErrors({ _form: 'Failed to create user. Please try again.' });
    }
  }

  function handleReset() {
    setForm({ ...EMPTY_FORM });
    setErrors({});
    setSuccessMsg('');
  }

  /* ---------- Delete handler ---------- */
  function handleDelete(userId) {
    try {
      deleteUser(userId);
      refreshUsers();
    } catch {
      // Silently handle — storage util already guards
    }
  }

  /* ---------- Render helpers ---------- */

  /**
   * Render a labelled form field with error state.
   */
  function renderField(id, label, type, name, placeholder) {
    const hasError = Boolean(errors[name]);
    const errorId = `${id}-error`;

    return (
      <div className="flex flex-col gap-1">
        <label htmlFor={id} className="text-sm font-medium text-gray-700">
          {label}
          <span className="text-red-500 ml-0.5" aria-hidden="true">*</span>
        </label>
        <input
          id={id}
          name={name}
          type={type}
          value={form[name]}
          onChange={handleChange}
          placeholder={placeholder}
          aria-required="true"
          aria-invalid={hasError ? 'true' : undefined}
          aria-describedby={hasError ? errorId : undefined}
          className={`w-full rounded-lg border px-3 py-2 text-sm transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-offset-1 ${
            hasError
              ? 'border-red-400 focus:ring-red-400'
              : 'border-gray-300 focus:ring-primary focus:border-primary'
          }`}
        />
        {hasError && (
          <p id={errorId} role="alert" className="text-xs text-red-600 flex items-center gap-1">
            {AlertIcon}
            {errors[name]}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* ---- Header ---- */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-indigo-100 text-primary">
            {UsersIcon}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">User Management</h1>
            <p className="text-sm text-gray-500">Manage all WriteSpace accounts</p>
          </div>
        </div>

        {/* User count badge */}
        <span
          role="status"
          className="inline-flex items-center gap-1.5 bg-indigo-100 text-primary px-3 py-1 rounded-full text-sm font-medium"
        >
          {UsersIcon}
          <span>{displayUsers.length} user{displayUsers.length !== 1 ? 's' : ''}</span>
        </span>
      </div>

      {/* ---- Create User Section ---- */}
      <div className="bg-white rounded-xl shadow-md mb-8 transition-shadow duration-200 hover:shadow-lg">
        {/* Toggle header */}
        <button
          type="button"
          onClick={() => setFormOpen((prev) => !prev)}
          aria-expanded={formOpen}
          aria-controls="create-user-form"
          className="w-full flex items-center justify-between px-6 py-4 text-left focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-xl transition-colors duration-150 hover:bg-gray-50"
        >
          <span className="flex items-center gap-2 text-lg font-semibold text-gray-900">
            <span className="text-primary">{PlusIcon}</span>
            Create New User
          </span>
          <span
            className={`text-gray-400 transition-transform duration-200 ${
              formOpen ? 'rotate-180' : ''
            }`}
          >
            {ChevronDownIcon}
          </span>
        </button>

        {/* Collapsible form body */}
        {formOpen && (
          <div id="create-user-form" className="px-6 pb-6">
            <hr className="border-gray-100 mb-6" />

            {/* Form-level error */}
            {errors._form && (
              <div
                role="alert"
                className="mb-4 flex items-center gap-2 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700"
              >
                {AlertIcon}
                {errors._form}
              </div>
            )}

            {/* Success message */}
            {successMsg && (
              <div
                aria-live="polite"
                className="mb-4 flex items-center gap-2 rounded-lg bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-700"
              >
                {CheckIcon}
                {successMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                {renderField('create-displayName', 'Display Name', 'text', 'displayName', 'John Doe')}
                {renderField('create-username', 'Username', 'text', 'username', 'johndoe')}
                {renderField('create-password', 'Password', 'password', 'password', '••••••••')}
                {renderField('create-confirmPassword', 'Confirm Password', 'password', 'confirmPassword', '••••••••')}

                {/* Role select */}
                <div className="flex flex-col gap-1">
                  <label htmlFor="create-role" className="text-sm font-medium text-gray-700">
                    Role
                    <span className="text-red-500 ml-0.5" aria-hidden="true">*</span>
                  </label>
                  <select
                    id="create-role"
                    name="role"
                    value={form.role}
                    onChange={handleChange}
                    aria-required="true"
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm bg-white transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-1 focus:border-primary"
                  >
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 bg-primary text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors duration-150 hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                >
                  {PlusIcon}
                  Create User
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg text-sm font-medium text-gray-600 bg-gray-100 transition-colors duration-150 hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2"
                >
                  Reset
                </button>
              </div>
            </form>
          </div>
        )}
      </div>

      {/* ---- Users List ---- */}
      <section aria-label="Users list">
        {displayUsers.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <div className="flex justify-center mb-4">{UsersIcon}</div>
            <p className="text-lg font-medium">No users found</p>
            <p className="text-sm">Create a new user to get started.</p>
          </div>
        ) : (
          <div className="space-y-4" aria-live="polite">
            {displayUsers.map((user) => (
              <UserRow
                key={user.id}
                user={user}
                onDelete={handleDelete}
                currentSession={session}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default UserManagement;
