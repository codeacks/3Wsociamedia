# Mini Social Post Application

A production-ready social feed application inspired by the Social Page of TaskPlanet.

## Features
- **Authentication**: JWT-based login and signup.
- **Feed**: View public posts from all users (Real-time order).
- **Post Creation**: Upload text, images, or both (via Cloudinary).
- **Interactions**: Like/Unlike and Add Comments.
- **UI**: Modern, responsive design built with React and Material UI.

## Tech Stack
- **Frontend**: React.js, Material UI, Axios, Context API.
- **Backend**: Node.js, Express.
- **Database**: MongoDB Atlas.
- **Storage**: Cloudinary (for image uploads).

## Setup Instructions

### Backend
1. Go to `backend` folder: `cd backend`
2. Install dependencies: `npm install`
3. Create a `.env` file based on `.env.example` and fill in your credentials (MongoDB, JWT Secret, Cloudinary).
4. Start the server: `npm run dev` (uses nodemon) or `node server.js`

### Frontend
1. Go to `frontend` folder: `cd frontend`
2. Install dependencies: `npm install`
3. Start the dev server: `npm run dev`

## Deployment Guidelines
- **Backend**: Deploy on **Render**. Set environment variables in the Render dashboard.
- **Frontend**: Deploy on **Vercel** or **Netlify**. Update `baseURL` in `frontend/src/services/api.js` to point to your deployed backend.
- **Database**: Use **MongoDB Atlas** for managed storage.

## Project Structure
```
root
 ├── frontend
 │    ├── src
 │    │    ├── components (Navbar, PostCard)
 │    │    ├── pages (Feed, Login, Signup)
 │    │    ├── services (Axios API calls)
 │    │    ├── context (AuthContext)
 │    │    └── App.jsx
 │
 ├── backend
 │    ├── models (User, Post)
 │    ├── routes (Auth, Posts)
 │    ├── middleware (Auth)
 │    └── server.js
```
