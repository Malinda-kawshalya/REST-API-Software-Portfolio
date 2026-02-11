# Social Media Platform - REST API Software Portfolio

A full-stack social media platform built with Node.js, Koa, MySQL, and Vue.js for the 6005CMD Web API Development module.

## 📋 Project Overview

This project implements a complete RESTful API solution with:
- **Backend:** Node.js REST API using Koa framework
- **Database:** MySQL with relational data model
- **Frontend:** Vue.js Single Page Application
- **Security:** JWT authentication and role-based authorization
- **Testing:** Automated API endpoint tests with Jest
- **Documentation:** OpenAPI Specification (OAS)

## 🎯 Features

### Core Functionality
- ✅ User authentication and authorization
- ✅ User profiles and management
- ✅ Create, read, update, delete posts
- ✅ Comment on posts
- ✅ Like/unlike posts
- ✅ Follow/unfollow users
- ✅ Role-based access control (user, admin)

### Technical Features
- RESTful API design (Richardson Maturity Model Level 2/3)
- JWT token-based authentication
- bcrypt password hashing
- Input validation with Joi
- CORS support
- Security headers (Helmet)
- Response compression
- Error handling middleware
- Comprehensive test coverage

## 🛠️ Technology Stack

### Backend
- **Runtime:** Node.js 16+
- **Framework:** Koa.js
- **Database:** MySQL 8.0+
- **Authentication:** JWT (jsonwebtoken)
- **Validation:** Joi
- **Testing:** Jest + Supertest
- **Password Hashing:** bcrypt

### Frontend
- **Framework:** Vue.js 3
- **State Management:** Vuex
- **Routing:** Vue Router
- **HTTP Client:** Axios
- **Build Tool:** Vue CLI

## 📁 Project Structure

```
REST-API-Software-Portfolio/
├── backend/                    # Node.js Koa API
│   ├── src/
│   │   ├── config/            # Configuration files
│   │   ├── controllers/       # Route controllers (to be implemented)
│   │   ├── middleware/        # Custom middleware
│   │   ├── models/           # Database models (to be implemented)
│   │   ├── routes/           # API routes (to be implemented)
│   │   ├── validators/       # Request validators
│   │   ├── utils/            # Utility functions
│   │   ├── database/         # Database schema
│   │   └── app.js            # Main application
│   ├── tests/                # Test files (to be implemented)
│   ├── .env                  # Environment variables
│   ├── package.json
│   └── README.md
│
├── frontend/                  # Vue.js SPA
│   ├── public/
│   ├── src/
│   │   ├── components/       # Reusable components
│   │   ├── views/           # Page components
│   │   ├── router/          # Vue Router
│   │   ├── store/           # Vuex store
│   │   ├── services/        # API services
│   │   ├── App.vue
│   │   └── main.js
│   ├── .env                 # Environment variables
│   ├── package.json
│   └── README.md
│
└── README.md                 # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js 16 or higher
- MySQL 8.0 or higher
- npm or yarn
- Git

### Installation & Setup

1. **Configure the database**
   
   Edit `backend/.env` with your MySQL credentials:
   ```env
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   DB_NAME=social_media_db
   ```

2. **Create the database**
   ```bash
   # Login to MySQL
   mysql -u root -p
   
   # Create database
   CREATE DATABASE social_media_db;
   exit;
   
   # Run schema
   cd backend
   mysql -u root -p social_media_db < src/database/schema.sql
   ```

3. **Start the backend server**
   ```bash
   cd backend
   npm run dev
   ```
   
   Backend will be running at `http://localhost:3000`

4. **Start the frontend** (in a new terminal)
   ```bash
   cd frontend
   npm run serve
   ```
   
   Frontend will be running at `http://localhost:8080`

## ✅ Project Setup Status

**Completed:**
- ✅ Backend folder structure created
- ✅ Frontend folder structure created
- ✅ All dependencies installed (468 backend, 913 frontend packages)
- ✅ Configuration files set up (.env, package.json)
- ✅ Database schema created (5 tables: users, posts, comments, likes, followers)
- ✅ Middleware scaffolded (auth, authorize, validate)
- ✅ Validators configured (Joi schemas)
- ✅ Error handling utilities
- ✅ JWT configuration
- ✅ Vue Router configured with protected routes
- ✅ Vuex store with auth, posts, users modules
- ✅ API service layer with Axios interceptors
- ✅ Basic UI views (Home, Login, Register, Dashboard)

