require('dotenv').config();
const Koa = require('koa');
const bodyParser = require('koa-bodyparser');
const cors = require('@koa/cors');
const helmet = require('koa-helmet');
const compress = require('koa-compress');
const logger = require('koa-logger');

const app = new Koa();

// Middleware
app.use(logger());
app.use(helmet());
app.use(compress());
app.use(cors({
  origin: process.env.CORS_ORIGIN || '*',
  credentials: true
}));
app.use(bodyParser());

// Error handling
app.use(async (ctx, next) => {
  try {
    await next();
  } catch (error) {
    console.error('Error:', error);
    
    ctx.status = error.status || 500;
    ctx.body = {
      error: error.message || 'Internal server error',
      ...(process.env.NODE_ENV === 'development' && { stack: error.stack })
    };
    
    ctx.app.emit('error', error, ctx);
  }
});

// Routes will be added here
app.use(async (ctx) => {
  ctx.body = {
    message: 'Social Media API',
    version: '1.0.0',
    status: 'running'
  };
});

const PORT = process.env.PORT || 3000;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
  });
}

module.exports = app;
