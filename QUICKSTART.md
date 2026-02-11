# Quick Start Guide

## ⚡ Getting Up and Running

### 1. Configure Database (REQUIRED)

Edit `backend/.env` file:
```env
DB_PASSWORD=your_mysql_password_here
```

### 2. Create Database

```bash
# Open MySQL
mysql -u root -p

# Create database
CREATE DATABASE social_media_db;
exit;

# Load schema
cd backend
mysql -u root -p social_media_db < src/database/schema.sql
```

### 3. Start Backend

```bash
cd backend
npm run dev
```

✅ Backend running at: http://localhost:3000

### 4. Start Frontend (New Terminal)

```bash
cd frontend
npm run serve
```

✅ Frontend running at: http://localhost:8080

## 🎯 What's Already Set Up

### Backend
- ✅ Koa server with middleware
- ✅ Database schema (5 tables)
- ✅ JWT configuration
- ✅ Authentication middleware
- ✅ Authorization middleware
- ✅ Validation schemas (Joi)
- ✅ Error handling
- ✅ CORS, compression, security headers

### Frontend
- ✅ Vue 3 app with router
- ✅ Vuex store (auth, posts, users)
- ✅ API service with Axios
- ✅ Login/Register pages
- ✅ Dashboard page
- ✅ Protected routes
- ✅ JWT token management

## 📋 Next Development Steps

### Week 1: Backend Implementation
1. Create models (User, Post, Comment, Like, Follower)
2. Create controllers for each resource
3. Wire up routes in app.js
4. Test endpoints with Postman

### Week 2: Frontend Implementation
1. Build post components
2. Build comment components
3. Implement like functionality
4. Implement follow functionality

### Week 3: Testing & Documentation
1. Write Jest tests
2. Complete OpenAPI spec
3. Write feasibility report

## 🔧 Troubleshooting

### Backend won't start
- Check MySQL is running
- Verify .env credentials
- Make sure database exists
- Check port 3000 is available

### Frontend won't start
- Check backend is running first
- Verify API URL in frontend/.env
- Check port 8080 is available

### Database connection failed
- Verify MySQL credentials in .env
- Ensure database exists
- Check MySQL service is running

## 📚 Useful Commands

```bash
# Check if MySQL is running
mysql --version

# View database tables
mysql -u root -p social_media_db
SHOW TABLES;

# Backend logs
cd backend
npm run dev   # Watch for errors here

# Frontend logs
cd frontend
npm run serve   # Watch for errors here

# Run tests
cd backend
npm test
```

## 🎓 Resources

- Backend README: `backend/README.md`
- Frontend README: `frontend/README.md`
- Database Schema: `backend/src/database/schema.sql`
- Project Plan: `REST_API_Project_Plan.md`

---

**Need Help?**
- Check the main README.md
- Review the project plan document
- Contact module leader: ae2851@coventry.ac.uk
