# Jampa Frontend

This is the React frontend for my note-taking app.

## 🚀 Features

- ✅ **Authentication System** - Complete login/register flow with JWT tokens
- ✅ **Redux Toolkit** - Centralized state management
- ✅ **Redux Persist** - Persistent authentication across browser sessions
- ✅ **Protected Routes** - Role-based access control
- ✅ **Axios Integration** - API client with interceptors for token refresh
- ✅ **React Router v7** - Modern routing with lazy loading
- ✅ **TypeScript** - Type-safe development
- ✅ **Vite** - Fast development and build tooling
- ✅ **Tailwind CSS** - Utility-first styling


## 🏗️ Project Structure

\`\`\`
├── src/
│   ├── api/                          # API layer
│   │   ├── axiosConfig.ts            # Axios instance with interceptors
│   │   └── services/
│   │       └── authService.ts        # Authentication API calls
│   │
│   ├── assets/                       # Static assets
│   │
│   ├── components/                   # Reusable components
│   │
│   ├── features/                     # Feature-based modules
│   │   └── auth/
│   │       ├── components/           # Auth-specific components
│   │       ├── hooks/
│   │       │   └── useAuth.ts        # Custom auth hook
│   │       ├── store/
│   │       │   └── authSlice.ts      # Redux auth slice
│   │       └── types/
│   │           └── auth.types.ts     # Auth TypeScript types
│   │
│   ├── pages/                        # Page components (routes)
│   │   ├── auth/
│   │   │   ├── LoginPage.tsx
│   │   │   └── RegisterPage.tsx
│   │   └── home/
│   │       └── HomePage.tsx
│   │
│   ├── routes/                       # Routing configuration
│   │   ├── index.tsx                 # Main routes definition
│   │   ├── privateRoute.tsx          # Protected routes wrapper
│   │   └── routes.config.ts          # Route constants
│   │
│   ├── store/                        # Redux store
│   │   ├── index.ts                  # Store configuration with Redux Persist
│   │   └── hooks.ts                  # Typed Redux hooks
│   │
│   ├── types/                        # Global TypeScript types
│   ├── utils/                        # Utility functions
│   ├── App.tsx                       # Root component
│   ├── main.tsx                      # Entry point
│   └── index.css                     # Global styles
\`\`\`

## 🔧 Setup & Installation

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

\`\`\`bash
# Clone the repository
git clone <repository-url>
cd jampa-frontend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Start development server
npm run dev
\`\`\`

### Environment Variables

Create a \`.env\` file in the root directory:

\`\`\`env
VITE_BACKEND_URL=http://localhost:3000/api
VITE_BACKEND_API_KEY=your-api-key
\`\`\`

## 🚀 Available Scripts

\`\`\`bash
# Development
npm run dev          # Start dev server on http://localhost:5173

# Build
npm run build        # TypeScript check + production build
npm run preview      # Preview production build

# Linting
npm run lint         # Run ESLint
\`\`\`

## 🔐 Authentication Flow

### How It Works

1. **Login/Register**: User submits credentials
2. **API Response**: Backend returns \`access_token\` and \`refresh_token\`
3. **Transform**: authService transforms to \`token\` and \`refreshToken\`
4. **Redux Store**: Tokens stored in Redux state
5. **Redux Persist**: State persisted to localStorage
6. **Axios Interceptor**: Token attached to all API requests
7. **Token Refresh**: Automatic refresh on 401 errors

### State Persistence

Authentication state (user, token, isAuthenticated) is automatically persisted using Redux Persist:

- **Storage**: localStorage (key: \`persist:auth\`)
- **Rehydration**: Automatic on app load
- **Clear**: On logout or token expiration
