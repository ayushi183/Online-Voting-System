# Online Voting System

A state-of-the-art secure online voting platform using a Node.js + Express backend and a React.js + Vite frontend, styled with modern glassmorphism panels and dynamic gradient backdrops utilizing Tailwind CSS v4.

---

## Project Structure

This project uses a split client-server architecture:

```
Online Voting System/
├── backend/                  # Node.js Express server
│   ├── config/              # Configuration (DB connection)
│   ├── controllers/         # Request handling logic (mock endpoints)
│   ├── middleware/          # Security & error handling middleware
│   ├── models/              # MongoDB/Mongoose models (skeletons)
│   ├── routes/              # Express endpoint routing
│   ├── utils/               # General utility helpers
│   ├── .env.example         # Template configuration env keys
│   ├── package.json         # Node server package requirements
│   └── server.js            # Server entry point
│
└── frontend/                 # React Vite client
    ├── src/
    │   ├── assets/          # Static icons and assets
    │   ├── components/      # Reusable UI elements (Navbar, Footer, Loaders)
    │   ├── context/         # Auth and general state Context providers
    │   ├── layouts/         # Glassmorphic page frame wraps
    │   ├── pages/           # Direct router view templates
    │   ├── routes/          # Navigation path declarations
    │   ├── services/        # Axios API networking configuration
    │   ├── App.jsx          # Root component
    │   ├── index.css        # Tailwind v4 directives and theme variables
    │   └── main.jsx         # React mounting execution
    ├── index.html           # Document HTML root
    ├── package.json         # React client package dependencies
    └── vite.config.js       # Vite bundler & Tailwind v4 plugin settings
```

---

## Prerequisites

Ensure you have the following installed on your machine:
- **Node.js** (v18.0.0 or higher recommended, current workspace verified on v24)
- **MongoDB** (Local Community Server running on port `27017` or a MongoDB Atlas URI link)

---

## Backend Installation & Setup

1. Navigate to the `backend` folder:
   ```bash
   cd backend
   ```

2. Create a `.env` configuration file from the template:
   ```bash
   cp .env.example .env
   ```

3. Ensure your local MongoDB server is active, or update the `MONGODB_URI` environment variable inside `.env` to point to your connection string.

4. Install the required Node packages:
   ```bash
   npm install
   ```

5. Run the server:
   * **Development Mode (with auto-reload):**
     ```bash
     npm run dev
     ```
   * **Production Mode:**
     ```bash
     npm start
     ```

The backend server runs by default on `http://localhost:5000`.

---

## Frontend Installation & Setup

1. Navigate to the `frontend` folder:
   ```bash
   cd ../frontend
   ```

2. Install the required React packages:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

The frontend development server runs by default on `http://localhost:5173` (or the next available port).

---

## Environment Variables (.env)

The backend expects the following environment configurations inside `backend/.env`:

| Variable | Description | Default Value |
|---|---|---|
| `PORT` | The port the Express application listens on | `5000` |
| `MONGODB_URI` | MongoDB database connection URL | `mongodb://127.0.0.1:27017/online_voting` |
| `JWT_SECRET` | Secret token string used for sealing Auth JWT tokens | `your_secret_hash_here` |
| `NODE_ENV` | Running node environment state | `development` |

---

## Developer Simulation Shortcuts

To make testing layout routes extremely seamless, we have built-in mock utilities:
- **Dynamic Session Toggle:** You can click the **"Switch Role"** button in the Navbar once logged in to toggle between a standard **Voter** session and **Administrator** session.
- **Login Hint:** Entering any email containing the word `admin` (e.g. `admin@securevote.com`) during Sign In automatically grants the mock **Administrator** role.
