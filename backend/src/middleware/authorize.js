const { ForbiddenError, UnauthorizedError } = require('../utils/errors');

/**
 * Authorization middleware
 * Checks if user has required role
 * @param  {...string} allowedRoles - Roles that are allowed
 */
function authorize(...allowedRoles) {
  return async (ctx, next) => {
    const user = ctx.state.user;
    
    if (!user) {
      throw new UnauthorizedError('Authentication required');
    }
    
    if (!allowedRoles.includes(user.role)) {
      throw new ForbiddenError(`Access denied - Requires one of: ${allowedRoles.join(', ')}`);
    }
    
    await next();
  };
}

module.exports = authorize;
