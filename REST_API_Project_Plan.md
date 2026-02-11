# REST API Software Portfolio - Comprehensive Project Plan

## Executive Summary

**Project:** REST API Software Portfolio  
**Module:** 6005CMD - Web API Development  
**Due Date:** March 30, 2026  
**Total Credits:** 20  
**Required Word Count:** 2000 words (feasibility report)  
**Pass Mark:** 40%

This document provides a complete analysis and project plan for developing a RESTful API full-stack application with automated testing, security features, and comprehensive documentation.

---

## 1. PROJECT OVERVIEW

### 1.1 Core Objective
Develop a complete REST API solution including:
- Backend: Node.js RESTful API using Koa framework
- Database: MySQL
- Frontend: Vue.js Single Page Application (SPA)
- Documentation: OpenAPI Specification (OAS)
- Testing: Automated API endpoint tests
- Security: Authentication and authorization
- Demo: 10-minute video demonstration

### 1.2 Deliverables Summary

| Deliverable | Format | Location |
|------------|--------|----------|
| Feasibility Report | Document (2000 words) | Aula HandIn |
| API Documentation (OAS) | Appendix in document | Aula HandIn |
| Source Code | Git Repository | Coventry University GitHub |
| API Server | Node.js/Koa application | GitHub Repository |
| Frontend Client | Vue.js SPA | GitHub Repository |
| API Tests | Automated test suite | GitHub Repository |
| Demo Video | 10-minute narrated video | Aula HandIn |

---

## 2. DETAILED PROJECT REQUIREMENTS ANALYSIS

### 2.1 Feasibility Report Requirements (20% of grade)

#### Content Structure:
1. **Introduction**
   - Brief overview of the project
   - Context of the client's needs
   - Document purpose and scope

2. **API Architecture Comparison**
   - Define RESTful API architecture
   - Compare with at least one other HTTP-based API style (e.g., GraphQL, SOAP, RPC)
   - Critical evaluation in context of client requirements
   - Include:
     - Strengths and weaknesses
     - Scalability considerations
     - Development complexity
     - Performance characteristics
     - Use case suitability

3. **Solution Recommendation**
   - Clear justification for REST architecture
   - Rationale for Koa Node.js framework
   - MySQL database justification
   - Vue.js frontend selection reasoning
   - Must tie back to client's specific requirements

4. **Software Architecture Design**
   - System architecture diagram showing:
     - Client layer (Vue.js SPA)
     - API layer (Koa middleware stack)
     - Database layer (MySQL)
     - Authentication/authorization flow
     - Data flow between components
   - Technology stack diagram
   - API endpoint structure overview

5. **Conclusion**
   - Summary of recommendations
   - Expected outcomes
   - Risk mitigation strategies

6. **References**
   - Academic and industry sources
   - Technical documentation
   - Best practices guides
   - Proper citation format

### 2.2 API Design Requirements (10% of grade)

**Richardson Maturity Model Levels:**

| Level | Requirements | Grade Band |
|-------|-------------|------------|
| Stage 1 | Correct HTTP methods, collections, resources, status codes, OAS documentation | 40-49% (Third) |
| Stage 2 | JSON API compliance, OAS with descriptions/examples | 50-69% (2:2, 2:1) |
| Stage 3 | Full HATEOAS, complete navigation, comprehensive OAS | 70-100% (First) |

**Key Design Elements:**
- RESTful resource naming conventions
- Proper HTTP verb usage (GET, POST, PUT, DELETE, PATCH)
- Appropriate status codes (200, 201, 204, 400, 401, 403, 404, 500, etc.)
- JSON data format
- Hypermedia links (for Level 3)
- Versioning strategy
- Error handling patterns

### 2.3 API Feature Implementation (20% of grade)

**Resource Requirements by Grade:**

| Grade Band | Minimum Resources | Additional Requirements |
|-----------|------------------|-------------------------|
| Third (40-49%) | 1 resource/collection (+ users) | Basic CRUD operations |
| Lower Second (50-59%) | 2 related resources (+ users) | Body data validation |
| Upper Second (60-69%) | 3 related resources (+ users) | Validation + bandwidth management (compression/caching/conditional requests) |
| First (70-100%) | 3+ related resources (+ users) | Multiple middleware layers, ETags, logging, monitoring, data loss prevention |

**Example Resource Structures:**

For Social Media Platform:
- Users (authentication resource)
- Posts (main content)
- Comments (related to posts)
- Likes (related to posts/comments)
- Followers (user relationships)

**Middleware Requirements (First Class):**
- Request/response logging
- Compression (gzip)
- Conditional requests (ETags, Last-Modified)
- Caching headers (Cache-Control, Expires)
- Rate limiting
- Error handling
- Request validation
- Response formatting
- CORS handling

### 2.4 Security, Authentication & Authorization (20% of grade)

**Security Progression by Grade:**

| Grade Band | Requirements |
|-----------|-------------|
| Fail (0-39%) | No password hashing, minimal security |
| Third (40-49%) | Route protection attempt, HTTP Basic Auth attempt (no authorization) |
| Lower Second (50-59%) | HTTP Basic Auth with role checking, CORS headers, route protection |
| Upper Second (60-69%) | API keys or JWT authentication, role-based authorization on all routes |
| First (70-100%) | JWT with scopes, full RBAC, security logging |

**Security Checklist:**
- [ ] Password hashing (bcrypt, argon2)
- [ ] Authentication middleware
- [ ] Authorization middleware (role-based)
- [ ] JWT token generation and validation
- [ ] Token refresh mechanism
- [ ] CORS configuration
- [ ] Rate limiting
- [ ] Input sanitization
- [ ] SQL injection prevention (parameterized queries)
- [ ] XSS protection
- [ ] HTTPS enforcement
- [ ] Security headers (Helmet.js)
- [ ] Audit logging for sensitive operations

### 2.5 API Testing Requirements (10% of grade)

**Test Coverage by Grade:**

| Grade Band | Test Requirements |
|-----------|------------------|
| Fail (0-39%) | No tests or non-functional tests |
| Third (40-49%) | Basic CRUD tests for implemented routes |
| Lower Second (50-59%) | Authentication checks, response code verification |
| Upper Second (60-69%) | Authorization checks, invalid request handling |
| First (70-100%) | Comprehensive suite covering all endpoints, headers, edge cases, error scenarios |

**Testing Framework Options:**
- Jest
- Mocha + Chai
- Supertest (for HTTP assertions)

**Test Categories:**
1. **Endpoint Tests**
   - GET requests (single resource, collections, filtering, pagination)
   - POST requests (create resources, validation)
   - PUT/PATCH requests (updates, partial updates)
   - DELETE requests (resource removal)

2. **Authentication Tests**
   - Successful login
   - Failed login (wrong credentials)
   - Token generation
   - Token expiration
   - Logout

3. **Authorization Tests**
   - Access control for different roles
   - Unauthorized access attempts
   - Resource ownership verification

4. **Validation Tests**
   - Invalid data formats
   - Missing required fields
   - Data type mismatches
   - Boundary conditions

5. **Error Handling Tests**
   - 404 Not Found
   - 400 Bad Request
   - 401 Unauthorized
   - 403 Forbidden
   - 500 Internal Server Error

6. **Header Tests**
   - Content-Type verification
   - CORS headers
   - Cache headers
   - ETag generation and validation

### 2.6 Client Functionality Requirements (20% of grade)

**Frontend Requirements by Grade:**

| Grade Band | Requirements |
|-----------|-------------|
| Fail (0-39%) | Non-functional client or no realistic data |
| Third (40-49%) | Working client managing 1 API resource |
| Lower Second (50-59%) | Client managing 2 related API resources |
| Upper Second (60-69%) | SPA managing 3 related API resources |
| First (70-100%) | SPA managing 3+ resources, header-based decoupling |

