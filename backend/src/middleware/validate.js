const { ValidationError } = require('../utils/errors');

/**
 * Validation middleware factory
 * @param {Object} schema - Joi validation schema
 * @param {String} source - Where to get data from: 'body', 'query', 'params'
 */
function validate(schema, source = 'body') {
  return async (ctx, next) => {
    try {
      const data = source === 'body' ? ctx.request.body :
                   source === 'query' ? ctx.query :
                   source === 'params' ? ctx.params :
                   ctx.request.body;

      const validated = await schema.validateAsync(data, {
        abortEarly: false,
        stripUnknown: true
      });

      // Replace the data with validated data
      if (source === 'body') {
        ctx.request.body = validated;
      } else if (source === 'query') {
        ctx.query = validated;
      } else if (source === 'params') {
        ctx.params = validated;
      }

      await next();
    } catch (error) {
      if (error.isJoi) {
        const details = error.details.map(d => ({
          field: d.path.join('.'),
          message: d.message
        }));
        throw new ValidationError(details);
      }
      throw error;
    }
  };
}

module.exports = validate;
