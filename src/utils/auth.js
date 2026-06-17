import { getUsers, addUser, setSession, clearSession } from './storage.js';

/**
 * Authenticate a user by username and password.
 * @param {string} username
 * @param {string} password
 * @returns {{userId: string, username: string, displayName: string, role: string}|{error: string}} Session object on success, or error object.
 */
export function login(username, password) {
  if (username === 'admin' && password === 'admin') {
    const session = {
      userId: 'admin',
      username: 'admin',
      displayName: 'Admin',
      role: 'admin',
    };
    setSession(session);
    return session;
  }

  const users = getUsers();
  const user = users.find(
    (u) => u.username === username && u.password === password
  );

  if (user) {
    const session = {
      userId: user.id,
      username: user.username,
      displayName: user.displayName,
      role: user.role,
    };
    setSession(session);
    return session;
  }

  return { error: 'Invalid username or password' };
}

/**
 * Register a new user.
 * @param {string} displayName
 * @param {string} username
 * @param {string} password
 * @returns {{userId: string, username: string, displayName: string, role: string}|{error: string}} Session object on success, or error object.
 */
export function register(displayName, username, password) {
  if (!displayName || !username || !password) {
    return { error: 'All fields are required' };
  }

  if (username === 'admin') {
    return { error: 'Username already taken' };
  }

  const users = getUsers();
  const existing = users.find((u) => u.username === username);
  if (existing) {
    return { error: 'Username already taken' };
  }

  const user = {
    id: crypto.randomUUID(),
    displayName,
    username,
    password,
    role: 'user',
    createdAt: new Date().toISOString(),
  };

  addUser(user);

  const session = {
    userId: user.id,
    username: user.username,
    displayName: user.displayName,
    role: user.role,
  };
  setSession(session);
  return session;
}

/**
 * Log out the current user by clearing the session.
 * @returns {void}
 */
export function logout() {
  clearSession();
}

/**
 * Check whether the given session belongs to an admin.
 * @param {{role: string}|null|undefined} session
 * @returns {boolean}
 */
export function isAdmin(session) {
  return session?.role === 'admin';
}

/**
 * Check whether the given session user is the owner of the given post.
 * @param {{userId: string}|null|undefined} session
 * @param {{authorId: string}|null|undefined} post
 * @returns {boolean}
 */
export function isOwner(session, post) {
  return session?.userId === post?.authorId;
}

export { getSession } from './storage.js';
