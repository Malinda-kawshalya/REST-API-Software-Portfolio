const { verifyToken } = require('../config/jwt');
const { UnauthorizedError } = require('../utils/errors');

/**
 * Authentication middleware
 * Verifies JWT token from Authorization header
 */
async function authenticate(ctx, next) {
  const authHeader = ctx.headers.authorization;
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw new UnauthorizedError('Authentication required - No token provided');
  }
  
  const token = authHeader.split(' ')[1];
  const decoded = verifyToken(token);
  
  if (!decoded) {
    throw new UnauthorizedError('Invalid or expired token');
  }
  
  // Attach user to context state
  ctx.state.user = decoded;
  await next();
}

module.exports = authenticate;
