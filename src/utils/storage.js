const POSTS_KEY = 'writespace_posts';
const USERS_KEY = 'writespace_users';
const SESSION_KEY = 'writespace_session';

/**
 * Retrieve all posts from localStorage.
 * @returns {Array<{id: string, title: string, content: string, createdAt: string, authorId: string, authorName: string}>} Post array, or [] on error.
 */
export function getPosts() {
  try {
    const raw = localStorage.getItem(POSTS_KEY);
    if (raw === null) {
      return [];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/**
 * Add a post to localStorage. Caller provides the complete post object (including id).
 * @param {{id: string, title: string, content: string, createdAt: string, authorId: string, authorName: string}} post
 * @returns {void}
 */
export function addPost(post) {
  try {
    const posts = getPosts();
    posts.push(post);
    localStorage.setItem(POSTS_KEY, JSON.stringify(posts));
  } catch {
    // Gracefully handle storage errors (e.g. quota exceeded)
  }
}

/**
 * Update an existing post by id, merging the provided updates.
 * @param {string} postId
 * @param {Partial<{title: string, content: string, createdAt: string, authorId: string, authorName: string}>} updates
 * @returns {void}
 */
export function updatePost(postId, updates) {
  try {
    const posts = getPosts();
    const index = posts.findIndex((p) => p.id === postId);
    if (index === -1) {
      return;
    }
    posts[index] = { ...posts[index], ...updates };
    localStorage.setItem(POSTS_KEY, JSON.stringify(posts));
  } catch {
    // Gracefully handle storage errors
  }
}

/**
 * Delete a post by id.
 * @param {string} postId
 * @returns {void}
 */
export function deletePost(postId) {
  try {
    const posts = getPosts();
    const filtered = posts.filter((p) => p.id !== postId);
    localStorage.setItem(POSTS_KEY, JSON.stringify(filtered));
  } catch {
    // Gracefully handle storage errors
  }
}

/**
 * Retrieve all users from localStorage.
 * @returns {Array<{id: string, displayName: string, username: string, password: string, role: string, createdAt: string}>} User array, or [] on error.
 */
export function getUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    if (raw === null) {
      return [];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/**
 * Add a user to localStorage. Caller provides the complete user object.
 * @param {{id: string, displayName: string, username: string, password: string, role: string, createdAt: string}} user
 * @returns {void}
 */
export function addUser(user) {
  try {
    const users = getUsers();
    users.push(user);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  } catch {
    // Gracefully handle storage errors
  }
}

/**
 * Update an existing user by id, merging the provided updates.
 * @param {string} userId
 * @param {Partial<{displayName: string, username: string, password: string, role: string, createdAt: string}>} updates
 * @returns {void}
 */
export function updateUser(userId, updates) {
  try {
    const users = getUsers();
    const index = users.findIndex((u) => u.id === userId);
    if (index === -1) {
      return;
    }
    users[index] = { ...users[index], ...updates };
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  } catch {
    // Gracefully handle storage errors
  }
}

/**
 * Delete a user by id.
 * @param {string} userId
 * @returns {void}
 */
export function deleteUser(userId) {
  try {
    const users = getUsers();
    const filtered = users.filter((u) => u.id !== userId);
    localStorage.setItem(USERS_KEY, JSON.stringify(filtered));
  } catch {
    // Gracefully handle storage errors
  }
}

/**
 * Retrieve the current session from localStorage.
 * @returns {{userId: string, username: string, displayName: string, role: string}|null} Session object, or null if none/error.
 */
export function getSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (raw === null) {
      return null;
    }
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

/**
 * Save a session to localStorage.
 * @param {{userId: string, username: string, displayName: string, role: string}} session
 * @returns {void}
 */
export function setSession(session) {
  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  } catch {
    // Gracefully handle storage errors
  }
}

/**
 * Clear the current session from localStorage.
 * @returns {void}
 */
export function clearSession() {
  try {
    localStorage.removeItem(SESSION_KEY);
  } catch {
    // Gracefully handle storage errors
  }
}