**Vue.js SPA Features:**
- Single Page Application architecture
- Vue Router for navigation
- Vuex for state management (optional but recommended)
- Component-based architecture
- Responsive design
- Form validation
- Error handling and user feedback
- Loading states
- Authentication UI (login/register/logout)
- Role-based UI rendering
- CRUD interfaces for each resource

---

## 3. PROJECT SELECTION & SCOPING

### 3.1 Available Project Options

**Recommended Projects (by complexity):**

**Beginner-Friendly:**
1. Recipe Search and Management API
   - Resources: recipes, ingredients, meal plans, user favorites
   - Clear data relationships
   - Straightforward CRUD operations

2. Job Listing and Application API
   - Resources: jobs, companies, applications, user profiles
   - Real-world relevance
   - Clear authorization needs (job seekers vs. employers)

**Moderate Complexity:**
3. Social Media Platform API
   - Resources: users, posts, comments, likes, followers
   - Good for demonstrating relationships
   - Engaging for demonstrations

4. E-commerce Platform API
   - Resources: products, categories, orders, cart, reviews
   - Business logic complexity
   - Multiple user roles (customer, admin, vendor)

5. Fitness and Wellness Tracking API
   - Resources: exercises, nutrition, workouts, progress, goals
   - Time-series data opportunities
   - Personal dashboard potential

**Advanced Options:**
6. Calendar and Scheduling API
   - Resources: events, reminders, attendees, recurring events
   - Complex time-based logic
   - Conflict detection

7. Real Estate Listings API
   - Resources: properties, agents, viewings, offers
   - Geolocation features
   - Image handling

### 3.2 Project Selection Criteria

**Evaluation Matrix:**

| Criterion | Weight | Considerations |
|-----------|--------|----------------|
| Clarity of Resources | 25% | Are relationships clear? Easy to model? |
| Demonstration Potential | 20% | Will it look good in video demo? |
| Technical Complexity | 20% | Appropriate for skill level? |
| Data Modeling | 15% | MySQL schema straightforward? |
| Real-world Relevance | 10% | Interesting to potential employers? |
| Personal Interest | 10% | Will you stay motivated? |

**Decision Framework:**
1. Can you identify 4+ clear resources (including users)?
2. Do resources have clear relationships (one-to-many, many-to-many)?
3. Can you populate realistic test data?
4. Is the domain familiar enough to implement business logic?
5. Will it showcase your technical abilities effectively?

### 3.3 Scope Definition Template

**For Selected Project:**

**Project Name:** [Your Choice]

**Primary Resources:**
1. Users (authentication, profiles)
2. [Resource 2] - Description
3. [Resource 3] - Description
4. [Resource 4] - Description

**Resource Relationships:**
- User → [Resource 2]: one-to-many
- [Resource 2] → [Resource 3]: one-to-many
- [Resource 2] ↔ [Resource 4]: many-to-many

**API Endpoints (minimum):**
- Authentication: POST /auth/login, POST /auth/register, POST /auth/logout
- Users: GET /users/:id, PUT /users/:id, DELETE /users/:id
- [Resource 2]: Full CRUD (5 endpoints minimum)
- [Resource 3]: Full CRUD (5 endpoints minimum)
- [Resource 4]: Full CRUD (5 endpoints minimum)

**Authorization Roles:**
- Guest (unauthenticated)
- User (authenticated, basic access)
- [Premium/Power User] (enhanced features)
- Admin (full system access)

---

## 4. TECHNICAL STACK DETAILED ANALYSIS

### 4.1 Backend: Node.js with Koa Framework

**Why Koa?**
- Lightweight and modular
- Modern async/await support
- Excellent middleware composition
- Created by Express.js team (next generation)
- Better error handling than Express
- No bundled middleware (you choose what you need)

**Koa Core Concepts:**
```javascript
const Koa = require('koa');
const app = new Koa();

// Context (ctx) object contains request and response
app.use(async (ctx, next) => {
  // Middleware logic
  await next(); // Call next middleware
  // Post-processing
});
```

**Essential Koa Middleware:**
- `@koa/router` - Routing
- `koa-bodyparser` - Parse JSON request bodies
- `@koa/cors` - CORS handling
- `koa-helmet` - Security headers
- `koa-compress` - Response compression
- `koa-jwt` - JWT authentication
- `koa-logger` - Request logging
- `koa-static` - Static file serving (optional)

**Recommended Project Structure:**
```
backend/
├── src/
│   ├── config/
│   │   ├── database.js
│   │   ├── jwt.js
│   │   └── config.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Resource2.js
│   │   └── Resource3.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── userController.js
│   │   └── resource2Controller.js
│   ├── middleware/
│   │   ├── auth.js
│   │   ├── authorize.js
│   │   ├── validate.js
│   │   └── errorHandler.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── users.js
│   │   └── resource2.js
│   ├── utils/
│   │   ├── logger.js
│   │   └── helpers.js
│   ├── validators/
│   │   └── schemas.js
│   └── app.js
├── tests/
│   ├── auth.test.js
│   ├── users.test.js
│   └── resource2.test.js
├── .env
├── .env.example
├── package.json
└── README.md
```

### 4.2 Database: MySQL

**Why MySQL?**
- Industry-standard relational database
- Excellent for structured data
- ACID compliance
- Strong community support
- Good performance for typical web applications
- Native support for relationships and constraints

**Database Design Best Practices:**

1. **Naming Conventions:**
   - Tables: plural, lowercase with underscores (e.g., `users`, `blog_posts`)
   - Columns: lowercase with underscores (e.g., `created_at`, `user_id`)
   - Primary keys: `id` (auto-increment)
   - Foreign keys: `[table_name]_id` (e.g., `user_id`)

2. **Essential Columns:**
   - `id` - Primary key (INT UNSIGNED AUTO_INCREMENT)
   - `created_at` - Timestamp (TIMESTAMP DEFAULT CURRENT_TIMESTAMP)
   - `updated_at` - Timestamp (TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP)
   - `deleted_at` - Soft delete (TIMESTAMP NULL) - optional

3. **Indexes:**
   - Primary key on `id`
   - Foreign key indexes
   - Indexes on frequently queried columns
   - Composite indexes for common query patterns

4. **Constraints:**
   - NOT NULL for required fields
   - UNIQUE for email, username
   - FOREIGN KEY with ON DELETE and ON UPDATE actions
   - CHECK constraints for validation (MySQL 8.0+)

**Sample Schema (Social Media Example):**
```sql
-- Users table
CREATE TABLE users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('user', 'admin') DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_username (username)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Posts table
CREATE TABLE posts (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  status ENUM('draft', 'published') DEFAULT 'draft',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_user_id (user_id),
  INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Comments table
CREATE TABLE comments (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  post_id INT UNSIGNED NOT NULL,
  user_id INT UNSIGNED NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_post_id (post_id),
  INDEX idx_user_id (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Likes table (many-to-many relationship)
CREATE TABLE likes (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  post_id INT UNSIGNED NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE,
  UNIQUE KEY unique_user_post (user_id, post_id),
  INDEX idx_user_id (user_id),
  INDEX idx_post_id (post_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
```

**MySQL Connection in Node.js:**
- Use `mysql2` package with promise support
- Implement connection pooling
- Environment-based configuration
- Error handling and retry logic

### 4.3 Frontend: Vue.js SPA

**Why Vue.js?**
- Progressive framework (easy learning curve)
- Excellent documentation
- Component-based architecture
- Reactive data binding
- Virtual DOM for performance
- Large ecosystem (Vue Router, Vuex, Vuetify)

