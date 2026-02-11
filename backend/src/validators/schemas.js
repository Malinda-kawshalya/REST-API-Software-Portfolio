const Joi = require('joi');

// User schemas
const registerSchema = Joi.object({
  username: Joi.string()
    .alphanum()
    .min(3)
    .max(30)
    .required()
    .messages({
      'string.alphanum': 'Username must contain only letters and numbers',
      'string.min': 'Username must be at least 3 characters',
      'string.max': 'Username cannot exceed 30 characters'
    }),
  email: Joi.string()
    .email()
    .required()
    .messages({
      'string.email': 'Please provide a valid email address'
    }),
  password: Joi.string()
    .min(8)
    .pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .required()
    .messages({
      'string.min': 'Password must be at least 8 characters',
      'string.pattern.base': 'Password must contain at least one uppercase letter, one lowercase letter, and one number'
    }),
  full_name: Joi.string().max(100).allow(''),
  bio: Joi.string().max(500).allow('')
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
});

const updateUserSchema = Joi.object({
  username: Joi.string().alphanum().min(3).max(30),
  email: Joi.string().email(),
  full_name: Joi.string().max(100).allow(''),
  bio: Joi.string().max(500).allow(''),
  avatar_url: Joi.string().uri().allow('')
});

// Post schemas
const createPostSchema = Joi.object({
  title: Joi.string()
    .min(1)
    .max(255)
    .required()
    .messages({
      'string.empty': 'Title is required',
      'string.max': 'Title cannot exceed 255 characters'
    }),
  content: Joi.string()
    .min(1)
    .required()
    .messages({
      'string.empty': 'Content is required'
    }),
  image_url: Joi.string().uri().allow(''),
  status: Joi.string().valid('draft', 'published', 'archived').default('published')
});

const updatePostSchema = Joi.object({
  title: Joi.string().min(1).max(255),
  content: Joi.string().min(1),
  image_url: Joi.string().uri().allow(''),
  status: Joi.string().valid('draft', 'published', 'archived')
}).min(1);

// Comment schemas
const createCommentSchema = Joi.object({
  content: Joi.string()
    .min(1)
    .max(1000)
    .required()
    .messages({
      'string.empty': 'Comment content is required',
      'string.max': 'Comment cannot exceed 1000 characters'
    })
});

const updateCommentSchema = Joi.object({
  content: Joi.string().min(1).max(1000).required()
});

// Query parameter schemas
const paginationSchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(10)
});

const postQuerySchema = Joi.object({
  user_id: Joi.number().integer().min(1),
  status: Joi.string().valid('draft', 'published', 'archived'),
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(10)
});

// ID parameter schema
const idParamSchema = Joi.object({
  id: Joi.number().integer().min(1).required()
});

module.exports = {
  registerSchema,
  loginSchema,
  updateUserSchema,
  createPostSchema,
  updatePostSchema,
  createCommentSchema,
  updateCommentSchema,
  paginationSchema,
  postQuerySchema,
  idParamSchema
};