**Next Steps:**
1. Implement database models (User, Post, Comment, Like, Follower)
2. Create controllers for business logic
3. Wire up API routes
4. Implement remaining frontend components
5. Write comprehensive test suite
6. Complete OpenAPI documentation
7. Create seed data script

## 🧪 Testing

```bash
cd backend
npm test                  # Run tests
npm test -- --coverage   # With coverage report
npm run test:watch      # Watch mode
```

## 📚 API Endpoints (Planned)

### Base URL
```
http://localhost:3000/api/v1
```

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user
- `POST /auth/logout` - Logout user

### Users
- `GET /users` - Get all users
- `GET /users/:id` - Get user by ID
- `PUT /users/:id` - Update user
- `DELETE /users/:id` - Delete user

### Posts
- `GET /posts` - Get all posts
- `GET /posts/:id` - Get post by ID
- `POST /posts` - Create post
- `PUT /posts/:id` - Update post
- `DELETE /posts/:id` - Delete post

### Comments
- `GET /posts/:postId/comments` - Get comments
- `POST /posts/:postId/comments` - Create comment
- `PUT /comments/:id` - Update comment
- `DELETE /comments/:id` - Delete comment

### Likes
- `POST /posts/:postId/like` - Like post
- `DELETE /posts/:postId/like` - Unlike post
- `GET /posts/:postId/likes` - Get likes

### Followers
- `POST /users/:userId/follow` - Follow user
- `DELETE /users/:userId/follow` - Unfollow user
- `GET /users/:userId/followers` - Get followers
- `GET /users/:userId/following` - Get following

## 🔒 Security Features

- **Password Hashing:** bcrypt with salt rounds
- **JWT Authentication:** Secure token-based auth
- **Authorization:** Role-based access control
- **CORS:** Cross-origin resource sharing configured
- **Security Headers:** Helmet.js
- **Input Validation:** Joi schema validation
- **SQL Injection Prevention:** Parameterized queries
- **XSS Protection:** Input sanitization

## 📊 Database Schema

5 tables with relationships:

1. **users** - User accounts (id, username, email, password_hash, role, etc.)
2. **posts** - User posts (id, user_id, title, content, status, etc.)
3. **comments** - Post comments (id, post_id, user_id, content, etc.)
4. **likes** - Post likes (id, user_id, post_id) [many-to-many]
5. **followers** - User relationships (id, follower_id, following_id) [many-to-many]

## 🎨 Frontend Routes

- `/` - Home page (public)
- `/login` - Login page
- `/register` - Registration page
- `/dashboard` - User dashboard (protected)
- `/posts` - Posts management (protected)
- `/profile` - User profile (protected)

## 📝 Development Commands

### Backend
```bash
npm run dev     # Start with nodemon (auto-reload)
npm start       # Production mode
npm test        # Run tests
```

### Frontend
```bash
npm run serve   # Development server
npm run build   # Production build
npm run lint    # Run linter
```

## 🐛 To-Do List

**Backend:**
- [ ] Implement User model
- [ ] Implement Post model
- [ ] Implement Comment model
- [ ] Implement Like model
- [ ] Implement Follower model
- [ ] Create auth controller
- [ ] Create user controller
- [ ] Create post controller
- [ ] Create comment controller
- [ ] Create like controller
- [ ] Create follower controller
- [ ] Wire up all routes
- [ ] Write comprehensive tests
- [ ] Create seed data script
- [ ] Complete OAS documentation

**Frontend:**
- [ ] Build post creation component
- [ ] Build post list component
- [ ] Build post detail component
- [ ] Build comment component
- [ ] Build profile page
- [ ] Build user list component
- [ ] Implement like functionality
- [ ] Implement follow functionality
- [ ] Add loading states
- [ ] Add error handling UI
- [ ] Implement pagination

## 👥 Author

**Your Name**  
Student ID: [Your ID]  
Module: 6005CMD - Web API Development  
Coventry University

## 📄 License

ISC

---

**Project Started:** February 11, 2026  
**Deadline:** March 30, 2026  
**Status:** 🟢 Setup Complete - Ready for Implementation