**Vue.js Project Structure:**
```
frontend/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── assets/
│   │   ├── images/
│   │   └── styles/
│   ├── components/
│   │   ├── common/
│   │   │   ├── Header.vue
│   │   │   ├── Footer.vue
│   │   │   └── Navigation.vue
│   │   ├── auth/
│   │   │   ├── LoginForm.vue
│   │   │   └── RegisterForm.vue
│   │   └── resources/
│   │       ├── ResourceList.vue
│   │       ├── ResourceDetail.vue
│   │       └── ResourceForm.vue
│   ├── views/
│   │   ├── Home.vue
│   │   ├── Login.vue
│   │   ├── Dashboard.vue
│   │   └── ResourceView.vue
│   ├── router/
│   │   └── index.js
│   ├── store/
│   │   ├── index.js
│   │   └── modules/
│   │       ├── auth.js
│   │       └── resources.js
│   ├── services/
│   │   ├── api.js
│   │   ├── authService.js
│   │   └── resourceService.js
│   ├── utils/
│   │   ├── validators.js
│   │   └── helpers.js
│   ├── App.vue
│   └── main.js
├── .env
├── .env.example
├── package.json
└── vue.config.js
```

**Essential Vue.js Packages:**
- `vue-router` - Client-side routing
- `vuex` - State management
- `axios` - HTTP client
- `vuelidate` or `vee-validate` - Form validation
- `vuetify` or `bootstrap-vue` - UI components (optional)

**API Integration Pattern:**
```javascript
// services/api.js
import axios from 'axios';

const api = axios.create({
  baseURL: process.env.VUE_APP_API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request interceptor (add auth token)
api.interceptors.request.use(
  config => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  error => Promise.reject(error)
);

// Response interceptor (handle errors)
api.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 401) {
      // Redirect to login
    }
    return Promise.reject(error);
  }
);

export default api;
```

---

## 5. IMPLEMENTATION TIMELINE

### 5.1 Project Phases (7 weeks until deadline)

**Current Date:** February 11, 2026  
**Deadline:** March 30, 2026  
**Available Time:** 7 weeks

### Week 1 (Feb 11-17): Planning & Design
- **Days 1-2:** Project selection and scope definition
- **Days 3-4:** Database schema design
- **Days 5-6:** API endpoint design and OAS outline
- **Day 7:** Architecture diagram creation

**Deliverables:**
- [ ] Selected project documented
- [ ] Complete database schema
- [ ] API endpoint list with methods and URLs
- [ ] Architecture diagram draft
- [ ] OAS skeleton created

### Week 2 (Feb 18-24): Backend Foundation
- **Days 1-2:** Set up Koa project, install dependencies
- **Days 3-4:** Configure MySQL connection, create tables
- **Days 5-6:** Implement User model and authentication
- **Day 7:** Test basic authentication flow

**Deliverables:**
- [ ] Koa server running
- [ ] MySQL database created with schema
- [ ] User registration endpoint working
- [ ] User login endpoint working
- [ ] JWT generation working
- [ ] Password hashing implemented

### Week 3 (Feb 25-Mar 3): Core API Implementation
- **Days 1-2:** Implement first resource (CRUD endpoints)
- **Days 3-4:** Implement second resource with relationships
- **Days 5-6:** Implement third resource
- **Day 7:** Test all endpoints manually with Postman

**Deliverables:**
- [ ] Minimum 3 resources fully implemented
- [ ] Relationships working correctly
- [ ] Data validation implemented
- [ ] Error handling in place
- [ ] Postman collection created

### Week 4 (Mar 4-10): Security & Middleware
- **Days 1-2:** Implement authorization middleware
- **Days 3-4:** Add CORS, compression, and caching
- **Days 5-6:** Security hardening (Helmet, rate limiting)
- **Day 7:** Security testing

**Deliverables:**
- [ ] Role-based access control working
- [ ] Protected routes verified
- [ ] CORS configured
- [ ] Response compression working
- [ ] ETags implemented for caching
- [ ] Security headers in place

### Week 5 (Mar 11-17): Testing & Frontend Start
- **Days 1-3:** Write comprehensive API tests
- **Days 4-7:** Set up Vue.js project and basic structure

**Deliverables:**
- [ ] Test suite covering all endpoints
- [ ] Authentication tests complete
- [ ] Authorization tests complete
- [ ] Validation tests complete
- [ ] Vue.js project initialized
- [ ] Router configured
- [ ] Vuex store set up

### Week 6 (Mar 18-24): Frontend Development
- **Days 1-2:** Login/Register components
- **Days 3-4:** Resource management components
- **Days 5-6:** Data integration and API calls
- **Day 7:** Frontend testing and bug fixes

**Deliverables:**
- [ ] Authentication UI working
- [ ] CRUD interfaces for all resources
- [ ] Data displays correctly
- [ ] Forms with validation
- [ ] Error handling
- [ ] Loading states

### Week 7 (Mar 25-30): Documentation & Submission
- **Days 1-2:** Write feasibility report (2000 words)
- **Day 3:** Complete OAS documentation
- **Day 4:** Record demonstration video
- **Day 5:** Final testing and bug fixes
- **Day 6:** Submit to GitHub, upload to Aula

**Deliverables:**
- [ ] Feasibility report complete
- [ ] OAS documentation complete
- [ ] 10-minute demo video recorded
- [ ] All code committed to Coventry GitHub
- [ ] Module leader added as collaborator
- [ ] Document uploaded to Aula
- [ ] Video uploaded to Aula

### 5.2 Time Allocation by Component

| Component | Time Estimate | Priority |
|-----------|---------------|----------|
| Database Design | 8 hours | Critical |
| Backend API | 40 hours | Critical |
| Security Implementation | 12 hours | Critical |
| API Testing | 16 hours | Critical |
| Frontend SPA | 35 hours | Critical |
| OAS Documentation | 8 hours | High |
| Feasibility Report | 12 hours | High |
| Demo Video | 4 hours | High |
| Testing & Debugging | 15 hours | High |
| **Total** | **150 hours** | ~21 hours/week |

---

## 6. TECHNICAL IMPLEMENTATION GUIDE

### 6.1 Authentication Implementation

**Password Hashing with bcrypt:**
```javascript
const bcrypt = require('bcrypt');
const SALT_ROUNDS = 10;

// Registration
async function hashPassword(plainPassword) {
  return await bcrypt.hash(plainPassword, SALT_ROUNDS);
}

// Login verification
async function verifyPassword(plainPassword, hashedPassword) {
  return await bcrypt.compare(plainPassword, hashedPassword);
}
```

**JWT Token Generation:**
```javascript
const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRY = '24h';

function generateToken(user) {
  return jwt.sign(
    {
      id: user.id,
      email: user.email,
      role: user.role
    },
    JWT_SECRET,
    { expiresIn: JWT_EXPIRY }
  );
}

function verifyToken(token) {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (error) {
    return null;
  }
}
```

**Authentication Middleware:**
```javascript
async function authenticate(ctx, next) {
  const authHeader = ctx.headers.authorization;
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    ctx.status = 401;
    ctx.body = { error: 'Authentication required' };
    return;
  }
  
  const token = authHeader.split(' ')[1];
  const decoded = verifyToken(token);
  
  if (!decoded) {
    ctx.status = 401;
    ctx.body = { error: 'Invalid or expired token' };
    return;
  }
  
  ctx.state.user = decoded;
  await next();
}
```

**Authorization Middleware:**
```javascript
function authorize(...allowedRoles) {
  return async (ctx, next) => {
    const user = ctx.state.user;
    
    if (!user) {
      ctx.status = 401;
      ctx.body = { error: 'Authentication required' };
      return;
    }
    
    if (!allowedRoles.includes(user.role)) {
      ctx.status = 403;
      ctx.body = { error: 'Insufficient permissions' };
      return;
    }
    
    await next();
  };
}

// Usage
router.delete('/posts/:id', authenticate, authorize('admin'), deletePost);
```

