import PropTypes from 'prop-types';
import { Navigate } from 'react-router-dom';
import { getSession, isAdmin } from '../utils/auth';

/**
 * Route guard that redirects unauthenticated users to /login and
 * non-admin users to /blogs when the route requires the 'admin' role.
 *
 * @param {object} props
 * @param {React.ReactNode} props.children - The protected content to render.
 * @param {string} [props.role] - Optional required role (e.g. 'admin').
 * @returns {React.ReactNode}
 */
function ProtectedRoute({ children, role }) {
  const session = getSession();

  if (!session) {
    return <Navigate to="/login" replace />;
  }

  if (role === 'admin' && !isAdmin(session)) {
    return <Navigate to="/blogs" replace />;
  }

  return children;
}

ProtectedRoute.propTypes = {
  children: PropTypes.node.isRequired,
  role: PropTypes.string,
};

ProtectedRoute.defaultProps = {
  role: undefined,
};

export default ProtectedRoute;
