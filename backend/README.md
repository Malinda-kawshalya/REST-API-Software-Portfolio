# Social Media Platform API - Backend

RESTful API for a social media platform built with Node.js, Koa, and MySQL.

## Features

- User authentication and authorization (JWT)
- User profiles and management
- Posts with CRUD operations
- Comments on posts
- Like/unlike posts
- Follow/unfollow users
- Role-based access control (user, admin)

## Technology Stack

- **Framework:** Koa.js
- **Database:** MySQL 8.0+
- **Authentication:** JWT (JSON Web Tokens)
- **Password Hashing:** bcrypt
- **Testing:** Jest + Supertest
- **Validation:** Joi

## Prerequisites

- Node.js 16+ 
- MySQL 8.0+
- npm or yarn

## Installation

1. **Clone the repository and navigate to backend folder**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` file with your configuration:
   ```
   PORT=3000
   NODE_ENV=development
   
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=social_media_db
   
   JWT_SECRET=your_secret_key_here
   JWT_EXPIRY=24h
   
   CORS_ORIGIN=http://localhost:8080
   ```

4. **Set up the database**
   ```bash
   # Create database
   mysql -u root -p
   CREATE DATABASE social_media_db;
   exit;
   
   # Run schema
   mysql -u root -p social_media_db < src/database/schema.sql
   
   # Optional: Load seed data
   npm run seed
   ```

5. **Start the server**
   ```bash
   # Development mode with auto-reload
   npm run dev
   
   # Production mode
   npm start
   ```

The API will be running at `http://localhost:3000`

## Testing

Run the test suite:
```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage report
npm test -- --coverage
```

## API Endpoints

### Authentication
- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - Login user
- `POST /api/v1/auth/logout` - Logout user

### Users
- `GET /api/v1/users` - Get all users
- `GET /api/v1/users/:id` - Get user by ID
- `PUT /api/v1/users/:id` - Update user (auth required)
- `DELETE /api/v1/users/:id` - Delete user (auth required)

### Posts
- `GET /api/v1/posts` - Get all posts
- `GET /api/v1/posts/:id` - Get post by ID
- `POST /api/v1/posts` - Create post (auth required)
- `PUT /api/v1/posts/:id` - Update post (auth required)
- `DELETE /api/v1/posts/:id` - Delete post (auth required)

### Comments
- `GET /api/v1/posts/:postId/comments` - Get post comments
- `POST /api/v1/posts/:postId/comments` - Create comment (auth required)
- `PUT /api/v1/comments/:id` - Update comment (auth required)
- `DELETE /api/v1/comments/:id` - Delete comment (auth required)

### Likes
- `POST /api/v1/posts/:postId/like` - Like post (auth required)
- `DELETE /api/v1/posts/:postId/like` - Unlike post (auth required)
- `GET /api/v1/posts/:postId/likes` - Get post likes

### Followers
- `POST /api/v1/users/:userId/follow` - Follow user (auth required)
- `DELETE /api/v1/users/:userId/follow` - Unfollow user (auth required)
- `GET /api/v1/users/:userId/followers` - Get user followers
- `GET /api/v1/users/:userId/following` - Get users being followed

## Project Structure

```
backend/
├── src/
│   ├── config/
│   │   ├── database.js          # MySQL connection pool
│   │   └── jwt.js               # JWT utilities
│   ├── controllers/             # Route controllers
│   ├── middleware/              # Custom middleware
│   ├── models/                  # Database models
│   ├── routes/                  # API routes
│   ├── validators/              # Request validators
│   ├── database/
│   │   ├── schema.sql          # Database schema
│   │   └── seed.js             # Seed data
│   └── app.js                  # Main application
├── tests/                      # Test files
├── .env.example               # Environment variables template
├── .gitignore
├── package.json
└── README.md
```

## Security Features

- Password hashing with bcrypt
- JWT-based authentication
- Role-based authorization
- CORS protection
- Security headers (Helmet)
- Input validation
- SQL injection prevention (parameterized queries)

## Default Credentials

After running seed data:
- **Admin:** admin@example.com / Admin123!
- **User:** user@example.com / User123!

## Development

```bash
# Run in development mode with auto-reload
npm run dev

# Run linter
npm run lint

# Format code
npm run format
```

## License

ISC