### 6.2 Data Validation

**Using Joi for validation:**
```javascript
const Joi = require('joi');

const userSchema = Joi.object({
  username: Joi.string().alphanum().min(3).max(30).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(8).required(),
  role: Joi.string().valid('user', 'admin').default('user')
});

function validate(schema) {
  return async (ctx, next) => {
    try {
      const validated = await schema.validateAsync(ctx.request.body, {
        abortEarly: false,
        stripUnknown: true
      });
      ctx.request.body = validated;
      await next();
    } catch (error) {
      ctx.status = 400;
      ctx.body = {
        error: 'Validation failed',
        details: error.details.map(d => ({
          field: d.path.join('.'),
          message: d.message
        }))
      };
    }
  };
}

// Usage
router.post('/users', validate(userSchema), createUser);
```

### 6.3 Error Handling

**Global Error Handler:**
```javascript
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
```

**Custom Error Classes:**
```javascript
class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
    this.name = this.constructor.name;
  }
}

class NotFoundError extends ApiError {
  constructor(resource) {
    super(404, `${resource} not found`);
  }
}

class UnauthorizedError extends ApiError {
  constructor(message = 'Unauthorized') {
    super(401, message);
  }
}

class ValidationError extends ApiError {
  constructor(details) {
    super(400, 'Validation failed');
    this.details = details;
  }
}
```

### 6.4 Database Operations

**Connection Pool Setup:**
```javascript
const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

module.exports = pool;
```

**CRUD Operations Example:**
```javascript
const db = require('../config/database');

class PostModel {
  static async create(post) {
    const [result] = await db.execute(
      'INSERT INTO posts (user_id, title, content, status) VALUES (?, ?, ?, ?)',
      [post.user_id, post.title, post.content, post.status || 'draft']
    );
    return { id: result.insertId, ...post };
  }
  
  static async findById(id) {
    const [rows] = await db.execute(
      'SELECT * FROM posts WHERE id = ?',
      [id]
    );
    return rows[0] || null;
  }
  
  static async findAll(filters = {}) {
    let query = 'SELECT * FROM posts WHERE 1=1';
    const params = [];
    
    if (filters.user_id) {
      query += ' AND user_id = ?';
      params.push(filters.user_id);
    }
    
    if (filters.status) {
      query += ' AND status = ?';
      params.push(filters.status);
    }
    
    query += ' ORDER BY created_at DESC';
    
    const [rows] = await db.execute(query, params);
    return rows;
  }
  
  static async update(id, updates) {
    const fields = Object.keys(updates).map(key => `${key} = ?`).join(', ');
    const values = [...Object.values(updates), id];
    
    await db.execute(
      `UPDATE posts SET ${fields} WHERE id = ?`,
      values
    );
    
    return this.findById(id);
  }
  
  static async delete(id) {
    const [result] = await db.execute(
      'DELETE FROM posts WHERE id = ?',
      [id]
    );
    return result.affectedRows > 0;
  }
}

module.exports = PostModel;
```

### 6.5 OpenAPI Specification (OAS)

**Structure:**
```yaml
openapi: 3.0.3
info:
  title: Social Media Platform API
  description: RESTful API for a social media platform
  version: 1.0.0
  contact:
    name: Your Name
    email: your.email@example.com

servers:
  - url: http://localhost:3000/api/v1
    description: Development server

components:
  securitySchemes:
    bearerAuth:
      type: http
      scheme: bearer
      bearerFormat: JWT
  
  schemas:
    User:
      type: object
      properties:
        id:
          type: integer
          example: 1
        username:
          type: string
          example: johndoe
        email:
          type: string
          format: email
          example: john@example.com
        role:
          type: string
          enum: [user, admin]
          example: user
        created_at:
          type: string
          format: date-time
    
    Post:
      type: object
      required:
        - title
        - content
      properties:
        id:
          type: integer
          example: 1
        user_id:
          type: integer
          example: 1
        title:
          type: string
          example: "My First Post"
        content:
          type: string
          example: "This is the content of my post"
        status:
          type: string
          enum: [draft, published]
          default: draft
        created_at:
          type: string
          format: date-time
    
    Error:
      type: object
      properties:
        error:
          type: string
        details:
          type: array
          items:
            type: object

security:
  - bearerAuth: []

paths:
  /auth/register:
    post:
      summary: Register a new user
      tags:
        - Authentication
      security: []
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              required:
                - username
                - email
                - password
              properties:
                username:
                  type: string
                email:
                  type: string
                  format: email
                password:
                  type: string
                  format: password
      responses:
        '201':
          description: User created successfully
          content:
            application/json:
              schema:
                type: object
                properties:
                  user:
                    $ref: '#/components/schemas/User'
                  token:
                    type: string
        '400':
          description: Validation error
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Error'

  /posts:
    get:
      summary: Get all posts
      tags:
        - Posts
      parameters:
        - name: status
          in: query
          schema:
            type: string
            enum: [draft, published]
        - name: user_id
          in: query
          schema:
            type: integer
      responses:
        '200':
          description: Successful response
          content:
            application/json:
              schema:
                type: array
                items:
                  $ref: '#/components/schemas/Post'
    
    post:
      summary: Create a new post
      tags:
        - Posts
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/Post'
      responses:
        '201':
          description: Post created
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Post'
        '400':
          description: Validation error
        '401':
          description: Unauthorized

  /posts/{id}:
    get:
      summary: Get a post by ID
      tags:
        - Posts
      parameters:
        - name: id
          in: path
          required: true
          schema:
            type: integer
      responses:
        '200':
          description: Successful response
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Post'
        '404':
          description: Post not found
    
    put:
      summary: Update a post
      tags:
        - Posts
      parameters:
        - name: id
          in: path
          required: true
          schema:
            type: integer
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/Post'
      responses:
        '200':
          description: Post updated
        '404':
          description: Post not found
        '403':
          description: Not authorized to update this post
    
    delete:
      summary: Delete a post
      tags:
        - Posts
      parameters:
        - name: id
          in: path
          required: true
          schema:
            type: integer
      responses:
        '204':
          description: Post deleted
        '404':
          description: Post not found
        '403':
          description: Not authorized to delete this post
```

---

## 7. TESTING STRATEGY

### 7.1 Test Setup

**Install Testing Dependencies:**
```bash
npm install --save-dev jest supertest
```

**Jest Configuration (package.json):**
```json
{
  "scripts": {
    "test": "jest --coverage",
    "test:watch": "jest --watch"
  },
  "jest": {
    "testEnvironment": "node",
    "coveragePathIgnorePatterns": ["/node_modules/"],
    "testMatch": ["**/__tests__/**/*.js", "**/?(*.)+(spec|test).js"]
  }
}
```

### 7.2 Sample Test Suite

