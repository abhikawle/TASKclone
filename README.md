# Full Stack Social Post Application

A mini social media application similar to the Social Page feature in TaskPlanet app.

## Features

- **User Authentication**: Sign up and login with email/password
- **Create Posts**: Users can post text or images
- **Edit Posts**: Edit your own posts (text and/or image)
- **Delete Posts**: Remove your own posts
- **Social Feed**: View all posts from all users
- **Like Posts**: Like or unlike posts
- **Comment**: Add comments to posts
- **User Profiles**: Display username with each post
- **Modern UI**: Beautiful gradient design with smooth animations

## Project Structure

```
├── backend/                 # Node.js + Express backend
│   ├── models/             # MongoDB schemas
│   ├── routes/             # API routes
│   ├── middleware/         # Authentication middleware
│   └── server.js           # Main server file
│
└── frontend/               # React frontend
    ├── src/
    │   ├── components/     # React components
    │   ├── styles/         # Component styles
    │   ├── api.js          # API calls
    │   └── App.js          # Main app component
    └── public/             # Static files
```

## Tech Stack

- **Frontend**: React.js, React Router, Axios
- **Backend**: Node.js, Express, MongoDB, JWT
- **Database**: MongoDB (Atlas or local)
- **Styling**: CSS

## Getting Started

### 🔐 Quick Test - Demo Credentials

**Use these credentials to test the application:**

```
Email: demo@example.com
Password: Demo@123
Username: demo_user
```

**Additional demo accounts:**

| Email | Password | Username |
|-------|----------|----------|
| demo@example.com | Demo@123 | demo_user |
| john@example.com | John@123 | john_doe |
| jane@example.com | Jane@123 | jane_smith |

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file (use `.env.example` as reference):
   ```
   MONGODB_URI=mongodb://localhost:27017/social-post-db
   JWT_SECRET=your_jwt_secret_key_here
   PORT=5000
   NODE_ENV=development
   ```

4. Start the server:
   ```bash
   npm run dev
   ```

   The backend will run on `http://localhost:5000`
### Seed Demo Data (Optional)

To populate the database with demo users, run:
```bash
npm run seed
```

This will create three demo user accounts that you can use to test the application.
### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

   The frontend will open at `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Create new account
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Posts
- `GET /api/posts` - Get all posts (feed)
- `POST /api/posts` - Create new post
- `GET /api/posts/:id` - Get single post
- `PATCH /api/posts/:id` - Edit post (edit text/image)
- `POST /api/posts/:id/like` - Like/unlike a post
- `POST /api/posts/:id/comment` - Add comment to post
- `DELETE /api/posts/:id` - Delete post

## Features Implemented

✅ User signup and login with JWT authentication
✅ Create posts with text or image
✅ **Edit posts** - Modify your own posts (text and/or image)
✅ **Delete posts** - Remove your own posts with confirmation
✅ View public feed with all posts
✅ Like and unlike posts
✅ Add comments to posts
✅ Display likes and comments count
✅ User session management
✅ Beautiful modern UI with gradients and animations
✅ Responsive design
✅ Proper logout functionality

## Future Enhancements

- User profiles with posts history
- Follow/unfollow users
- Edit posts
- Delete comments
- Real-time notifications
- Image upload functionality
- Search functionality
