# Social Media Platform - Frontend

Vue.js Single Page Application for the Social Media Platform.

## Features

- User authentication (login/register)
- Responsive design
- Post management
- User profiles
- Real-time updates
- Role-based UI

## Technology Stack

- **Framework:** Vue.js 3
- **State Management:** Vuex
- **Routing:** Vue Router
- **HTTP Client:** Axios
- **Build Tool:** Vue CLI

## Prerequisites

- Node.js 16+
- npm or yarn

## Installation

1. **Navigate to frontend folder**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment**
   ```bash
   # .env file is already created with defaults
   # Update if your API is running on a different URL
   VUE_APP_API_URL=http://localhost:3000/api/v1
   ```

4. **Start development server**
   ```bash
   npm run serve
   ```

The application will be running at `http://localhost:8080`

## Build for Production

```bash
npm run build
```

The production files will be in the `dist/` directory.

## Project Structure

```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── assets/           # Static assets
│   ├── components/       # Reusable components
│   ├── views/           # Page components
│   ├── router/          # Vue Router configuration
│   ├── store/           # Vuex store
│   │   └── modules/     # Vuex modules
│   ├── services/        # API services
│   ├── App.vue          # Root component
│   └── main.js          # Entry point
├── .env                 # Environment variables
├── package.json
└── README.md
```

## Available Scripts

- `npm run serve` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run linter

## Routes

- `/` - Home page (public)
- `/login` - Login page
- `/register` - Registration page
- `/dashboard` - User dashboard (protected)
- `/posts` - Posts management (protected)
- `/profile` - User profile (protected)

## API Integration

The frontend communicates with the backend API using Axios. All API calls are configured in the `services/` directory.

## Authentication

JWT tokens are stored in localStorage and automatically attached to API requests via Axios interceptors.

## License

ISC