```javascript
const request = require('supertest');
const app = require('../src/app');
const db = require('../src/config/database');

describe('Authentication API', () => {
  beforeAll(async () => {
    // Set up test database
    await db.execute('CREATE DATABASE IF NOT EXISTS test_db');
    await db.execute('USE test_db');
    // Run migrations
  });
  
  afterAll(async () => {
    // Clean up
    await db.end();
  });
  
  beforeEach(async () => {
    // Clear tables before each test
    await db.execute('DELETE FROM users');
  });
  
  describe('POST /auth/register', () => {
    it('should register a new user', async () => {
      const response = await request(app.callback())
        .post('/api/v1/auth/register')
        .send({
          username: 'testuser',
          email: 'test@example.com',
          password: 'Password123!'
        })
        .expect(201)
        .expect('Content-Type', /json/);
      
      expect(response.body).toHaveProperty('user');
      expect(response.body).toHaveProperty('token');
      expect(response.body.user.username).toBe('testuser');
      expect(response.body.user).not.toHaveProperty('password');
    });
    
    it('should reject invalid email format', async () => {
      const response = await request(app.callback())
        .post('/api/v1/auth/register')
        .send({
          username: 'testuser',
          email: 'invalid-email',
          password: 'Password123!'
        })
        .expect(400);
      
      expect(response.body).toHaveProperty('error');
    });
    
    it('should reject duplicate email', async () => {
      // Create first user
      await request(app.callback())
        .post('/api/v1/auth/register')
        .send({
          username: 'user1',
          email: 'test@example.com',
          password: 'Password123!'
        });
      
      // Try to create second user with same email
      const response = await request(app.callback())
        .post('/api/v1/auth/register')
        .send({
          username: 'user2',
          email: 'test@example.com',
          password: 'Password123!'
        })
        .expect(400);
    });
  });
  
  describe('POST /auth/login', () => {
    beforeEach(async () => {
      // Create test user
      await request(app.callback())
        .post('/api/v1/auth/register')
        .send({
          username: 'testuser',
          email: 'test@example.com',
          password: 'Password123!'
        });
    });
    
    it('should login with correct credentials', async () => {
      const response = await request(app.callback())
        .post('/api/v1/auth/login')
        .send({
          email: 'test@example.com',
          password: 'Password123!'
        })
        .expect(200);
      
      expect(response.body).toHaveProperty('token');
      expect(response.body).toHaveProperty('user');
    });
    
    it('should reject incorrect password', async () => {
      await request(app.callback())
        .post('/api/v1/auth/login')
        .send({
          email: 'test@example.com',
          password: 'WrongPassword'
        })
        .expect(401);
    });
  });
});

describe('Posts API', () => {
  let authToken;
  let userId;
  
  beforeEach(async () => {
    // Register and login to get token
    const response = await request(app.callback())
      .post('/api/v1/auth/register')
      .send({
        username: 'testuser',
        email: 'test@example.com',
        password: 'Password123!'
      });
    
    authToken = response.body.token;
    userId = response.body.user.id;
  });
  
  describe('POST /posts', () => {
    it('should create a new post', async () => {
      const response = await request(app.callback())
        .post('/api/v1/posts')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          title: 'Test Post',
          content: 'This is a test post'
        })
        .expect(201);
      
      expect(response.body).toHaveProperty('id');
      expect(response.body.title).toBe('Test Post');
    });
    
    it('should reject unauthorized requests', async () => {
      await request(app.callback())
        .post('/api/v1/posts')
        .send({
          title: 'Test Post',
          content: 'This is a test post'
        })
        .expect(401);
    });
    
    it('should validate required fields', async () => {
      const response = await request(app.callback())
        .post('/api/v1/posts')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          title: 'Test Post'
          // Missing content
        })
        .expect(400);
      
      expect(response.body).toHaveProperty('error');
    });
  });
  
  describe('GET /posts', () => {
    beforeEach(async () => {
      // Create test posts
      await request(app.callback())
        .post('/api/v1/posts')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          title: 'Post 1',
          content: 'Content 1'
        });
      
      await request(app.callback())
        .post('/api/v1/posts')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          title: 'Post 2',
          content: 'Content 2'
        });
    });
    
    it('should get all posts', async () => {
      const response = await request(app.callback())
        .get('/api/v1/posts')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);
      
      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBeGreaterThanOrEqual(2);
    });
    
    it('should filter posts by user', async () => {
      const response = await request(app.callback())
        .get(`/api/v1/posts?user_id=${userId}`)
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);
      
      expect(response.body.every(post => post.user_id === userId)).toBe(true);
    });
  });
  
  describe('GET /posts/:id', () => {
    let postId;
    
    beforeEach(async () => {
      const response = await request(app.callback())
        .post('/api/v1/posts')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          title: 'Test Post',
          content: 'Test Content'
        });
      
      postId = response.body.id;
    });
    
    it('should get a post by ID', async () => {
      const response = await request(app.callback())
        .get(`/api/v1/posts/${postId}`)
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);
      
      expect(response.body.id).toBe(postId);
      expect(response.body.title).toBe('Test Post');
    });
    
    it('should return 404 for non-existent post', async () => {
      await request(app.callback())
        .get('/api/v1/posts/99999')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(404);
    });
  });
  
  describe('PUT /posts/:id', () => {
    let postId;
    
    beforeEach(async () => {
      const response = await request(app.callback())
        .post('/api/v1/posts')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          title: 'Original Title',
          content: 'Original Content'
        });
      
      postId = response.body.id;
    });
    
    it('should update a post', async () => {
      const response = await request(app.callback())
        .put(`/api/v1/posts/${postId}`)
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          title: 'Updated Title',
          content: 'Updated Content'
        })
        .expect(200);
      
      expect(response.body.title).toBe('Updated Title');
      expect(response.body.content).toBe('Updated Content');
    });
    
    it('should not allow updating another users post', async () => {
      // Create another user
      const otherUser = await request(app.callback())
        .post('/api/v1/auth/register')
        .send({
          username: 'otheruser',
          email: 'other@example.com',
          password: 'Password123!'
        });
      
      // Try to update first user's post
      await request(app.callback())
        .put(`/api/v1/posts/${postId}`)
        .set('Authorization', `Bearer ${otherUser.body.token}`)
        .send({
          title: 'Hacked Title'
        })
        .expect(403);
    });
  });
  
  describe('DELETE /posts/:id', () => {
    let postId;
    
    beforeEach(async () => {
      const response = await request(app.callback())
        .post('/api/v1/posts')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          title: 'To Delete',
          content: 'Will be deleted'
        });
      
      postId = response.body.id;
    });
    
    it('should delete a post', async () => {
      await request(app.callback())
        .delete(`/api/v1/posts/${postId}`)
        .set('Authorization', `Bearer ${authToken}`)
        .expect(204);
      
      // Verify it's deleted
      await request(app.callback())
        .get(`/api/v1/posts/${postId}`)
        .set('Authorization', `Bearer ${authToken}`)
        .expect(404);
    });
  });
});

describe('Authorization Tests', () => {
  let userToken, adminToken;
  
  beforeEach(async () => {
    // Create regular user
    const user = await request(app.callback())
      .post('/api/v1/auth/register')
      .send({
        username: 'user',
        email: 'user@example.com',
        password: 'Password123!'
      });
    userToken = user.body.token;
    
    // Create admin user (manually set role in DB)
    const admin = await request(app.callback())
      .post('/api/v1/auth/register')
      .send({
        username: 'admin',
        email: 'admin@example.com',
        password: 'Password123!'
      });
    
    // Update admin role in database
    await db.execute(
      'UPDATE users SET role = ? WHERE email = ?',
      ['admin', 'admin@example.com']
    );
    
    // Login as admin to get new token with admin role
    const adminLogin = await request(app.callback())
      .post('/api/v1/auth/login')
      .send({
        email: 'admin@example.com',
        password: 'Password123!'
      });
    adminToken = adminLogin.body.token;
  });
  
  it('should allow admin to delete any post', async () => {
    // Create post as regular user
    const post = await request(app.callback())
      .post('/api/v1/posts')
      .set('Authorization', `Bearer ${userToken}`)
      .send({
        title: 'User Post',
        content: 'Content'
      });
    
    // Admin deletes it
    await request(app.callback())
      .delete(`/api/v1/posts/${post.body.id}`)
      .set('Authorization', `Bearer ${adminToken}`)
      .expect(204);
  });
  
  it('should not allow regular user to delete admin post', async () => {
    // Create post as admin
    const post = await request(app.callback())
      .post('/api/v1/posts')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        title: 'Admin Post',
        content: 'Content'
      });
    
    // User tries to delete it
    await request(app.callback())
      .delete(`/api/v1/posts/${post.body.id}`)
      .set('Authorization', `Bearer ${userToken}`)
      .expect(403);
  });
});

describe('Header Tests', () => {
  it('should include CORS headers', async () => {
    const response = await request(app.callback())
      .get('/api/v1/posts')
      .expect(200);
    
    expect(response.headers).toHaveProperty('access-control-allow-origin');
  });
  
  it('should include security headers', async () => {
    const response = await request(app.callback())
      .get('/api/v1/posts')
      .expect(200);
    
    expect(response.headers).toHaveProperty('x-content-type-options');
    expect(response.headers['x-content-type-options']).toBe('nosniff');
  });
  
  it('should support ETag caching', async () => {
    const response1 = await request(app.callback())
      .get('/api/v1/posts/1')
      .expect(200);
    
    expect(response1.headers).toHaveProperty('etag');
    
    const etag = response1.headers.etag;
    
    const response2 = await request(app.callback())
      .get('/api/v1/posts/1')
      .set('If-None-Match', etag)
      .expect(304);
  });
});
```

---

## 8. DEMONSTRATION VIDEO GUIDE

### 8.1 Video Requirements
- **Duration:** 10 minutes (strict)
- **Content:** Narrated demonstration
- **Must Show:**
  1. API endpoints via Postman/similar tool
  2. Frontend SPA in browser
  3. Automated tests running

### 8.2 Recommended Structure

**Minute 0-1: Introduction (1 min)**
- Introduce yourself
- State your project name and chosen API
- Brief overview of what will be demonstrated

**Minute 1-3: API Demonstration (2 min)**
- Open Postman
- Show authentication (register/login)
- Demonstrate 2-3 key endpoints:
  - GET collection with filters
  - POST to create resource
  - PUT to update resource
  - DELETE to remove resource
- Highlight:
  - Request/response structure
  - Status codes
  - Authentication headers
  - Data validation

**Minute 3-6: Frontend Demonstration (3 min)**
- Open browser to your SPA
- Show authentication flow:
  - Registration
  - Login
  - Dashboard
- Demonstrate resource management:
  - List view
  - Create new item
  - Edit existing item
  - Delete item
- Show:
  - Responsive design
  - Form validation
  - Error handling
  - Loading states

**Minute 6-9: Testing Demonstration (3 min)**
- Open terminal
- Run test suite: `npm test`
- Show test output:
  - Number of tests
  - Pass/fail status
  - Code coverage (if available)
- Highlight:
  - Different test categories
  - Comprehensive coverage
  - Both success and failure cases

**Minute 9-10: Conclusion (1 min)**
- Recap key features
- Mention security implementations
- Reference documentation
- Thank viewers

### 8.3 Recording Tips
- **Software:** OBS Studio, Loom, or similar
- **Quality:** 1080p minimum
- **Audio:** Use external microphone if possible
- **Practice:** Do a dry run to stay within 10 minutes
- **Preparation:**
  - Have database populated with realistic data
  - Have Postman requests pre-configured
  - Have browser logged out (to show login)
  - Have test data ready
  - Close unnecessary applications
  - Disable notifications

### 8.4 Video Checklist
- [ ] Clear audio throughout
- [ ] Screen clearly visible (text readable)
- [ ] All three sections covered (API, Frontend, Tests)
- [ ] Within 10-minute limit
- [ ] Shows working, realistic functionality
- [ ] Demonstrates security features
- [ ] No sensitive information exposed (passwords, API keys)
- [ ] File size appropriate for upload (<500MB recommended)
- [ ] Video format compatible (MP4 recommended)

---

## 9. SUBMISSION CHECKLIST

### 9.1 GitHub Repository

**Repository Setup:**
- [ ] Create private repository on Coventry University GitHub
- [ ] Add module leader as collaborator (ae2851@coventry.ac.uk)
- [ ] Include comprehensive README.md
- [ ] Add .gitignore file (node_modules, .env, etc.)
- [ ] Commit regularly throughout development
- [ ] Use meaningful commit messages

**README.md Must Include:**
- [ ] Project title and description
- [ ] Technology stack
- [ ] Installation instructions
- [ ] Environment variables required
- [ ] Database setup instructions
- [ ] How to run the API server
- [ ] How to run the frontend
- [ ] How to run tests
- [ ] API endpoint overview
- [ ] Default admin credentials (for testing)
- [ ] Known issues or limitations

**Example README Structure:**
```markdown
# Social Media Platform API

## Description
A RESTful API for a social media platform with user authentication, posts, comments, and likes functionality.

## Technology Stack
- Backend: Node.js, Koa
- Database: MySQL
- Frontend: Vue.js
- Testing: Jest, Supertest

## Installation

### Prerequisites
- Node.js 16+
- MySQL 8.0+
- npm or yarn

### Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your database credentials
npm run migrate
npm run seed
npm start
```

### Frontend Setup
```bash
cd frontend
npm install
npm run serve
```

## Environment Variables
```
# Backend
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=social_media_db
JWT_SECRET=your_secret_key
NODE_ENV=development

# Frontend
VUE_APP_API_URL=http://localhost:3000/api/v1
```

## Testing
```bash
cd backend
npm test
npm test -- --coverage
```

## API Endpoints
- POST /api/v1/auth/register - Register new user
- POST /api/v1/auth/login - Login
- GET /api/v1/posts - Get all posts
- POST /api/v1/posts - Create post (auth required)
- GET /api/v1/posts/:id - Get single post
- PUT /api/v1/posts/:id - Update post (auth required)
- DELETE /api/v1/posts/:id - Delete post (auth required)

## Default Credentials
- Admin: admin@example.com / Admin123!
- User: user@example.com / User123!
```

### 9.2 Document Submission (Aula)

**Document Must Include:**

**Main Body:**
1. Feasibility Report (2000 words)
   - [ ] Introduction
   - [ ] API Architecture Comparison
   - [ ] Solution Recommendation
   - [ ] Architecture Design Diagram
   - [ ] Conclusion
   - [ ] References (properly cited)

**Appendices:**
2. API Documentation
   - [ ] Complete OpenAPI Specification (OAS)
   - [ ] Formatted and readable
   - [ ] All endpoints documented
   - [ ] Request/response examples included

3. Repository Information
   - [ ] GitHub repository URL
   - [ ] Setup instructions summary
   - [ ] Access confirmation note

**Formatting Requirements:**
- [ ] Professional formatting
- [ ] Page numbers
- [ ] Table of contents
- [ ] Consistent font (Arial or Times New Roman, 11-12pt)
- [ ] Proper headings hierarchy
- [ ] Figures/diagrams numbered and captioned
- [ ] References in consistent format (Harvard, IEEE, or APA)
- [ ] Exported as PDF

### 9.3 Video Submission (Aula)

- [ ] 10-minute demonstration video
- [ ] Clear narration throughout
- [ ] Shows API in Postman
- [ ] Shows frontend in browser
- [ ] Shows tests running
- [ ] Good audio and video quality
- [ ] File format: MP4 (recommended)
- [ ] File size: Reasonable for upload (<500MB)

### 9.4 Pre-Submission Testing

**Final Checks:**
- [ ] Clone repository to fresh location
- [ ] Follow your own README instructions
- [ ] Verify database setup works
- [ ] Verify API starts without errors
- [ ] Verify frontend starts and connects to API
- [ ] Run all tests and verify they pass
- [ ] Test all major features work
- [ ] Review video one final time
- [ ] Proofread feasibility report
- [ ] Check all links and references
- [ ] Verify module leader has repository access

### 9.5 Day-of-Submission Checklist

**March 30, 2026:**
- [ ] Final git commit and push
- [ ] Verify repository is accessible
- [ ] Upload document to Aula
- [ ] Upload video to Aula
- [ ] Verify uploads completed successfully
- [ ] Take screenshot of successful submission
- [ ] Keep local backup of everything

---

## 10. GRADING RUBRIC ANALYSIS

### 10.1 How to Achieve Each Grade Band

**To Achieve 40-49% (Pass - Third Class):**
- Basic feasibility report with minimal research
- Richardson Maturity Model Level 1 compliance
- 1 resource properly implemented (plus users)
- Basic authentication attempt
- Simple CRUD tests
- Working client managing 1 resource
**Estimated Effort:** ~80 hours

**To Achieve 50-59% (Lower Second Class):**
- Good feasibility report with research
- Richardson Level 2 with JSON API
- 2 related resources (plus users)
- HTTP Basic Auth with CORS
- Tests covering authentication and response codes
- Client managing 2 resources
**Estimated Effort:** ~110 hours

**To Achieve 60-69% (Upper Second Class):**
- Very good report with critical analysis
- Richardson Level 2 with good OAS documentation
- 3 related resources (plus users) with validation
- API keys or JWT authentication with RBAC
- Authorization tests and invalid request handling
- SPA managing 3 resources
- Bandwidth management (compression/caching)
**Estimated Effort:** ~140 hours

**To Achieve 70-100% (First Class):**
- Excellent report with thorough research and originality
- Richardson Level 3 with HATEOAS
- 3+ resources with comprehensive middleware
- JWT with scopes and security logging
- Comprehensive test suite with edge cases
- SPA managing 3+ resources with header-based decoupling
- Multiple middleware layers (ETags, logging, monitoring)
- Professional, production-quality code
**Estimated Effort:** ~170+ hours

### 10.2 Common Pitfalls to Avoid

**Feasibility Report:**
- ❌ Copying content from online sources (plagiarism)
- ❌ Insufficient critical analysis
- ❌ Missing or poor quality architecture diagram
- ❌ Weak justification for technology choices
- ❌ No references or poor referencing
- ✅ Original analysis with proper citations
- ✅ Clear, professional diagram
- ✅ Strong justification tied to requirements

**API Design:**
- ❌ Using wrong HTTP methods (e.g., GET for creates)
- ❌ Incorrect status codes (e.g., 200 for errors)
- ❌ Non-RESTful URL patterns (e.g., /getUser instead of GET /users/:id)
- ❌ Missing or incomplete OAS documentation
- ✅ Proper REST conventions throughout
- ✅ Appropriate status codes
- ✅ Complete, detailed OAS

**Implementation:**
- ❌ Hardcoded credentials or API keys
- ❌ No error handling
- ❌ Plain text passwords
- ❌ SQL injection vulnerabilities
- ❌ Missing input validation
- ❌ No relationships between resources
- ✅ Environment variables for configuration
- ✅ Proper error handling
- ✅ Hashed passwords
- ✅ Parameterized queries
- ✅ Comprehensive validation
- ✅ Clear resource relationships

**Security:**
- ❌ No authentication
- ❌ Authentication without authorization
- ❌ Allowing any user to delete any resource
- ❌ Exposing sensitive data
- ❌ Missing CORS configuration
- ✅ JWT-based authentication
- ✅ Role-based access control
- ✅ Resource ownership checks
- ✅ Proper CORS setup

**Testing:**
- ❌ No tests
- ❌ Tests that don't run
- ❌ Only testing success cases
- ❌ Missing authentication/authorization tests
- ✅ Comprehensive test suite
- ✅ Both success and failure cases
- ✅ Security-focused tests
- ✅ Edge case coverage

**Frontend:**
- ❌ Not a true SPA (page refreshes)
- ❌ No authentication UI
- ❌ Showing same features to all users
- ❌ No error handling or user feedback
- ✅ Proper SPA navigation
- ✅ Complete auth flow
- ✅ Role-based UI rendering
- ✅ Professional UX

**Demo Video:**
- ❌ Over 10 minutes or under 8 minutes
- ❌ No narration
- ❌ Missing required sections
- ❌ Poor audio/video quality
- ❌ Non-working features
- ✅ 10-minute duration
- ✅ Clear narration
- ✅ All sections covered
- ✅ Professional quality
- ✅ Working demonstrations

**Submission:**
- ❌ Using public GitHub (github.com)
- ❌ Module leader not added as collaborator
- ❌ Repository inaccessible
- ❌ Missing README or unclear instructions
- ❌ Code doesn't run
- ✅ Coventry University GitHub
- ✅ Proper access granted
- ✅ Clear documentation
- ✅ Works when following instructions

---

## 11. RECOMMENDED RESOURCES

### 11.1 Learning Resources

**REST API Design:**
- RESTful API Design - Best Practices (Microsoft Azure Docs)
- REST API Tutorial (restfulapi.net)
- HTTP Status Codes Reference (httpstatuses.com)
- Richardson Maturity Model (Martin Fowler)

**Node.js & Koa:**
- Koa Official Documentation (koajs.com)
- Node.js Best Practices (github.com/goldbergyoni/nodebestpractices)
- "Node.js Design Patterns" by Mario Casciaro

**MySQL:**
- MySQL Official Documentation (dev.mysql.com/doc)
- "Learning SQL" by Alan Beaulieu
- Database Design Tutorial (guru99.com)

**Vue.js:**
- Vue.js Official Guide (vuejs.org/guide)
- Vue Router Documentation
- Vuex Documentation
- "Vue.js 3 Cookbook" by Heitor Ramon Ribeiro

**Security:**
- OWASP Top 10 (owasp.org/top10)
- JWT.io - Introduction to JWT
- "Web Application Security" by Andrew Hoffman

**Testing:**
- Jest Documentation (jestjs.io)
- Supertest Documentation
- "Test-Driven Development" by Kent Beck

**OpenAPI Specification:**
- OpenAPI Specification (swagger.io/specification)
- Swagger Editor (editor.swagger.io)
- OpenAPI Generator

### 11.2 Development Tools

**Essential:**
- Visual Studio Code (editor)
- Postman or Insomnia (API testing)
- MySQL Workbench (database management)
- Git (version control)

**Recommended Extensions (VS Code):**
- ESLint
- Prettier
- REST Client
- MySQL
- Vue Language Features (Volar)
- GitLens

**Optional but Helpful:**
- Docker (containerization)
- Swagger UI (API documentation viewer)
- Thunder Client (VS Code REST client)
- DB Browser for SQLite (for quick prototyping)

### 11.3 Code Quality Tools

**Linting:**
```bash
npm install --save-dev eslint
npx eslint --init
```

**Formatting:**
```bash
npm install --save-dev prettier
```

**Git Hooks:**
```bash
npm install --save-dev husky lint-staged
```

### 11.4 Sample Project Repositories

While you should NOT copy code, these repositories can provide architectural inspiration:
- Search GitHub for: "koa mysql api"
- Search GitHub for: "vue.js spa authentication"
- Review official Koa examples
- Review Vue.js example projects

**Important:** Remember academic integrity rules - use these only for understanding patterns, not for copying code.

---

## 12. RISK MANAGEMENT

### 12.1 Potential Risks and Mitigation Strategies

| Risk | Likelihood | Impact | Mitigation Strategy |
|------|-----------|--------|---------------------|
| Falling behind schedule | High | High | Follow weekly plan strictly, adjust scope if needed |
| Technical difficulties with unfamiliar technologies | Medium | High | Start early, allocate extra learning time, use documentation |
| Database design issues discovered late | Medium | Medium | Complete schema design in Week 1, review with peers/instructors |
| Security vulnerabilities | Medium | High | Follow security best practices checklist, test thoroughly |
| Repository access issues at submission | Low | Critical | Add module leader early, verify access weekly |
| Video recording problems | Medium | Medium | Practice recording, test equipment, have backup plan |
| Code doesn't run on fresh setup | Medium | High | Test following own README, use fresh virtual environment |
| Losing work due to technical issues | Low | Critical | Commit to Git regularly, maintain backups |
| Running out of time for documentation | Medium | High | Write documentation as you code, not at the end |
| Scope creep (adding unnecessary features) | High | Medium | Stick to requirements, resist perfectionism |

### 12.2 Contingency Plans

**If you fall behind schedule:**
1. Prioritize critical components (API > Frontend > Advanced features)
2. Reduce scope (start with 3 resources instead of 4)
3. Focus on meeting pass criteria first
4. Simplify frontend UI if needed
5. Seek help early from module leader or peers

**If you encounter major technical issues:**
1. Document the issue clearly
2. Search documentation and StackOverflow
3. Ask for help in course forums
4. Attend office hours or lab sessions
5. Consider alternate approaches
6. Have a simpler backup plan

**If you're aiming for First Class but time is short:**
1. Ensure all 2:1 requirements are solid first
2. Add First Class features incrementally
3. Focus on: comprehensive testing, HATEOAS, advanced middleware
4. Perfect your video demonstration
5. Ensure excellent report quality

---

## 13. FINAL RECOMMENDATIONS

### 13.1 Keys to Success

1. **Start Early**
   - Week 1 is crucial for planning
   - Early starts allow time for iteration and improvement
   - Don't underestimate learning curve for new technologies

2. **Follow Requirements Precisely**
   - Use Koa (not Express)
   - Use MySQL (not MongoDB or PostgreSQL)
   - Use Vue.js (not React or Angular)
   - Use Coventry GitHub (not public GitHub)
   - Deviation from these will cost marks

3. **Prioritize Correctly**
   - Working > Perfect
   - Core features > Advanced features
   - Pass criteria > First class extras (initially)
   - Documentation is mandatory, not optional

4. **Test Continuously**
   - Don't wait until the end to test
   - Write tests as you develop features
   - Test on fresh environment regularly
   - Have others test your setup instructions

5. **Maintain Code Quality**
   - Comment your code
   - Use consistent naming conventions
   - Keep functions small and focused
   - Organize files logically
   - Remove debugging code before submission

6. **Document Everything**
   - Update README as you build
   - Write OAS as you create endpoints
   - Keep notes for your feasibility report
   - Document decisions and rationale

7. **Security First**
   - Never commit sensitive data
   - Always hash passwords
   - Validate all inputs
   - Check authorization on every protected route
   - Test security scenarios

8. **Practice Your Demo**
   - Run through multiple times
   - Time yourself strictly
   - Prepare for technical glitches
   - Have backup examples ready
   - Speak clearly and confidently

### 13.2 Day-Before-Deadline Checklist

**The day before submission, verify:**
- [ ] All code committed and pushed to Coventry GitHub
- [ ] Module leader has access to repository
- [ ] Fresh clone and setup works perfectly
- [ ] All tests pass
- [ ] Video is recorded and reviewed
- [ ] Feasibility report is complete and proofread
- [ ] OAS documentation is complete
- [ ] No hardcoded secrets in code
- [ ] README is comprehensive
- [ ] All files are in correct locations

### 13.3 Academic Integrity Reminder

**Always Remember:**
- This is INDIVIDUAL work
- Do NOT share code with classmates
- Do NOT copy code from online sources
- Do NOT use AI to generate large portions of code
- DO cite all sources in your feasibility report
- DO acknowledge any libraries or frameworks used
- DO understand every line of code you submit

Getting caught for plagiarism will result in serious consequences including possible zero grade and disciplinary action.

---

## 14. CONTACT AND SUPPORT

**Module Leader:** Jeffrey Ting  
**Email:** ae2851@coventry.ac.uk

**When to Contact:**
- Proposing your own API project idea (requires approval)
- Technical issues preventing progress
- Clarification on requirements
- Access problems with Coventry GitHub
- Extenuating circumstances

**Self-Help Resources:**
- Module documentation and lecture materials
- Course forum or discussion board
- Official documentation for Koa, MySQL, Vue.js
- Office hours and lab sessions

---

## CONCLUSION

This REST API Software Portfolio project is a comprehensive assessment that brings together multiple skills:
- API design and implementation
- Database modeling
- Security best practices
- Frontend development
- Testing and quality assurance
- Technical writing
- Project management

Success requires:
- Careful planning and time management
- Attention to detail in meeting requirements
- Solid technical implementation
- Professional documentation
- Effective demonstration

By following this project plan, focusing on the requirements, and maintaining consistent effort throughout the 7-week period, you can produce a high-quality submission that demonstrates your mastery of web API development.

**Start now, work systematically, and you'll succeed!**

---

## APPENDICES

### Appendix A: Glossary

- **REST:** Representational State Transfer - architectural style for APIs
- **CRUD:** Create, Read, Update, Delete - basic database operations
- **SPA:** Single Page Application - web app that loads once and updates dynamically
- **JWT:** JSON Web Token - standard for secure authentication tokens
- **OAS:** OpenAPI Specification - standard for describing REST APIs
- **CORS:** Cross-Origin Resource Sharing - mechanism for making cross-domain requests
- **RBAC:** Role-Based Access Control - authorization based on user roles
- **HATEOAS:** Hypermedia As The Engine Of Application State - REST constraint
- **RMM:** Richardson Maturity Model - levels of REST API maturity
- **ETag:** Entity Tag - HTTP header for cache validation
- **bcrypt:** Password hashing algorithm
- **Middleware:** Software layer that processes requests/responses

### Appendix B: HTTP Status Codes Quick Reference

**Success (2xx):**
- 200 OK - Request succeeded
- 201 Created - Resource created
- 204 No Content - Succeeded with no response body

**Client Errors (4xx):**
- 400 Bad Request - Invalid data
- 401 Unauthorized - Authentication required
- 403 Forbidden - Authenticated but not authorized
- 404 Not Found - Resource doesn't exist
- 409 Conflict - Request conflicts with current state

**Server Errors (5xx):**
- 500 Internal Server Error - Generic server error
- 503 Service Unavailable - Server temporarily down

### Appendix C: Common SQL Operations

```sql
-- Create
INSERT INTO posts (user_id, title, content) VALUES (?, ?, ?);

-- Read (single)
SELECT * FROM posts WHERE id = ?;

-- Read (all)
SELECT * FROM posts ORDER BY created_at DESC;

-- Read (filtered)
SELECT * FROM posts WHERE user_id = ? AND status = ?;

-- Read (with join)
SELECT posts.*, users.username 
FROM posts 
JOIN users ON posts.user_id = users.id
WHERE posts.id = ?;

-- Update
UPDATE posts SET title = ?, content = ? WHERE id = ?;

-- Delete
DELETE FROM posts WHERE id = ?;

-- Count
SELECT COUNT(*) as total FROM posts WHERE user_id = ?;

-- Pagination
SELECT * FROM posts 
LIMIT ? OFFSET ?;
```

### Appendix D: Environment Variables Template

```bash
# .env file (never commit this)

# Server
NODE_ENV=development
PORT=3000
API_VERSION=v1

# Database
DB_HOST=localhost
DB_PORT=3306
DB_USER=your_username
DB_PASSWORD=your_password
DB_NAME=your_database

# Security
JWT_SECRET=your_super_secret_key_change_this
JWT_EXPIRY=24h
BCRYPT_ROUNDS=10

# CORS
CORS_ORIGIN=http://localhost:8080

# Rate Limiting
RATE_LIMIT_WINDOW=15
RATE_LIMIT_MAX_REQUESTS=100
```

---

**Document Version:** 1.0  
**Last Updated:** February 11, 2026  
**Total Pages:** Approximately 35 pages  
**Word Count:** Approximately 12,000 words

---

END OF PROJECT PLAN
